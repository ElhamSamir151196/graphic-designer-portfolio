import { defineQuery } from 'groq'

/** Everything the one-page site needs, in a single request. */
export const PAGE_QUERY = defineQuery(`{
  "settings": *[_type == "siteSettings" && _id == "siteSettings"][0]{
    brandName, logoMark, logo, ownerName, tagline, footerText,
    whatsapp, whatsappDisplay, email, seoTitle, seoDescription
  },
  "home": *[_type == "homePage" && _id == "homePage"][0],
  "categories": *[_type == "category"] | order(order asc, title.ar asc){
    _id, title, "slug": slug.current
  },
  "projects": *[_type == "project"] | order(order asc, _createdAt desc){
    _id, title, "slug": slug.current, summary,
    "categoryId": category._ref,
    "categoryTitle": category->title,
    coverImage, pages
  },
  "services": *[_type == "service"] | order(order asc){
    _id, tag, title, description, features, order
  },
  "workflowSteps": *[_type == "workflowStep"] | order(order asc){
    _id, order, stageLabel, title, description
  }
}`)
