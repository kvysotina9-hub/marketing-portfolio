import site from './site-content.json'
import marketing from '../CASES.json'
import ai from '../AI_PROJECTS.json'
import logo from '../assets/brand/fox-logo-v2.svg?url'
import hero from '../assets/brand/hero.webp?url'
import about from '../assets/brand/about.webp?url'
import poster from '../assets/video/poster-v3.webp?url'
import video from '../assets/video/ai-assistants.mp4?url'
import { localPhotos, publicPhotos } from './local-photos'

export interface Photo {
  src: string
  alt: string
  width: number
  height: number
}

interface ProjectSource {
  id: string
  title: string
  subtitle?: string
  role?: string
  summary: string
  details: string[]
  images: string[]
  link?: string
  linkEnabled?: boolean
  video?: boolean
  coverCount?: number
  preview?: string
  galleryGroups?: { title: string; images: string[] }[]
}

const approvedPhotos: Partial<Record<string, Photo>> = {
  'video/poster-v3.webp': { src: poster, alt: 'Кадр ролика «Я и мои 10 ИИ-помощников»', width: 720, height: 1280 },
}
function getPhotos(paths: string[]) {
  return paths.flatMap((path) => {
    const photo = approvedPhotos[path] ?? localPhotos[path] ?? publicPhotos[path]
    return photo ? [photo] : []
  })
}
function prepareProject({ images, galleryGroups, video: hasVideo, link, linkEnabled, ...project }: ProjectSource) {
  const seen = new Set<string>()
  const groups = galleryGroups?.flatMap(({ title, images }) => {
    const photos = getPhotos(images).filter(({ src }) => {
      if (seen.has(src)) return false
      seen.add(src)
      return true
    })
    return photos.length ? [{ title, photos }] : []
  }) ?? []
  return { ...project, photos: getPhotos(images), groups, video: hasVideo ? video : undefined, link: linkEnabled ? link : undefined }
}
export type Project = ReturnType<typeof prepareProject>
export const cases = marketing.map(prepareProject)
export const aiProjects = ai.map(prepareProject)
interface Letter {
  path: string
  authors: string[]
}
const localLetters = import.meta.env.DEV
  ? Object.values(import.meta.glob<Letter[]>('./letters.local.json', { eager: true, import: 'default' })).flat()
  : []
const publicLetters: Letter[] = [
  {
    path: 'recommendations/1.webp',
    authors: [
      'Анненков М. В. — генеральный директор радиостанции «Мария FM»',
      'Карамазова Ю. В. — куратор проекта «Школа радио»',
    ],
  },
  {
    path: 'recommendations/2.webp',
    authors: [
      'Анненков Михаил Владимирович — генеральный директор радиостанций «Мария FM» и «Русское Радио» в г. Кирове',
    ],
  },
]
const letters = localLetters.length ? localLetters : publicLetters
export const recommendations = letters.flatMap(({ path, authors }) =>
  getPhotos([path]).map((photo) => ({ photo, authors })),
)
export const certificates: Partial<Record<string, Photo[]>> = {}
export const brand = {
  name: site.hero.name,
  logo,
  portraits: [
    { src: hero, alt: 'Ксения Фрыженкова в очках', width: 1085, height: 1449 },
    { src: about, alt: 'Деловой портрет Ксении Фрыженковой', width: 1086, height: 1448 },
  ],
}
export { site }
