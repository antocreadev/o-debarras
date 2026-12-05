import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "accueil_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"medias_id" integer
  );
  
  ALTER TABLE "accueil" ALTER COLUMN "hero_titre" SET DEFAULT 'Le débarras en Corse, rapide, propre et sans surprise.';
  ALTER TABLE "accueil_rels" ADD CONSTRAINT "accueil_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."accueil"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "accueil_rels" ADD CONSTRAINT "accueil_rels_medias_fk" FOREIGN KEY ("medias_id") REFERENCES "public"."medias"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "accueil_rels_order_idx" ON "accueil_rels" USING btree ("order");
  CREATE INDEX "accueil_rels_parent_idx" ON "accueil_rels" USING btree ("parent_id");
  CREATE INDEX "accueil_rels_path_idx" ON "accueil_rels" USING btree ("path");
  CREATE INDEX "accueil_rels_medias_id_idx" ON "accueil_rels" USING btree ("medias_id");`)
  // nouveau design : le titre par défaut de l'ancien site (« Ò Débarras ») devient une vraie phrase d'accroche
  await db.execute(sql`UPDATE "accueil" SET "hero_titre" = 'Le débarras en Corse, rapide, propre et sans surprise.' WHERE "hero_titre" = 'Ò Débarras';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "accueil_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "accueil_rels" CASCADE;
  ALTER TABLE "accueil" ALTER COLUMN "hero_titre" SET DEFAULT 'Ò Débarras';`)
}
