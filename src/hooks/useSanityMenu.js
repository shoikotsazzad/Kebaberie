import { useState, useEffect } from 'react'
import client from '../lib/sanityClient'
import { menuItemsQuery, familyPacksQuery, siteSettingsQuery } from '../lib/queries'
import {
  kebabSandwiches,
  kebabPlates,
  shawarmaSandwiches,
  shawarmaPlates,
  falafelItems,
  salads,
  familyPacks as staticFamilyPacks,
  siteSettings as staticSiteSettings,
} from '../data/menuData'

const SANITY_CONFIGURED = import.meta.env.VITE_SANITY_PROJECT_ID &&
  import.meta.env.VITE_SANITY_PROJECT_ID !== 'placeholder'

// Groups flat menuItems array from Sanity into sections by category
function groupMenuItems(items) {
  const categoryOrder = [
    'kebab-sandwich',
    'kebab-plate',
    'shawarma-sandwich',
    'shawarma-plate',
    'falafel',
    'salad',
  ]
  const categoryTitles = {
    'kebab-sandwich': 'Kebab Sandwiches',
    'kebab-plate': 'Kebab Plates',
    'shawarma-sandwich': 'Shawarma Sandwiches',
    'shawarma-plate': 'Shawarma Plates',
    falafel: 'Falafel',
    salad: 'Salads',
  }
  const groups = {}
  items.forEach((item) => {
    const cat = item.category
    if (!groups[cat]) groups[cat] = []
    groups[cat].push(item)
  })
  return categoryOrder
    .filter((cat) => groups[cat])
    .map((cat) => ({ title: categoryTitles[cat], items: groups[cat] }))
}

// Static fallback data — used when Sanity is not configured
const staticMenuSections = [
  { title: 'Kebab Sandwiches', items: kebabSandwiches },
  { title: 'Kebab Plates', items: kebabPlates },
  { title: 'Shawarma Sandwiches', items: shawarmaSandwiches },
  { title: 'Shawarma Plates', items: shawarmaPlates },
  { title: 'Falafel', items: falafelItems },
  { title: 'Salads', items: salads },
]

export function useSanityMenu() {
  const [menuSections, setMenuSections] = useState(staticMenuSections)
  const [familyPacksData, setFamilyPacksData] = useState(staticFamilyPacks)
  const [settings, setSettings] = useState(staticSiteSettings)
  const [loading, setLoading] = useState(SANITY_CONFIGURED)

  useEffect(() => {
    if (!SANITY_CONFIGURED) return

    Promise.all([
      client.fetch(menuItemsQuery),
      client.fetch(familyPacksQuery),
      client.fetch(siteSettingsQuery),
    ])
      .then(([menuItems, packs, siteData]) => {
        if (menuItems?.length) setMenuSections(groupMenuItems(menuItems))
        if (packs?.length) setFamilyPacksData(packs)
        if (siteData) setSettings(siteData)
      })
      .catch((err) => {
        console.warn('Sanity fetch failed, using static data:', err.message)
      })
      .finally(() => setLoading(false))
  }, [])

  return { menuSections, familyPacksData, settings, loading }
}
