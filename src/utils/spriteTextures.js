import * as THREE from 'three';

export const ITEM_TEXTURES = [
  { file: 'emerald.png', name: 'Emerald' },
  { file: 'diamond_sword.png', name: 'Diamond Sword' },
  { file: 'netherite_sword.png', name: 'Netherite Sword' },
  { file: 'trident.png', name: 'Trident' },
  { file: 'mace.png', name: 'Heavy Mace' },
  { file: 'totem_of_undying.png', name: 'Totem of Undying' },
  { file: 'ender_eye.png', name: 'Eye of Ender' },
  { file: 'ender_pearl.png', name: 'Ender Pearl' },
  { file: 'nether_star.png', name: 'Nether Star' },
  { file: 'compass_00.png', name: 'Compass' },
  { file: 'recovery_compass_00.png', name: 'Recovery Compass' },
  { file: 'spyglass.png', name: 'Spyglass' },
  { file: 'elytra.png', name: 'Elytra' },
  { file: 'golden_apple.png', name: 'Golden Apple' },
  { file: 'enchanted_book.png', name: 'Enchanted Book' },
  { file: 'amethyst_shard.png', name: 'Amethyst Shard' },
  { file: 'bow.png', name: 'Bow' },
  { file: 'crossbow_standby.png', name: 'Crossbow' },
];

let cachedPromise = null;

/**
 * Loads the 128x128 enhanced PNG textures extracted from the Classique texture pack.
 */
export function loadMinecraftItemTextures() {
  if (cachedPromise) return cachedPromise;

  const loader = new THREE.TextureLoader();

  cachedPromise = Promise.all(
    ITEM_TEXTURES.map(
      (item) =>
        new Promise((resolve) => {
          const url = `/assets/textures/items/${item.file}`;
          loader.load(
            url,
            (texture) => {
              texture.magFilter = THREE.NearestFilter;
              texture.minFilter = THREE.NearestFilter;
              texture.colorSpace = THREE.SRGBColorSpace;
              texture.needsUpdate = true;
              resolve({
                name: item.name,
                pngUrl: url,
                texture,
              });
            },
            undefined,
            () => resolve(null)
          );
        })
    )
  ).then((results) => results.filter(Boolean));

  return cachedPromise;
}
