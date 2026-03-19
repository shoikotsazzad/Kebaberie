export const kebabSandwiches = [
  {
    id: 'kafta-sandwich',
    name: 'Kafta — Ground Beef',
    description: 'Traditional Lebanese "kafta" made with ground beef, onion, and parsley.',
    price: 10.99,
    addOnPrice: 5.49,
    isVegetarian: false,
    category: 'kebab-sandwich',
  },
  {
    id: 'taouk-sandwich',
    name: 'Taouk – Chicken',
    description: 'Bite-sized chicken breast pieces marinated overnight in a low fat lemon and yogurt marinade.',
    price: 10.99,
    addOnPrice: 5.49,
    isVegetarian: false,
    category: 'kebab-sandwich',
  },
  {
    id: 'veggie-sandwich',
    name: 'Vegetarian Kebab',
    description: 'Beautiful blend of seasonal vegetables, seasoned to bring out their individual rich flavours.',
    price: 10.99,
    addOnPrice: 5.49,
    isVegetarian: true,
    category: 'kebab-sandwich',
  },
]

export const kebabPlates = [
  {
    id: 'kafta-plate',
    name: 'Kafta — Ground Beef',
    description: 'Traditional Lebanese "kafta" made with ground beef, onion, and parsley.',
    price: 14.49,
    isVegetarian: false,
    category: 'kebab-plate',
    includes: 'Choice of sides: Chickpea salad, lentils, fattoush, tabbouleh, roasted potatoes, and hummus.',
  },
  {
    id: 'taouk-plate',
    name: 'Taouk — Chicken',
    description: 'Bite-sized chicken breast pieces marinated overnight in a low fat lemon and yogurt marinade.',
    price: 14.49,
    isVegetarian: false,
    category: 'kebab-plate',
    includes: 'Choice of sides: Chickpea salad, lentils, fattoush, tabbouleh, roasted potatoes, and hummus.',
  },
  {
    id: 'veggie-plate',
    name: 'Vegetarian',
    description: 'Beautiful blend of seasonal vegetables, seasoned to bring out their individual rich flavours.',
    price: 14.49,
    isVegetarian: true,
    category: 'kebab-plate',
    includes: 'Choice of sides: Chickpea salad, lentils, fattoush, tabbouleh, roasted potatoes, and hummus.',
  },
]

export const shawarmaSandwiches = [
  {
    id: 'chicken-shawarma-sandwich',
    name: 'Chicken',
    description: 'Our classic street-side recipe is loaded with flavour and made with hormone and antibiotic free chicken, slowly cooked on a rotisserie.',
    price: 10.99,
    addOnPrice: 5.49,
    isVegetarian: false,
    category: 'shawarma-sandwich',
  },
  {
    id: 'beef-shawarma-sandwich',
    name: 'Beef',
    description: 'Our famous prime-rib stack is spiced and marinated for at least 24 hours before being slowly cooked on a rotisserie.',
    price: 10.99,
    addOnPrice: 5.49,
    isVegetarian: false,
    category: 'shawarma-sandwich',
  },
]

export const shawarmaPlates = [
  {
    id: 'chicken-shawarma-plate',
    name: 'Chicken',
    description: 'Our classic street-side recipe is loaded with flavour and made with hormone and antibiotic free chicken, slowly cooked on a rotisserie.',
    price: 14.49,
    isVegetarian: false,
    category: 'shawarma-plate',
  },
  {
    id: 'beef-shawarma-plate',
    name: 'Beef',
    description: 'Our famous prime-rib stack is spiced and marinated for at least 24 hours before being slowly cooked on a rotisserie.',
    price: 14.49,
    isVegetarian: false,
    category: 'shawarma-plate',
  },
]

export const falafelItems = [
  {
    id: 'falafel-sandwich',
    name: 'Falafel Sandwich',
    description: 'Our signature chickpea and herb fritter available in traditional and spicy.',
    price: 9.49,
    isVegetarian: true,
    category: 'falafel',
    variants: ['Traditional', 'Spicy'],
  },
  {
    id: 'falafel-plate',
    name: 'Falafel Plate',
    description: 'Our signature chickpea and herb fritter.',
    price: 14.49,
    isVegetarian: true,
    category: 'falafel',
    variants: ['Traditional', 'Spicy'],
  },
]

export const salads = [
  {
    id: 'village-salad',
    name: 'Village Salad',
    description: 'A summer classic with cucumber, tomatoes, peppers, onion, feta and oregano EVO dressing.',
    price: 10.99,
    isVegetarian: true,
    addKebab: 5.99,
    addShawarma: 5.99,
  },
  {
    id: 'chickpea-salad',
    name: 'Chickpea Salad',
    description: 'This protein packed chickpea and coriander salad is dressed in a spiced dressing.',
    price: 10.99,
    isVegetarian: true,
    addKebab: 5.99,
    addShawarma: 5.99,
  },
  {
    id: 'mediterranean-salad',
    name: 'Mediterranean',
    description: "Just like the Village Salad, but served on a bed of lettuce with Kalamata olives.",
    price: 10.99,
    isVegetarian: true,
    addKebab: 5.99,
    addShawarma: 5.99,
  },
  {
    id: 'tabbouleh',
    name: 'Tabbouleh',
    description: "A finely chopped parsley, tomato and bulgur salad with a fresh lemon pop — it's a must try!",
    price: 10.99,
    isVegetarian: true,
    addKebab: 3.99,
    addShawarma: 3.99,
  },
  {
    id: 'lentil-salad',
    name: 'Lentil Salad',
    description: 'A spice rich lentil, rice, and fried onion salad that is both flavourful and sophisticated.',
    price: 10.99,
    isVegetarian: true,
    addKebab: 5.99,
    addShawarma: 5.99,
  },
  {
    id: 'fattoush',
    name: 'Fattoush',
    description: 'A Levantine bread salad made with fried pieces of pita bread, romaine lettuce, tomato, cucumber, peppers, parsley, and red onion.',
    price: 10.99,
    isVegetarian: true,
    addKebab: 5.99,
    addShawarma: 5.99,
  },
]

export const familyPacks = [
  {
    id: 'ready-to-grill',
    name: 'Ready-to-Grill Kebabs',
    price: 49,
    serves: '4–6 people',
    quantity: '12 kebabs',
    choices: [
      { label: 'Protein', options: ['Chicken Kebab', 'Beef Kafta Kebab', 'Veggie Kebab', 'Mixed (4 of each)'] },
      { label: 'Sauces', options: ['House Hummus', 'Kebaberie Sauce', 'Fresh Garlic Sauce', 'Pita Bread'] },
    ],
  },
]

export const siteSettings = {
  address: '55 Avenue Road, Yorkville Village Food Court, Toronto, Ontario M5R 3L2',
  phone: '647-786-7739',
  cateringEmail: 'gmkibria76@gmail.com',
  cateringContact: 'Mustafa',
  hours: {
    weekdays: 'Mon–Sat  10AM – 6PM',
    sunday: 'Sun  11AM – 5PM',
  },
  ritualUrl: 'https://ritual.co',
  facebookUrl: 'https://facebook.com',
}
