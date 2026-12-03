import { existsSync, readdirSync } from 'node:fs'

export function listLocalPhotos() {
  const folders = ['bar', 'yogurt', 'radio', 'visual', 'recommendations', 'local-reviewed', 'office']
  return folders.flatMap((folder) => {
    const dir = new URL(`./assets/${folder}/`, import.meta.url)
    if (!existsSync(dir)) return []
    return readdirSync(dir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith('.webp'))
      .map((entry) => `/assets/${folder}/${entry.name}`)
  })
}
