import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { ENGAGEMENT_POINTS, FAQ_ACCUEIL } from '../accueil'

/** Pré-remplit l'admin avec ce qui est en ligne : textes des pages, engagements et questions de l'accueil. */
async function donnees(db: MigrateUpArgs['db']) {
  await db.execute(sql`INSERT INTO "autres_pages" ("updated_at", "created_at") SELECT now(), now() WHERE NOT EXISTS (SELECT 1 FROM "autres_pages")`)
  const accueil = await db.execute(sql`SELECT "id" FROM "accueil" ORDER BY "id" LIMIT 1`)
  const id = (accueil.rows[0] as { id?: number } | undefined)?.id
  if (!id) return
  for (const [i, p] of ENGAGEMENT_POINTS.entries()) {
    await db.execute(sql`INSERT INTO "accueil_engagement_points" ("_order", "_parent_id", "id", "titre", "texte")
      VALUES (${i + 1}, ${id}, substr(md5(random()::text), 1, 24), ${p.titre}, ${p.texte})`)
  }
  for (const [i, q] of FAQ_ACCUEIL.entries()) {
    await db.execute(sql`INSERT INTO "accueil_faq_questions" ("_order", "_parent_id", "id", "question", "reponse")
      VALUES (${i + 1}, ${id}, substr(md5(random()::text), 1, 24), ${q.question}, ${q.reponse})`)
  }
}

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "accueil_engagement_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titre" varchar NOT NULL,
  	"texte" varchar NOT NULL
  );
  
  CREATE TABLE "accueil_faq_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"reponse" varchar NOT NULL
  );
  
  CREATE TABLE "autres_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"contact_titre" varchar DEFAULT 'Nous contacter' NOT NULL,
  	"contact_texte" varchar DEFAULT 'Besoin d''un devis gratuit ou d''informations ? Contactez-nous par téléphone, email ou sur les réseaux sociaux.' NOT NULL,
  	"contact_joindre_titre" varchar DEFAULT 'Un appel ou un email, c''est tout' NOT NULL,
  	"contact_joindre_texte" varchar DEFAULT 'Pas de formulaire : vous parlez directement à l''équipe. Décrivez votre besoin, nous vous répondons avec un devis gratuit et sans engagement.' NOT NULL,
  	"contact_urgence_titre" varchar DEFAULT 'Une urgence ?' NOT NULL,
  	"contact_urgence_texte" varchar DEFAULT 'Besoin d''une intervention urgente ? Nous pouvons intervenir sous 48 h dans toute la Corse.' NOT NULL,
  	"contact_ensuite_titre" varchar DEFAULT 'Et ensuite ?' NOT NULL,
  	"contact_ensuite_texte" varchar DEFAULT 'Un processus simple et transparent en 3 étapes.' NOT NULL,
  	"contact_cta_titre" varchar DEFAULT 'Parlons de votre débarras' NOT NULL,
  	"contact_seo_titre" varchar DEFAULT 'Contact Ò Débarras Corse | Devis Gratuit 07 84 71 73 01' NOT NULL,
  	"contact_seo_description" varchar DEFAULT 'Contactez Ò Débarras pour un devis gratuit : 07 84 71 73 01 ou odebarras2b@gmail.com. Basés à Bastia, nous intervenons rapidement dans toute la Corse.' NOT NULL,
  	"realisations_titre" varchar DEFAULT 'Nos réalisations' NOT NULL,
  	"realisations_texte" varchar DEFAULT 'Découvrez nos transformations avant/après et la qualité de notre travail, chantier par chantier, partout en Corse.' NOT NULL,
  	"realisations_une_titre" varchar DEFAULT 'Chaque chantier, avant et après notre passage' NOT NULL,
  	"realisations_galerie_titre" varchar DEFAULT 'D''autres transformations' NOT NULL,
  	"realisations_consigne" varchar DEFAULT 'Faites glisser la poignée sur chaque photo pour comparer.' NOT NULL,
  	"realisations_seo_titre" varchar DEFAULT 'Réalisations Ò Débarras Corse | Photos Avant/Après' NOT NULL,
  	"realisations_seo_description" varchar DEFAULT 'Découvrez nos réalisations de débarras en Corse. Photos avant/après de maisons, caves, logements Diogène et locaux professionnels.' NOT NULL,
  	"zones_titre" varchar DEFAULT 'Présents partout en Corse' NOT NULL,
  	"zones_texte" varchar DEFAULT 'Du Cap Corse à Bonifacio, de la Balagne à la Côte Orientale, nous intervenons sur l''ensemble du territoire insulaire.' NOT NULL,
  	"zones_carte_titre" varchar DEFAULT 'Choisissez votre zone' NOT NULL,
  	"zones_carte_texte" varchar DEFAULT 'Touchez une zone ou un point sur la carte pour voir toutes ses communes. Nous intervenons dans chacune d''elles, même dans les villages isolés.' NOT NULL,
  	"zones_cta_titre" varchar DEFAULT 'Une question sur notre zone d''intervention ?' NOT NULL,
  	"zones_cta_texte" varchar DEFAULT 'Contactez-nous pour savoir si nous intervenons dans votre commune.' NOT NULL,
  	"zones_seo_titre" varchar DEFAULT 'Zones d''intervention : débarras partout en Corse | Ò Débarras' NOT NULL,
  	"zones_seo_description" varchar DEFAULT 'Ò Débarras intervient dans toute la Corse : Bastia, Ajaccio, Porto-Vecchio, Corte, Calvi, Bonifacio et toutes les communes de Haute-Corse et de Corse-du-Sud.' NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "accueil" ADD COLUMN "engagement_surtitre" varchar DEFAULT 'Anti-gaspi';
  ALTER TABLE "accueil" ADD COLUMN "engagement_citation" varchar DEFAULT 'Nous ne sommes pas une association. Nous sommes une entreprise. Une entreprise engagée.';
  ALTER TABLE "accueil" ADD COLUMN "faq_titre" varchar DEFAULT 'Débarras en Corse : vos questions';
  ALTER TABLE "accueil" ADD COLUMN "faq_texte" varchar DEFAULT 'L''essentiel à savoir avant de demander votre devis.';
  ALTER TABLE "accueil" ADD COLUMN "seo_titre" varchar DEFAULT 'Ò Débarras | Entreprise de débarras en Corse (Bastia, Ajaccio, toute l''île)';
  ALTER TABLE "accueil" ADD COLUMN "seo_description" varchar DEFAULT 'Ò Débarras, entreprise de débarras basée à Bastia, vide maisons, appartements, caves, greniers et locaux professionnels partout en Corse depuis 2020. Devis gratuit au 07 84 71 73 01.';
  ALTER TABLE "accueil_engagement_points" ADD CONSTRAINT "accueil_engagement_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."accueil"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "accueil_faq_questions" ADD CONSTRAINT "accueil_faq_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."accueil"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "accueil_engagement_points_order_idx" ON "accueil_engagement_points" USING btree ("_order");
  CREATE INDEX "accueil_engagement_points_parent_id_idx" ON "accueil_engagement_points" USING btree ("_parent_id");
  CREATE INDEX "accueil_faq_questions_order_idx" ON "accueil_faq_questions" USING btree ("_order");
  CREATE INDEX "accueil_faq_questions_parent_id_idx" ON "accueil_faq_questions" USING btree ("_parent_id");`)
  await donnees(db)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "accueil_engagement_points" CASCADE;
  DROP TABLE "accueil_faq_questions" CASCADE;
  DROP TABLE "autres_pages" CASCADE;
  ALTER TABLE "accueil" DROP COLUMN "engagement_surtitre";
  ALTER TABLE "accueil" DROP COLUMN "engagement_citation";
  ALTER TABLE "accueil" DROP COLUMN "faq_titre";
  ALTER TABLE "accueil" DROP COLUMN "faq_texte";
  ALTER TABLE "accueil" DROP COLUMN "seo_titre";
  ALTER TABLE "accueil" DROP COLUMN "seo_description";`)
}
