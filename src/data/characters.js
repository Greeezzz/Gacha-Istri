const base = import.meta.env.BASE_URL

// Display name -> image file in /public/img
const FILES = {
  Shorekeeper: 'shorekeeper.jpg',
  Zani: 'zani.jpg',
  Citlali: 'citlali.jpeg',
  'Kurumi Tokisaki': 'kurumi.jpeg',
  Yuki: 'yuki.jpeg',
  Makima: 'makima.jpg',
  Reze: 'reze.jpg',
  'Chisato Nikishigi': 'chisato.jpeg',
  'Mikasa Ackerman': 'mikasa.jpeg',
  'Asuna Yuuki': 'asuna.jpeg',
  'Kurisu Makise': 'kurisu.jpeg',
  'Mai Sakurajima': 'mai.jpeg',
  'Violet Evergarden': 'violet.jpeg',
  Megumin: 'megumin.jpeg',
  Rem: 'rem.jpeg',
  Herta: 'herta.jpeg',
  Elaina: 'elaina.jpeg',
  'Takina Inoue': 'takina.jpeg',
  Quanxi: 'quanxi.jpeg',
  'Madoka Yuzuhara': 'madoka.jpeg',
  'Sakura Haruno': 'sakura.jpeg',
  'Ochaco Uraraka': 'uraraka.jpeg',
  'Momo Yaoyorozu': 'momo.jpeg',
  'Nico Yazawa': 'nico.jpeg',
  'Yui Hirasawa': 'yui.jpeg',
  'Rikka Takanashi': 'rikka.jpeg',
  'Kagome Higurashi': 'kagome.jpeg',
  'Taiga Aisaka': 'taiga.jpeg',
  'Chitoge Kirisaki': 'chitoge.jpeg',
  'Ryo Yamada': 'ryo.jpeg',
  'Hu Tao': 'hu-tao.jpeg',
  Power: 'power.jpeg',
  Alya: 'alya.jpeg',
}

// Pool per rarity. Order here is the catalogue order (the "No." shown in the collection).
export const POOL = {
  SSR: ['Shorekeeper', 'Zani', 'Citlali', 'Kurumi Tokisaki', 'Yuki', 'Makima', 'Reze', 'Chisato Nikishigi'],
  SR: [
    'Mikasa Ackerman', 'Asuna Yuuki', 'Kurisu Makise', 'Mai Sakurajima', 'Violet Evergarden', 'Megumin',
    'Rem', 'Herta', 'Elaina', 'Takina Inoue', 'Quanxi', 'Madoka Yuzuhara',
  ],
  R: [
    'Sakura Haruno', 'Ochaco Uraraka', 'Momo Yaoyorozu', 'Nico Yazawa', 'Yui Hirasawa', 'Rikka Takanashi',
    'Kagome Higurashi', 'Taiga Aisaka', 'Chitoge Kirisaki', 'Ryo Yamada', 'Hu Tao', 'Power',
  ],
}

export const RATES = { SSR: 1, SR: 9, R: 90 }
export const PITY_LIMIT = 90

/** Every character, in catalogue order, with a stable number and image URL. */
export const CATALOGUE = ['SSR', 'SR', 'R'].flatMap((tier) => POOL[tier].map((name) => ({ name, tier }))).map(
  (c, i) => ({ ...c, no: i + 1, image: `${base}img/${FILES[c.name]}` }),
)

export const BY_NAME = Object.fromEntries(CATALOGUE.map((c) => [c.name, c]))
