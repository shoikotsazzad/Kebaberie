// GROQ queries for Sanity CMS

export const menuItemsQuery = `
  *[_type == "menuItem"] | order(category asc, name asc) {
    _id,
    name,
    category,
    price,
    addOnPrice,
    description,
    isVegetarian,
    includes,
    variants,
    "imageUrl": image.asset->url
  }
`

export const familyPacksQuery = `
  *[_type == "familyPack"] | order(_createdAt asc) {
    _id,
    name,
    price,
    serves,
    quantity,
    proteinChoices,
    comesWith,
    "imageUrl": image.asset->url
  }
`

export const siteSettingsQuery = `
  *[_type == "siteSettings"][0] {
    weekdayHours,
    sundayHours,
    address,
    phone,
    cateringContact,
    cateringEmail,
    facebookUrl,
    ritualUrl
  }
`
