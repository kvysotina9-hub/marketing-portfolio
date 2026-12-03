import site from './site-content.json'

export const contacts = {
  ...site.contact,
  status: site.hero.status,
  location: site.hero.location,
  heroCta: site.hero.cta,
  resume: undefined as string | undefined,
}
export const contactLinks = {
  phone: `tel:${contacts.phoneLabel.replace(/[^+\d]/g, '')}`,
  email: `mailto:${contacts.email}`,
  telegram: `https://t.me/${contacts.telegram}`,
  vk: contacts.vk,
}
