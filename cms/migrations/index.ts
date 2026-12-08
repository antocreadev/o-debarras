import * as migration_20261116_151628_init from './20261116_151628_init';
import * as migration_20261116_154647_accueil from './20261116_154647_accueil';
import * as migration_20261205_105544_hero_videos from './20261205_105544_hero_videos';
import * as migration_20261205_124919_avis_reseaux from './20261205_124919_avis_reseaux';
import * as migration_20261205_134538_pages_du_site from './20261205_134538_pages_du_site';
import * as migration_20261205_160000_photos_videos_existantes from './20261205_160000_photos_videos_existantes';
import * as migration_20261208_105914_textes_modifiables from './20261208_105914_textes_modifiables';

export const migrations = [
  {
    up: migration_20261116_151628_init.up,
    down: migration_20261116_151628_init.down,
    name: '20261116_151628_init',
  },
  {
    up: migration_20261116_154647_accueil.up,
    down: migration_20261116_154647_accueil.down,
    name: '20261116_154647_accueil',
  },
  {
    up: migration_20261205_105544_hero_videos.up,
    down: migration_20261205_105544_hero_videos.down,
    name: '20261205_105544_hero_videos',
  },
  {
    up: migration_20261205_124919_avis_reseaux.up,
    down: migration_20261205_124919_avis_reseaux.down,
    name: '20261205_124919_avis_reseaux',
  },
  {
    up: migration_20261205_134538_pages_du_site.up,
    down: migration_20261205_134538_pages_du_site.down,
    name: '20261205_134538_pages_du_site',
  },
  {
    up: migration_20261205_160000_photos_videos_existantes.up,
    down: migration_20261205_160000_photos_videos_existantes.down,
    name: '20261205_160000_photos_videos_existantes',
  },
  {
    up: migration_20261208_105914_textes_modifiables.up,
    down: migration_20261208_105914_textes_modifiables.down,
    name: '20261208_105914_textes_modifiables'
  },
];
