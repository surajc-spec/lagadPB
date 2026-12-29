// src/data/products.js
export const products = [
  {
    id: 'mawa',
    slug: 'mawa-malai-creamy',
    name: 'Mawa Malai Creamy',
    tagline: 'Your favourite mithai, in a spoon.',
    image: '/images/mawa-jar.jpg',
    gallery: [
      '/images/mawa-jar.jpg',
      '/images/2M-FBv9gFYQ.jpg',
      '/images/5M-QalWvcbK.jpg',
    ],
    description:
      'The taste of mawa and malai, in a creamy high-protein peanut butter. Spread it on toast, blend it into a shake, or eat it off the spoon.',
    highlights: [
      '23g protein per 100g*',
      'No palm oil',
      'No preservatives',
      '100% vegetarian',
    ],
    nutrition: null,
    sizes: {
      '1kg': { price: 529, mrp: 719, grams: 1000 },
      '500g': { price: 359, mrp: null, grams: 500 },
    },
  },
  {
    id: 'choco',
    slug: 'dark-chocolate-crispy',
    name: 'Dark Chocolate Crispy',
    tagline: 'Crunchy chocolate. Serious protein.',
    image: '/images/choco-jar.jpg',
    gallery: [
      '/images/choco-jar.jpg',
      '/images/2C-BOpcPfQd.jpg',
      '/images/3C-Dqu2xo_g.jpg',
      '/images/4C-8dhwVhv8.jpg',
      '/images/5C-vaRiwhge.jpg',
    ],
    description:
      'Slow-roasted peanuts blended with rich dark cocoa and crispy crunch bits. Zero palm oil, zero artificial aftertaste, and serious protein in every spoon.',
    highlights: [
      '23g protein per 100g*',
      'No palm oil',
      'No preservatives',
      '100% vegetarian',
    ],
    nutrition: null,
    sizes: {
      '1kg': { price: 519, mrp: 699, grams: 1000 },
      '500g': { price: 349, mrp: null, grams: 500 },
    },
  },
]

export const getProductBySlug = (slug) => products.find((p) => p.slug === slug)
