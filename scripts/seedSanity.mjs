/**
 * Seed script — imports all menu data into Sanity
 * Run from project root: node scripts/seedSanity.mjs
 */

import { createClient } from '@sanity/client'

const client = createClient({
  projectId: 'n6oizt2i',
  dataset: 'production',
  useCdn: false,
  apiVersion: '2024-01-01',
  // Personal token with write access — generate at sanity.io/manage → API → Tokens
  token: process.env.SANITY_TOKEN,
})

// ── Menu Items ──────────────────────────────────────────────────────────────

const menuItems = [
  // Kebab Sandwiches
  {
    _type: 'menuItem',
    name: 'Kafta — Ground Beef',
    category: 'kebab-sandwich',
    price: 10.99,
    addOnPrice: 5.49,
    description: 'Traditional Lebanese "kafta" made with ground beef, onion, and parsley.',
    isVegetarian: false,
  },
  {
    _type: 'menuItem',
    name: 'Taouk – Chicken',
    category: 'kebab-sandwich',
    price: 10.99,
    addOnPrice: 5.49,
    description: 'Bite-sized chicken breast pieces marinated overnight in a low fat lemon and yogurt marinade.',
    isVegetarian: false,
  },
  {
    _type: 'menuItem',
    name: 'Vegetarian Kebab',
    category: 'kebab-sandwich',
    price: 10.99,
    addOnPrice: 5.49,
    description: 'Beautiful blend of seasonal vegetables, seasoned to bring out their individual rich flavours.',
    isVegetarian: true,
  },

  // Kebab Plates
  {
    _type: 'menuItem',
    name: 'Kafta — Ground Beef',
    category: 'kebab-plate',
    price: 14.49,
    description: 'Traditional Lebanese "kafta" made with ground beef, onion, and parsley.',
    includes: 'Choice of sides: Chickpea salad, lentils, fattoush, tabbouleh, roasted potatoes, and hummus.',
    isVegetarian: false,
  },
  {
    _type: 'menuItem',
    name: 'Taouk — Chicken',
    category: 'kebab-plate',
    price: 14.49,
    description: 'Bite-sized chicken breast pieces marinated overnight in a low fat lemon and yogurt marinade.',
    includes: 'Choice of sides: Chickpea salad, lentils, fattoush, tabbouleh, roasted potatoes, and hummus.',
    isVegetarian: false,
  },
  {
    _type: 'menuItem',
    name: 'Vegetarian',
    category: 'kebab-plate',
    price: 14.49,
    description: 'Beautiful blend of seasonal vegetables, seasoned to bring out their individual rich flavours.',
    includes: 'Choice of sides: Chickpea salad, lentils, fattoush, tabbouleh, roasted potatoes, and hummus.',
    isVegetarian: true,
  },

  // Shawarma Sandwiches
  {
    _type: 'menuItem',
    name: 'Chicken Shawarma',
    category: 'shawarma-sandwich',
    price: 10.99,
    addOnPrice: 5.49,
    description: 'Our classic street-side recipe is loaded with flavour and made with hormone and antibiotic free chicken, slowly cooked on a rotisserie.',
    isVegetarian: false,
  },
  {
    _type: 'menuItem',
    name: 'Beef Shawarma',
    category: 'shawarma-sandwich',
    price: 10.99,
    addOnPrice: 5.49,
    description: 'Our famous prime-rib stack is spiced and marinated for at least 24 hours before being slowly cooked on a rotisserie.',
    isVegetarian: false,
  },

  // Shawarma Plates
  {
    _type: 'menuItem',
    name: 'Chicken Shawarma Plate',
    category: 'shawarma-plate',
    price: 14.49,
    description: 'Our classic street-side recipe is loaded with flavour and made with hormone and antibiotic free chicken, slowly cooked on a rotisserie.',
    isVegetarian: false,
  },
  {
    _type: 'menuItem',
    name: 'Beef Shawarma Plate',
    category: 'shawarma-plate',
    price: 14.49,
    description: 'Our famous prime-rib stack is spiced and marinated for at least 24 hours before being slowly cooked on a rotisserie.',
    isVegetarian: false,
  },

  // Falafel
  {
    _type: 'menuItem',
    name: 'Falafel Sandwich',
    category: 'falafel',
    price: 9.49,
    description: 'Our signature chickpea and herb fritter available in traditional and spicy.',
    isVegetarian: true,
    variants: ['Traditional', 'Spicy'],
  },
  {
    _type: 'menuItem',
    name: 'Falafel Plate',
    category: 'falafel',
    price: 14.49,
    description: 'Our signature chickpea and herb fritter.',
    isVegetarian: true,
    variants: ['Traditional', 'Spicy'],
  },

  // Salads
  {
    _type: 'menuItem',
    name: 'Village Salad',
    category: 'salad',
    price: 10.99,
    description: 'A summer classic with cucumber, tomatoes, peppers, onion, feta and oregano EVO dressing.',
    isVegetarian: true,
  },
  {
    _type: 'menuItem',
    name: 'Chickpea Salad',
    category: 'salad',
    price: 10.99,
    description: 'This protein packed chickpea and coriander salad is dressed in a spiced dressing.',
    isVegetarian: true,
  },
  {
    _type: 'menuItem',
    name: 'Mediterranean',
    category: 'salad',
    price: 10.99,
    description: "Just like the Village Salad, but served on a bed of lettuce with Kalamata olives.",
    isVegetarian: true,
  },
  {
    _type: 'menuItem',
    name: 'Tabbouleh',
    category: 'salad',
    price: 10.99,
    description: "A finely chopped parsley, tomato and bulgur salad with a fresh lemon pop — it's a must try!",
    isVegetarian: true,
  },
  {
    _type: 'menuItem',
    name: 'Lentil Salad',
    category: 'salad',
    price: 10.99,
    description: 'A spice rich lentil, rice, and fried onion salad that is both flavourful and sophisticated.',
    isVegetarian: true,
  },
  {
    _type: 'menuItem',
    name: 'Fattoush',
    category: 'salad',
    price: 10.99,
    description: 'A Levantine bread salad made with fried pieces of pita bread, romaine lettuce, tomato, cucumber, peppers, parsley, and red onion.',
    isVegetarian: true,
  },
]

// ── Family Packs ─────────────────────────────────────────────────────────────

const familyPacks = [
  {
    _type: 'familyPack',
    name: 'Ready-to-Grill Kebabs',
    price: 49,
    serves: '4–6 people',
    quantity: '12 kebabs',
    proteinChoices: ['Chicken Kebab', 'Beef Kafta Kebab', 'Veggie Kebab', 'Mixed (4 of each)'],
    comesWith: ['House Hummus', 'Kebaberie Sauce', 'Fresh Made Garlic Sauce', 'Pita Bread'],
  },
]

// ── Site Settings ─────────────────────────────────────────────────────────────

const siteSettings = {
  _type: 'siteSettings',
  _id: 'siteSettings',
  weekdayHours: 'Mon–Sat  10AM – 6PM',
  sundayHours: 'Sun  11AM – 5PM',
  address: 'Yorkville Village Food Court, 55 Avenue Road, Toronto, Ontario M5R 3L2',
  phone: '647-786-7739',
  cateringContact: 'Mustafa',
  cateringEmail: 'gmkibria76@gmail.com',
  facebookUrl: 'https://facebook.com',
  ritualUrl: 'https://ritual.co',
}

// ── Seed ─────────────────────────────────────────────────────────────────────

async function seed() {
  if (!client.config().token) {
    console.error('\n❌  No SANITY_TOKEN found.')
    console.error('   Generate one at: sanity.io/manage → API → Tokens → Add API token')
    console.error('   Then run: SANITY_TOKEN=your_token node scripts/seedSanity.mjs\n')
    process.exit(1)
  }

  console.log('🌱 Seeding Sanity dataset...\n')

  // Create a transaction for all menu items
  const tx = client.transaction()
  menuItems.forEach((item) => tx.create(item))
  familyPacks.forEach((pack) => tx.create(pack))

  await tx.commit()
  console.log(`✅  Created ${menuItems.length} menu items and ${familyPacks.length} family pack(s)`)

  // Site settings uses createOrReplace (singleton with fixed _id)
  await client.createOrReplace(siteSettings)
  console.log('✅  Created site settings')

  console.log('\n🎉 Done! Open https://kebaberie.sanity.studio to see your content.\n')
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err.message)
  process.exit(1)
})
