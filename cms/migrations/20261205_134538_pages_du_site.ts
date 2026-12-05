import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'
import { pagesDeDepart } from '../../content/pages'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_intro_encadre_icone" AS ENUM('horloge', 'eclair', 'bouclier', 'alerte', 'cadenas', 'coeur', 'mains', 'equipe', 'document', 'documentValide', 'valide', 'balance', 'recyclage', 'etincelles', 'courbe', 'medaille', 'maison', 'carton', 'entrepot', 'immeuble', 'mallette', 'boutique', 'mairie', 'canape', 'ordinateur', 'livre', 'vetement', 'arbre', 'bulle', 'flamme', 'goutte', 'orage', 'telephone', 'repere', 'camion');
  CREATE TYPE "public"."enum_pages_blocks_intro_fond" AS ENUM('auto', 'clair', 'beige', 'nuit');
  CREATE TYPE "public"."enum_pages_blocks_cartes_elements_icone" AS ENUM('horloge', 'eclair', 'bouclier', 'alerte', 'cadenas', 'coeur', 'mains', 'equipe', 'document', 'documentValide', 'valide', 'balance', 'recyclage', 'etincelles', 'courbe', 'medaille', 'maison', 'carton', 'entrepot', 'immeuble', 'mallette', 'boutique', 'mairie', 'canape', 'ordinateur', 'livre', 'vetement', 'arbre', 'bulle', 'flamme', 'goutte', 'orage', 'telephone', 'repere', 'camion');
  CREATE TYPE "public"."enum_pages_blocks_cartes_style" AS ENUM('rangees', 'atouts', 'grille', 'cases', 'locaux', 'garanties');
  CREATE TYPE "public"."enum_pages_blocks_cartes_colonnes" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_pages_blocks_cartes_fond" AS ENUM('auto', 'clair', 'beige', 'nuit');
  CREATE TYPE "public"."enum_pages_blocks_etapes_style" AS ENUM('frise', 'processus');
  CREATE TYPE "public"."enum_pages_blocks_etapes_fond" AS ENUM('auto', 'clair', 'beige', 'nuit');
  CREATE TYPE "public"."enum_pages_blocks_photo_texte_elements_icone" AS ENUM('horloge', 'eclair', 'bouclier', 'alerte', 'cadenas', 'coeur', 'mains', 'equipe', 'document', 'documentValide', 'valide', 'balance', 'recyclage', 'etincelles', 'courbe', 'medaille', 'maison', 'carton', 'entrepot', 'immeuble', 'mallette', 'boutique', 'mairie', 'canape', 'ordinateur', 'livre', 'vetement', 'arbre', 'bulle', 'flamme', 'goutte', 'orage', 'telephone', 'repere', 'camion');
  CREATE TYPE "public"."enum_pages_blocks_photo_texte_style_elements" AS ENUM('numeros', 'icones');
  CREATE TYPE "public"."enum_pages_blocks_photo_texte_fond" AS ENUM('auto', 'clair', 'beige', 'nuit');
  CREATE TYPE "public"."enum_pages_blocks_texte_encadre_elements_icone" AS ENUM('horloge', 'eclair', 'bouclier', 'alerte', 'cadenas', 'coeur', 'mains', 'equipe', 'document', 'documentValide', 'valide', 'balance', 'recyclage', 'etincelles', 'courbe', 'medaille', 'maison', 'carton', 'entrepot', 'immeuble', 'mallette', 'boutique', 'mairie', 'canape', 'ordinateur', 'livre', 'vetement', 'arbre', 'bulle', 'flamme', 'goutte', 'orage', 'telephone', 'repere', 'camion');
  CREATE TYPE "public"."enum_pages_blocks_texte_encadre_fond" AS ENUM('auto', 'clair', 'beige', 'nuit');
  CREATE TYPE "public"."enum_pages_blocks_preuve_fond" AS ENUM('auto', 'clair', 'beige', 'nuit');
  CREATE TYPE "public"."enum_pages_blocks_galerie_fond" AS ENUM('auto', 'clair', 'beige', 'nuit');
  CREATE TYPE "public"."enum_pages_blocks_faq_fond" AS ENUM('auto', 'clair', 'beige', 'nuit');
  CREATE TYPE "public"."enum_pages_blocks_services_fond" AS ENUM('auto', 'clair', 'beige', 'nuit');
  CREATE TYPE "public"."enum_pages_blocks_engagement_elements_icone" AS ENUM('horloge', 'eclair', 'bouclier', 'alerte', 'cadenas', 'coeur', 'mains', 'equipe', 'document', 'documentValide', 'valide', 'balance', 'recyclage', 'etincelles', 'courbe', 'medaille', 'maison', 'carton', 'entrepot', 'immeuble', 'mallette', 'boutique', 'mairie', 'canape', 'ordinateur', 'livre', 'vetement', 'arbre', 'bulle', 'flamme', 'goutte', 'orage', 'telephone', 'repere', 'camion');
  CREATE TYPE "public"."enum_pages_blocks_engagement_fond" AS ENUM('auto', 'clair', 'beige', 'nuit');
  CREATE TYPE "public"."enum_pages_blocks_valeurs_elements_icone" AS ENUM('horloge', 'eclair', 'bouclier', 'alerte', 'cadenas', 'coeur', 'mains', 'equipe', 'document', 'documentValide', 'valide', 'balance', 'recyclage', 'etincelles', 'courbe', 'medaille', 'maison', 'carton', 'entrepot', 'immeuble', 'mallette', 'boutique', 'mairie', 'canape', 'ordinateur', 'livre', 'vetement', 'arbre', 'bulle', 'flamme', 'goutte', 'orage', 'telephone', 'repere', 'camion');
  CREATE TYPE "public"."enum_pages_blocks_valeurs_fond" AS ENUM('auto', 'clair', 'beige', 'nuit');
  CREATE TYPE "public"."enum_pages_blocks_manifeste_elements_icone" AS ENUM('horloge', 'eclair', 'bouclier', 'alerte', 'cadenas', 'coeur', 'mains', 'equipe', 'document', 'documentValide', 'valide', 'balance', 'recyclage', 'etincelles', 'courbe', 'medaille', 'maison', 'carton', 'entrepot', 'immeuble', 'mallette', 'boutique', 'mairie', 'canape', 'ordinateur', 'livre', 'vetement', 'arbre', 'bulle', 'flamme', 'goutte', 'orage', 'telephone', 'repere', 'camion');
  CREATE TYPE "public"."enum_pages_blocks_manifeste_fond" AS ENUM('auto', 'clair', 'beige', 'nuit');
  CREATE TYPE "public"."enum_pages_blocks_engagements_cartes_icone" AS ENUM('horloge', 'eclair', 'bouclier', 'alerte', 'cadenas', 'coeur', 'mains', 'equipe', 'document', 'documentValide', 'valide', 'balance', 'recyclage', 'etincelles', 'courbe', 'medaille', 'maison', 'carton', 'entrepot', 'immeuble', 'mallette', 'boutique', 'mairie', 'canape', 'ordinateur', 'livre', 'vetement', 'arbre', 'bulle', 'flamme', 'goutte', 'orage', 'telephone', 'repere', 'camion');
  CREATE TYPE "public"."enum_pages_blocks_engagements_icone1" AS ENUM('horloge', 'eclair', 'bouclier', 'alerte', 'cadenas', 'coeur', 'mains', 'equipe', 'document', 'documentValide', 'valide', 'balance', 'recyclage', 'etincelles', 'courbe', 'medaille', 'maison', 'carton', 'entrepot', 'immeuble', 'mallette', 'boutique', 'mairie', 'canape', 'ordinateur', 'livre', 'vetement', 'arbre', 'bulle', 'flamme', 'goutte', 'orage', 'telephone', 'repere', 'camion');
  CREATE TYPE "public"."enum_pages_blocks_engagements_icone2" AS ENUM('horloge', 'eclair', 'bouclier', 'alerte', 'cadenas', 'coeur', 'mains', 'equipe', 'document', 'documentValide', 'valide', 'balance', 'recyclage', 'etincelles', 'courbe', 'medaille', 'maison', 'carton', 'entrepot', 'immeuble', 'mallette', 'boutique', 'mairie', 'canape', 'ordinateur', 'livre', 'vetement', 'arbre', 'bulle', 'flamme', 'goutte', 'orage', 'telephone', 'repere', 'camion');
  CREATE TYPE "public"."enum_pages_blocks_engagements_fond" AS ENUM('auto', 'clair', 'beige', 'nuit');
  CREATE TYPE "public"."enum_pages_blocks_autres_secteurs_fond" AS ENUM('auto', 'clair', 'beige', 'nuit');
  CREATE TYPE "public"."enum_pages_modele" AS ENUM('page', 'secteur', 'legal');
  CREATE TYPE "public"."enum_pages_encadre_type" AS ENUM('aucun', 'liste', 'chiffre', 'urgence', 'telephone', 'services');
  CREATE TABLE "pages_encadre_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_intro_paragraphes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_intro_etiquettes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surtitre" varchar,
  	"titre" varchar,
  	"accroche" varchar,
  	"encadre_icone" "enum_pages_blocks_intro_encadre_icone",
  	"encadre_titre" varchar,
  	"encadre" varchar,
  	"etiquettes_titre" varchar,
  	"fond" "enum_pages_blocks_intro_fond" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cartes_elements" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icone" "enum_pages_blocks_cartes_elements_icone",
  	"titre" varchar,
  	"texte" varchar,
  	"lien" varchar
  );
  
  CREATE TABLE "pages_blocks_cartes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surtitre" varchar,
  	"titre" varchar,
  	"texte" varchar,
  	"style" "enum_pages_blocks_cartes_style" DEFAULT 'rangees',
  	"colonnes" "enum_pages_blocks_cartes_colonnes" DEFAULT '4',
  	"fin_titre" varchar,
  	"fin_texte" varchar,
  	"fin_lien_texte" varchar,
  	"fin_lien" varchar,
  	"fond" "enum_pages_blocks_cartes_fond" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_etapes_elements" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titre" varchar,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_etapes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surtitre" varchar,
  	"titre" varchar,
  	"texte" varchar,
  	"style" "enum_pages_blocks_etapes_style" DEFAULT 'frise',
  	"bouton_texte" varchar,
  	"bouton_lien" varchar,
  	"fond" "enum_pages_blocks_etapes_fond" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_photo_texte_paragraphes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_photo_texte_elements" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icone" "enum_pages_blocks_photo_texte_elements_icone",
  	"titre" varchar,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_photo_texte" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surtitre" varchar,
  	"titre" varchar,
  	"texte" varchar,
  	"image_id" integer,
  	"image_repli" varchar,
  	"image_alt" varchar,
  	"photo_a_droite" boolean,
  	"paysage" boolean,
  	"style_elements" "enum_pages_blocks_photo_texte_style_elements" DEFAULT 'numeros',
  	"fond" "enum_pages_blocks_photo_texte_fond" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_texte_encadre_paragraphes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_texte_encadre_puces" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_texte_encadre_elements" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icone" "enum_pages_blocks_texte_encadre_elements_icone",
  	"titre" varchar,
  	"texte" varchar,
  	"lien" varchar
  );
  
  CREATE TABLE "pages_blocks_texte_encadre" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surtitre" varchar,
  	"titre" varchar,
  	"encadre_titre" varchar,
  	"fond" "enum_pages_blocks_texte_encadre_fond" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_preuve_chiffres" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_preuve" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"avant_id" integer,
  	"avant_repli" varchar,
  	"apres_id" integer,
  	"apres_repli" varchar,
  	"alt" varchar,
  	"lieu" varchar,
  	"titre" varchar,
  	"texte" varchar,
  	"photo_a_droite" boolean,
  	"fond" "enum_pages_blocks_preuve_fond" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_galerie_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titre" varchar,
  	"paysage" boolean,
  	"avant_id" integer,
  	"avant_repli" varchar,
  	"apres_id" integer,
  	"apres_repli" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "pages_blocks_galerie" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surtitre" varchar,
  	"titre" varchar,
  	"texte" varchar,
  	"bouton_texte" varchar,
  	"bouton_lien" varchar,
  	"fond" "enum_pages_blocks_galerie_fond" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"reponse" varchar
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surtitre" varchar,
  	"titre" varchar,
  	"texte" varchar,
  	"fond" "enum_pages_blocks_faq_fond" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_services_services_puces" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_services_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titre" varchar,
  	"lien" varchar,
  	"image_id" integer,
  	"image_repli" varchar,
  	"image_alt" varchar,
  	"paysage" boolean,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surtitre" varchar,
  	"titre" varchar,
  	"texte" varchar,
  	"bouton_texte" varchar DEFAULT 'Découvrir ce service',
  	"fond" "enum_pages_blocks_services_fond" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_engagement_elements" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icone" "enum_pages_blocks_engagement_elements_icone",
  	"titre" varchar,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_engagement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surtitre" varchar,
  	"titre" varchar,
  	"texte" varchar,
  	"fond" "enum_pages_blocks_engagement_fond" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_valeurs_elements" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icone" "enum_pages_blocks_valeurs_elements_icone",
  	"titre" varchar,
  	"texte" varchar,
  	"engagement" varchar
  );
  
  CREATE TABLE "pages_blocks_valeurs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surtitre" varchar,
  	"titre" varchar,
  	"texte" varchar,
  	"image_id" integer,
  	"image_repli" varchar,
  	"image_alt" varchar,
  	"fond" "enum_pages_blocks_valeurs_fond" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_manifeste_elements" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icone" "enum_pages_blocks_manifeste_elements_icone",
  	"titre" varchar,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_manifeste" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surtitre" varchar,
  	"citation" varchar,
  	"image_id" integer,
  	"image_repli" varchar,
  	"image_alt" varchar,
  	"fond" "enum_pages_blocks_manifeste_fond" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_engagements_puces1" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_engagements_puces2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_engagements_cartes_puces" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_engagements_cartes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icone" "enum_pages_blocks_engagements_cartes_icone",
  	"titre" varchar,
  	"texte" varchar
  );
  
  CREATE TABLE "pages_blocks_engagements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surtitre" varchar,
  	"titre" varchar,
  	"texte" varchar,
  	"avant_id" integer,
  	"avant_repli" varchar,
  	"apres_id" integer,
  	"apres_repli" varchar,
  	"lieu" varchar,
  	"legende" varchar,
  	"icone1" "enum_pages_blocks_engagements_icone1",
  	"titre1" varchar,
  	"texte1" varchar,
  	"lien_texte1" varchar,
  	"lien1" varchar,
  	"image2_id" integer,
  	"image2_repli" varchar,
  	"image2_alt" varchar,
  	"icone2" "enum_pages_blocks_engagements_icone2",
  	"titre2" varchar,
  	"texte2" varchar,
  	"fond" "enum_pages_blocks_engagements_fond" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_autres_secteurs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titre" varchar DEFAULT 'Nous accompagnons aussi',
  	"fond" "enum_pages_blocks_autres_secteurs_fond" DEFAULT 'auto',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titre" varchar,
  	"texte" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nom" varchar NOT NULL,
  	"chemin" varchar NOT NULL,
  	"modele" "enum_pages_modele" DEFAULT 'page' NOT NULL,
  	"ordre" numeric,
  	"surtitre" varchar,
  	"titre" varchar NOT NULL,
  	"texte" varchar,
  	"fil_ariane" varchar,
  	"bouton" varchar,
  	"maj_le" varchar,
  	"image_id" integer,
  	"image_repli" varchar,
  	"image_alt" varchar,
  	"encadre_type" "enum_pages_encadre_type" DEFAULT 'aucun',
  	"encadre_titre" varchar,
  	"encadre_valeur" varchar,
  	"encadre_suffixe" varchar,
  	"encadre_texte" varchar,
  	"cta_titre" varchar,
  	"cta_texte" varchar,
  	"seo_titre" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "pages_encadre_points" ADD CONSTRAINT "pages_encadre_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_intro_paragraphes" ADD CONSTRAINT "pages_blocks_intro_paragraphes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_intro_etiquettes" ADD CONSTRAINT "pages_blocks_intro_etiquettes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_intro" ADD CONSTRAINT "pages_blocks_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cartes_elements" ADD CONSTRAINT "pages_blocks_cartes_elements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cartes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cartes" ADD CONSTRAINT "pages_blocks_cartes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_etapes_elements" ADD CONSTRAINT "pages_blocks_etapes_elements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_etapes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_etapes" ADD CONSTRAINT "pages_blocks_etapes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_photo_texte_paragraphes" ADD CONSTRAINT "pages_blocks_photo_texte_paragraphes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_photo_texte"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_photo_texte_elements" ADD CONSTRAINT "pages_blocks_photo_texte_elements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_photo_texte"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_photo_texte" ADD CONSTRAINT "pages_blocks_photo_texte_image_id_medias_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."medias"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_photo_texte" ADD CONSTRAINT "pages_blocks_photo_texte_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_texte_encadre_paragraphes" ADD CONSTRAINT "pages_blocks_texte_encadre_paragraphes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_texte_encadre"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_texte_encadre_puces" ADD CONSTRAINT "pages_blocks_texte_encadre_puces_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_texte_encadre"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_texte_encadre_elements" ADD CONSTRAINT "pages_blocks_texte_encadre_elements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_texte_encadre"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_texte_encadre" ADD CONSTRAINT "pages_blocks_texte_encadre_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_preuve_chiffres" ADD CONSTRAINT "pages_blocks_preuve_chiffres_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_preuve"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_preuve" ADD CONSTRAINT "pages_blocks_preuve_avant_id_medias_id_fk" FOREIGN KEY ("avant_id") REFERENCES "public"."medias"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_preuve" ADD CONSTRAINT "pages_blocks_preuve_apres_id_medias_id_fk" FOREIGN KEY ("apres_id") REFERENCES "public"."medias"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_preuve" ADD CONSTRAINT "pages_blocks_preuve_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_galerie_photos" ADD CONSTRAINT "pages_blocks_galerie_photos_avant_id_medias_id_fk" FOREIGN KEY ("avant_id") REFERENCES "public"."medias"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_galerie_photos" ADD CONSTRAINT "pages_blocks_galerie_photos_apres_id_medias_id_fk" FOREIGN KEY ("apres_id") REFERENCES "public"."medias"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_galerie_photos" ADD CONSTRAINT "pages_blocks_galerie_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_galerie"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_galerie" ADD CONSTRAINT "pages_blocks_galerie_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_questions" ADD CONSTRAINT "pages_blocks_faq_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_services_services_puces" ADD CONSTRAINT "pages_blocks_services_services_puces_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_services_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_services_services" ADD CONSTRAINT "pages_blocks_services_services_image_id_medias_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."medias"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_services_services" ADD CONSTRAINT "pages_blocks_services_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_services" ADD CONSTRAINT "pages_blocks_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_engagement_elements" ADD CONSTRAINT "pages_blocks_engagement_elements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_engagement"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_engagement" ADD CONSTRAINT "pages_blocks_engagement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_valeurs_elements" ADD CONSTRAINT "pages_blocks_valeurs_elements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_valeurs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_valeurs" ADD CONSTRAINT "pages_blocks_valeurs_image_id_medias_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."medias"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_valeurs" ADD CONSTRAINT "pages_blocks_valeurs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_manifeste_elements" ADD CONSTRAINT "pages_blocks_manifeste_elements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_manifeste"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_manifeste" ADD CONSTRAINT "pages_blocks_manifeste_image_id_medias_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."medias"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_manifeste" ADD CONSTRAINT "pages_blocks_manifeste_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_engagements_puces1" ADD CONSTRAINT "pages_blocks_engagements_puces1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_engagements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_engagements_puces2" ADD CONSTRAINT "pages_blocks_engagements_puces2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_engagements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_engagements_cartes_puces" ADD CONSTRAINT "pages_blocks_engagements_cartes_puces_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_engagements_cartes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_engagements_cartes" ADD CONSTRAINT "pages_blocks_engagements_cartes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_engagements"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_engagements" ADD CONSTRAINT "pages_blocks_engagements_avant_id_medias_id_fk" FOREIGN KEY ("avant_id") REFERENCES "public"."medias"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_engagements" ADD CONSTRAINT "pages_blocks_engagements_apres_id_medias_id_fk" FOREIGN KEY ("apres_id") REFERENCES "public"."medias"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_engagements" ADD CONSTRAINT "pages_blocks_engagements_image2_id_medias_id_fk" FOREIGN KEY ("image2_id") REFERENCES "public"."medias"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_engagements" ADD CONSTRAINT "pages_blocks_engagements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_autres_secteurs" ADD CONSTRAINT "pages_blocks_autres_secteurs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_articles" ADD CONSTRAINT "pages_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_image_id_medias_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."medias"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_encadre_points_order_idx" ON "pages_encadre_points" USING btree ("_order");
  CREATE INDEX "pages_encadre_points_parent_id_idx" ON "pages_encadre_points" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_intro_paragraphes_order_idx" ON "pages_blocks_intro_paragraphes" USING btree ("_order");
  CREATE INDEX "pages_blocks_intro_paragraphes_parent_id_idx" ON "pages_blocks_intro_paragraphes" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_intro_etiquettes_order_idx" ON "pages_blocks_intro_etiquettes" USING btree ("_order");
  CREATE INDEX "pages_blocks_intro_etiquettes_parent_id_idx" ON "pages_blocks_intro_etiquettes" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_intro_order_idx" ON "pages_blocks_intro" USING btree ("_order");
  CREATE INDEX "pages_blocks_intro_parent_id_idx" ON "pages_blocks_intro" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_intro_path_idx" ON "pages_blocks_intro" USING btree ("_path");
  CREATE INDEX "pages_blocks_cartes_elements_order_idx" ON "pages_blocks_cartes_elements" USING btree ("_order");
  CREATE INDEX "pages_blocks_cartes_elements_parent_id_idx" ON "pages_blocks_cartes_elements" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cartes_order_idx" ON "pages_blocks_cartes" USING btree ("_order");
  CREATE INDEX "pages_blocks_cartes_parent_id_idx" ON "pages_blocks_cartes" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cartes_path_idx" ON "pages_blocks_cartes" USING btree ("_path");
  CREATE INDEX "pages_blocks_etapes_elements_order_idx" ON "pages_blocks_etapes_elements" USING btree ("_order");
  CREATE INDEX "pages_blocks_etapes_elements_parent_id_idx" ON "pages_blocks_etapes_elements" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_etapes_order_idx" ON "pages_blocks_etapes" USING btree ("_order");
  CREATE INDEX "pages_blocks_etapes_parent_id_idx" ON "pages_blocks_etapes" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_etapes_path_idx" ON "pages_blocks_etapes" USING btree ("_path");
  CREATE INDEX "pages_blocks_photo_texte_paragraphes_order_idx" ON "pages_blocks_photo_texte_paragraphes" USING btree ("_order");
  CREATE INDEX "pages_blocks_photo_texte_paragraphes_parent_id_idx" ON "pages_blocks_photo_texte_paragraphes" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_photo_texte_elements_order_idx" ON "pages_blocks_photo_texte_elements" USING btree ("_order");
  CREATE INDEX "pages_blocks_photo_texte_elements_parent_id_idx" ON "pages_blocks_photo_texte_elements" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_photo_texte_order_idx" ON "pages_blocks_photo_texte" USING btree ("_order");
  CREATE INDEX "pages_blocks_photo_texte_parent_id_idx" ON "pages_blocks_photo_texte" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_photo_texte_path_idx" ON "pages_blocks_photo_texte" USING btree ("_path");
  CREATE INDEX "pages_blocks_photo_texte_image_idx" ON "pages_blocks_photo_texte" USING btree ("image_id");
  CREATE INDEX "pages_blocks_texte_encadre_paragraphes_order_idx" ON "pages_blocks_texte_encadre_paragraphes" USING btree ("_order");
  CREATE INDEX "pages_blocks_texte_encadre_paragraphes_parent_id_idx" ON "pages_blocks_texte_encadre_paragraphes" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_texte_encadre_puces_order_idx" ON "pages_blocks_texte_encadre_puces" USING btree ("_order");
  CREATE INDEX "pages_blocks_texte_encadre_puces_parent_id_idx" ON "pages_blocks_texte_encadre_puces" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_texte_encadre_elements_order_idx" ON "pages_blocks_texte_encadre_elements" USING btree ("_order");
  CREATE INDEX "pages_blocks_texte_encadre_elements_parent_id_idx" ON "pages_blocks_texte_encadre_elements" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_texte_encadre_order_idx" ON "pages_blocks_texte_encadre" USING btree ("_order");
  CREATE INDEX "pages_blocks_texte_encadre_parent_id_idx" ON "pages_blocks_texte_encadre" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_texte_encadre_path_idx" ON "pages_blocks_texte_encadre" USING btree ("_path");
  CREATE INDEX "pages_blocks_preuve_chiffres_order_idx" ON "pages_blocks_preuve_chiffres" USING btree ("_order");
  CREATE INDEX "pages_blocks_preuve_chiffres_parent_id_idx" ON "pages_blocks_preuve_chiffres" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_preuve_order_idx" ON "pages_blocks_preuve" USING btree ("_order");
  CREATE INDEX "pages_blocks_preuve_parent_id_idx" ON "pages_blocks_preuve" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_preuve_path_idx" ON "pages_blocks_preuve" USING btree ("_path");
  CREATE INDEX "pages_blocks_preuve_avant_idx" ON "pages_blocks_preuve" USING btree ("avant_id");
  CREATE INDEX "pages_blocks_preuve_apres_idx" ON "pages_blocks_preuve" USING btree ("apres_id");
  CREATE INDEX "pages_blocks_galerie_photos_order_idx" ON "pages_blocks_galerie_photos" USING btree ("_order");
  CREATE INDEX "pages_blocks_galerie_photos_parent_id_idx" ON "pages_blocks_galerie_photos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_galerie_photos_avant_idx" ON "pages_blocks_galerie_photos" USING btree ("avant_id");
  CREATE INDEX "pages_blocks_galerie_photos_apres_idx" ON "pages_blocks_galerie_photos" USING btree ("apres_id");
  CREATE INDEX "pages_blocks_galerie_order_idx" ON "pages_blocks_galerie" USING btree ("_order");
  CREATE INDEX "pages_blocks_galerie_parent_id_idx" ON "pages_blocks_galerie" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_galerie_path_idx" ON "pages_blocks_galerie" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_questions_order_idx" ON "pages_blocks_faq_questions" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_questions_parent_id_idx" ON "pages_blocks_faq_questions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_services_services_puces_order_idx" ON "pages_blocks_services_services_puces" USING btree ("_order");
  CREATE INDEX "pages_blocks_services_services_puces_parent_id_idx" ON "pages_blocks_services_services_puces" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_services_services_order_idx" ON "pages_blocks_services_services" USING btree ("_order");
  CREATE INDEX "pages_blocks_services_services_parent_id_idx" ON "pages_blocks_services_services" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_services_services_image_idx" ON "pages_blocks_services_services" USING btree ("image_id");
  CREATE INDEX "pages_blocks_services_order_idx" ON "pages_blocks_services" USING btree ("_order");
  CREATE INDEX "pages_blocks_services_parent_id_idx" ON "pages_blocks_services" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_services_path_idx" ON "pages_blocks_services" USING btree ("_path");
  CREATE INDEX "pages_blocks_engagement_elements_order_idx" ON "pages_blocks_engagement_elements" USING btree ("_order");
  CREATE INDEX "pages_blocks_engagement_elements_parent_id_idx" ON "pages_blocks_engagement_elements" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_engagement_order_idx" ON "pages_blocks_engagement" USING btree ("_order");
  CREATE INDEX "pages_blocks_engagement_parent_id_idx" ON "pages_blocks_engagement" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_engagement_path_idx" ON "pages_blocks_engagement" USING btree ("_path");
  CREATE INDEX "pages_blocks_valeurs_elements_order_idx" ON "pages_blocks_valeurs_elements" USING btree ("_order");
  CREATE INDEX "pages_blocks_valeurs_elements_parent_id_idx" ON "pages_blocks_valeurs_elements" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_valeurs_order_idx" ON "pages_blocks_valeurs" USING btree ("_order");
  CREATE INDEX "pages_blocks_valeurs_parent_id_idx" ON "pages_blocks_valeurs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_valeurs_path_idx" ON "pages_blocks_valeurs" USING btree ("_path");
  CREATE INDEX "pages_blocks_valeurs_image_idx" ON "pages_blocks_valeurs" USING btree ("image_id");
  CREATE INDEX "pages_blocks_manifeste_elements_order_idx" ON "pages_blocks_manifeste_elements" USING btree ("_order");
  CREATE INDEX "pages_blocks_manifeste_elements_parent_id_idx" ON "pages_blocks_manifeste_elements" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_manifeste_order_idx" ON "pages_blocks_manifeste" USING btree ("_order");
  CREATE INDEX "pages_blocks_manifeste_parent_id_idx" ON "pages_blocks_manifeste" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_manifeste_path_idx" ON "pages_blocks_manifeste" USING btree ("_path");
  CREATE INDEX "pages_blocks_manifeste_image_idx" ON "pages_blocks_manifeste" USING btree ("image_id");
  CREATE INDEX "pages_blocks_engagements_puces1_order_idx" ON "pages_blocks_engagements_puces1" USING btree ("_order");
  CREATE INDEX "pages_blocks_engagements_puces1_parent_id_idx" ON "pages_blocks_engagements_puces1" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_engagements_puces2_order_idx" ON "pages_blocks_engagements_puces2" USING btree ("_order");
  CREATE INDEX "pages_blocks_engagements_puces2_parent_id_idx" ON "pages_blocks_engagements_puces2" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_engagements_cartes_puces_order_idx" ON "pages_blocks_engagements_cartes_puces" USING btree ("_order");
  CREATE INDEX "pages_blocks_engagements_cartes_puces_parent_id_idx" ON "pages_blocks_engagements_cartes_puces" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_engagements_cartes_order_idx" ON "pages_blocks_engagements_cartes" USING btree ("_order");
  CREATE INDEX "pages_blocks_engagements_cartes_parent_id_idx" ON "pages_blocks_engagements_cartes" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_engagements_order_idx" ON "pages_blocks_engagements" USING btree ("_order");
  CREATE INDEX "pages_blocks_engagements_parent_id_idx" ON "pages_blocks_engagements" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_engagements_path_idx" ON "pages_blocks_engagements" USING btree ("_path");
  CREATE INDEX "pages_blocks_engagements_avant_idx" ON "pages_blocks_engagements" USING btree ("avant_id");
  CREATE INDEX "pages_blocks_engagements_apres_idx" ON "pages_blocks_engagements" USING btree ("apres_id");
  CREATE INDEX "pages_blocks_engagements_image2_idx" ON "pages_blocks_engagements" USING btree ("image2_id");
  CREATE INDEX "pages_blocks_autres_secteurs_order_idx" ON "pages_blocks_autres_secteurs" USING btree ("_order");
  CREATE INDEX "pages_blocks_autres_secteurs_parent_id_idx" ON "pages_blocks_autres_secteurs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_autres_secteurs_path_idx" ON "pages_blocks_autres_secteurs" USING btree ("_path");
  CREATE INDEX "pages_articles_order_idx" ON "pages_articles" USING btree ("_order");
  CREATE INDEX "pages_articles_parent_id_idx" ON "pages_articles" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_chemin_idx" ON "pages" USING btree ("chemin");
  CREATE INDEX "pages_image_idx" ON "pages" USING btree ("image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");`)

  // Pages du site : on recopie le contenu actuel de chaque page (une fiche par page, jamais en double).
  for (const page of pagesDeDepart) {
    const deja = await payload.find({ collection: 'pages', where: { chemin: { equals: page.chemin } }, limit: 1, depth: 0, req })
    if (deja.totalDocs) continue
    await payload.create({ collection: 'pages', data: page as never, req, overrideAccess: true, context: { importInitial: true } })
  }
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_encadre_points" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_intro_paragraphes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_intro_etiquettes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_intro" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_cartes_elements" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_cartes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_etapes_elements" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_etapes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_photo_texte_paragraphes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_photo_texte_elements" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_photo_texte" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_texte_encadre_paragraphes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_texte_encadre_puces" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_texte_encadre_elements" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_texte_encadre" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_preuve_chiffres" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_preuve" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_galerie_photos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_galerie" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_faq_questions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_services_services_puces" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_services_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_engagement_elements" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_engagement" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_valeurs_elements" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_valeurs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_manifeste_elements" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_manifeste" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_engagements_puces1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_engagements_puces2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_engagements_cartes_puces" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_engagements_cartes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_engagements" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_autres_secteurs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_articles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_encadre_points" CASCADE;
  DROP TABLE "pages_blocks_intro_paragraphes" CASCADE;
  DROP TABLE "pages_blocks_intro_etiquettes" CASCADE;
  DROP TABLE "pages_blocks_intro" CASCADE;
  DROP TABLE "pages_blocks_cartes_elements" CASCADE;
  DROP TABLE "pages_blocks_cartes" CASCADE;
  DROP TABLE "pages_blocks_etapes_elements" CASCADE;
  DROP TABLE "pages_blocks_etapes" CASCADE;
  DROP TABLE "pages_blocks_photo_texte_paragraphes" CASCADE;
  DROP TABLE "pages_blocks_photo_texte_elements" CASCADE;
  DROP TABLE "pages_blocks_photo_texte" CASCADE;
  DROP TABLE "pages_blocks_texte_encadre_paragraphes" CASCADE;
  DROP TABLE "pages_blocks_texte_encadre_puces" CASCADE;
  DROP TABLE "pages_blocks_texte_encadre_elements" CASCADE;
  DROP TABLE "pages_blocks_texte_encadre" CASCADE;
  DROP TABLE "pages_blocks_preuve_chiffres" CASCADE;
  DROP TABLE "pages_blocks_preuve" CASCADE;
  DROP TABLE "pages_blocks_galerie_photos" CASCADE;
  DROP TABLE "pages_blocks_galerie" CASCADE;
  DROP TABLE "pages_blocks_faq_questions" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_services_services_puces" CASCADE;
  DROP TABLE "pages_blocks_services_services" CASCADE;
  DROP TABLE "pages_blocks_services" CASCADE;
  DROP TABLE "pages_blocks_engagement_elements" CASCADE;
  DROP TABLE "pages_blocks_engagement" CASCADE;
  DROP TABLE "pages_blocks_valeurs_elements" CASCADE;
  DROP TABLE "pages_blocks_valeurs" CASCADE;
  DROP TABLE "pages_blocks_manifeste_elements" CASCADE;
  DROP TABLE "pages_blocks_manifeste" CASCADE;
  DROP TABLE "pages_blocks_engagements_puces1" CASCADE;
  DROP TABLE "pages_blocks_engagements_puces2" CASCADE;
  DROP TABLE "pages_blocks_engagements_cartes_puces" CASCADE;
  DROP TABLE "pages_blocks_engagements_cartes" CASCADE;
  DROP TABLE "pages_blocks_engagements" CASCADE;
  DROP TABLE "pages_blocks_autres_secteurs" CASCADE;
  DROP TABLE "pages_articles" CASCADE;
  DROP TABLE "pages" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_pages_fk";
  
  DROP INDEX "payload_locked_documents_rels_pages_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "pages_id";
  DROP TYPE "public"."enum_pages_blocks_intro_encadre_icone";
  DROP TYPE "public"."enum_pages_blocks_intro_fond";
  DROP TYPE "public"."enum_pages_blocks_cartes_elements_icone";
  DROP TYPE "public"."enum_pages_blocks_cartes_style";
  DROP TYPE "public"."enum_pages_blocks_cartes_colonnes";
  DROP TYPE "public"."enum_pages_blocks_cartes_fond";
  DROP TYPE "public"."enum_pages_blocks_etapes_style";
  DROP TYPE "public"."enum_pages_blocks_etapes_fond";
  DROP TYPE "public"."enum_pages_blocks_photo_texte_elements_icone";
  DROP TYPE "public"."enum_pages_blocks_photo_texte_style_elements";
  DROP TYPE "public"."enum_pages_blocks_photo_texte_fond";
  DROP TYPE "public"."enum_pages_blocks_texte_encadre_elements_icone";
  DROP TYPE "public"."enum_pages_blocks_texte_encadre_fond";
  DROP TYPE "public"."enum_pages_blocks_preuve_fond";
  DROP TYPE "public"."enum_pages_blocks_galerie_fond";
  DROP TYPE "public"."enum_pages_blocks_faq_fond";
  DROP TYPE "public"."enum_pages_blocks_services_fond";
  DROP TYPE "public"."enum_pages_blocks_engagement_elements_icone";
  DROP TYPE "public"."enum_pages_blocks_engagement_fond";
  DROP TYPE "public"."enum_pages_blocks_valeurs_elements_icone";
  DROP TYPE "public"."enum_pages_blocks_valeurs_fond";
  DROP TYPE "public"."enum_pages_blocks_manifeste_elements_icone";
  DROP TYPE "public"."enum_pages_blocks_manifeste_fond";
  DROP TYPE "public"."enum_pages_blocks_engagements_cartes_icone";
  DROP TYPE "public"."enum_pages_blocks_engagements_icone1";
  DROP TYPE "public"."enum_pages_blocks_engagements_icone2";
  DROP TYPE "public"."enum_pages_blocks_engagements_fond";
  DROP TYPE "public"."enum_pages_blocks_autres_secteurs_fond";
  DROP TYPE "public"."enum_pages_modele";
  DROP TYPE "public"."enum_pages_encadre_type";`)
}
