import { promises as fs } from 'fs'
import path from 'path'
import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'
import { videosReseaux } from '../../lib/v/content'

/**
 * Pré-remplit l'administration avec les vidéos et photos déjà en ligne, pour qu'on les voie
 * et qu'on puisse les retirer ou les remplacer : vidéos du haut de l'accueil, image de
 * chargement, vidéos « réseaux sociaux » et photos de toutes les pages intérieures.
 * Les photos déjà présentes dans « Photos et vidéos » sont réutilisées, sans doublon.
 * Seuls les champs vides sont remplis : rien de ce qui a été saisi n'est remplacé.
 */

const SITE = 'https://www.odebarras-corse.fr'

const TYPES: Record<string, string> = {
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.mp4': 'video/mp4',
}

/** Lit un fichier du dossier public ; à défaut (serveur sans les fichiers), le télécharge depuis le site. */
async function lire(src: string): Promise<Buffer> {
  try {
    return await fs.readFile(path.join(process.cwd(), 'public', src.replace(/^\//, '')))
  } catch {
    const r = await fetch(SITE + src)
    if (!r.ok) throw new Error(`Fichier introuvable : ${src} (${r.status})`)
    return Buffer.from(await r.arrayBuffer())
  }
}

const sansExt = (f: string) => path.basename(f).replace(/\.[^.]+$/, '')

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  // en production, les fichiers doivent partir vers le stockage en ligne : sans lui, on s'arrête
  // (la migration n'est pas enregistrée et sera rejouée au prochain déploiement)
  if (process.env.NODE_ENV === 'production' && !process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error('Stockage des fichiers indisponible : photos et vidéos non importées.')
  }

  const existants = await payload.find({ collection: 'medias', limit: 1000, depth: 0, pagination: false, req, overrideAccess: true })
  const parNom = new Map<string, number>()
  for (const m of existants.docs) if (m.filename) parNom.set(sansExt(m.filename), m.id as number)

  const cache = new Map<string, number>()
  async function media(src: string, alt: string, nom?: string): Promise<number> {
    if (cache.has(src)) return cache.get(src)!
    const base = sansExt(nom ?? src)
    let id = parNom.get(base) ?? parNom.get(`ancien-${base}`)
    if (!id) {
      const data = await lire(src)
      const ext = path.extname(nom ?? src).toLowerCase()
      const doc = await payload.create({
        collection: 'medias',
        data: { alt: alt.slice(0, 200) },
        file: { data, name: nom ?? path.basename(src), mimetype: TYPES[ext] ?? 'application/octet-stream', size: data.length },
        req,
        overrideAccess: true,
      })
      id = doc.id as number
      parNom.set(base, id)
    }
    cache.set(src, id)
    return id
  }

  /* Page d'accueil */
  const accueil = (await payload.findGlobal({ slug: 'accueil', depth: 0, req, overrideAccess: true })) as unknown as Record<string, unknown>
  const vide = (v: unknown) => v == null || (Array.isArray(v) && v.length === 0)
  const majAccueil: Record<string, unknown> = {}
  if (vide(accueil.heroVideos) && vide(accueil.heroVideosMobile)) {
    majAccueil.heroVideos = [await media('/v/hero-paysage.mp4', "Vidéo d'accueil (ordinateur)", 'video-accueil.mp4')]
    majAccueil.heroVideosMobile = [await media('/v/hero-portrait.mp4', "Vidéo d'accueil (téléphone)", 'video-accueil-telephone.mp4')]
  }
  if (vide(accueil.heroPhoto)) {
    majAccueil.heroPhoto = await media('/v/hero-paysage.jpg', "Image d'accueil, le temps que la vidéo démarre")
  }
  if (vide(accueil.reseauxVideos)) {
    majAccueil.reseauxVideos = []
    for (const v of videosReseaux) {
      ;(majAccueil.reseauxVideos as unknown[]).push({
        titre: v.label,
        facebook: v.facebook,
        instagram: v.instagram ?? null,
        vues: v.vues ?? null,
        vignette: await media(v.image, `Vidéo : ${v.label}`),
      })
    }
  }
  if (Object.keys(majAccueil).length) {
    await payload.updateGlobal({ slug: 'accueil', data: majAccueil as never, req, overrideAccess: true, depth: 0 })
  }

  /* Pages intérieures : chaque photo « actuelle » devient une vraie photo du champ */
  const pages = await payload.find({ collection: 'pages', limit: 100, depth: 0, pagination: false, req, overrideAccess: true })
  for (const page of pages.docs) {
    const doc = page as unknown as Record<string, unknown>
    let change = false
    const remplir = async (o: Record<string, unknown>, altParent: string) => {
      for (const cle of Object.keys(o)) {
        const v = o[cle]
        if (cle.endsWith('Repli') && typeof v === 'string' && v) {
          const champ = cle.slice(0, -'Repli'.length)
          if (vide(o[champ])) {
            const base = (o[`${champ}Alt`] as string) || (o.alt as string) || (o.imageAlt as string) || (o.titre as string) || altParent
            const precision = /^avant/i.test(champ) ? ' (avant)' : /^apres/i.test(champ) ? ' (après)' : ''
            o[champ] = await media(v, base + precision)
            change = true
          }
        } else if (Array.isArray(v)) {
          for (const x of v) if (x && typeof x === 'object') await remplir(x as Record<string, unknown>, altParent)
        } else if (v && typeof v === 'object' && !(v instanceof Date)) {
          await remplir(v as Record<string, unknown>, altParent)
        }
      }
    }
    await remplir(doc, String(doc.nom ?? 'Photo du site'))
    if (change) {
      const { id, createdAt, updatedAt, ...data } = doc
      void createdAt
      void updatedAt
      await payload.update({ collection: 'pages', id: id as number, data: data as never, req, overrideAccess: true, depth: 0, context: { importInitial: true } })
    }
  }
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // les photos et vidéos importées restent : on peut les retirer depuis l'administration
}
