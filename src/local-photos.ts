import type { Photo } from './content'

const entries: [string, number, number, string, string?][] = [
  ['yogurt/main-v3.webp', 1138, 1382, 'Упаковки заквасок и баночка «Свой йогурт»'],
  ['radio/main-v3.webp', 1448, 1086, 'Дипломы и награда радиостанции «Мария FM» на «РадиоИмидж 2017»'],
  ['yogurt/1.webp', 501, 465, 'Материал проекта «Свой йогурт»'],
  ['yogurt/2.webp', 1082, 667, 'Иллюстрация к проекту «Свой йогурт»'],
  ['bar/main-v2.webp', 1600, 1068, 'Участники квиза «Квиз Смузи» в BarBQ Night'],
  ['bar/2.webp', 1420, 1420, 'Логотип BarBQ Night'],
  ['bar/3.webp', 1010, 757, 'Интерьер BarBQ Night'],
  ['radio/1.webp', 991, 656, 'Архив RNTI Media Group, фото 1'],
  ['radio/2.webp', 968, 1288, 'Архив RNTI Media Group, фото 2'],
  ['radio/4.webp', 776, 1048, 'Архив RNTI Media Group, фото 4'],
  ['radio/5.webp', 1279, 847, 'Архив RNTI Media Group, фото 5'],
  ['visual/1.webp', 1120, 1405, 'Визуал для фена Cronier'],
  ['visual/2.webp', 1086, 1448, 'Визуал для проектора'],
  ['visual/3.webp', 1086, 1448, 'Визуал для бодибрашера'],
  ['visual/4.webp', 960, 1280, 'Визуал OULEMEI'],
  ['visual/5.webp', 960, 1280, 'Визуал для оранжевого фена Cronier'],
  ['visual/6.webp', 960, 1280, 'Визуал для гольфов'],
  ['recommendations/1.webp', 960, 1280, 'Благодарственное письмо проекта «Школа радио»'],
  ['recommendations/2.webp', 960, 1280, 'Благодарственное письмо от руководителя медиагруппы'],
  ['bot/1.webp', 596, 537, 'Начало диалога с AI-помощником', 'local-reviewed/bot-1.webp'],
  ['bot/2.webp', 710, 956, 'Ответы AI-помощника на вопросы о рекламе', 'local-reviewed/bot-2.webp'],
  ['office/1.webp', 767, 397, 'Плагины персонального AI-офиса'],
  ['office/2.webp', 958, 606, 'Навыки персонального AI-офиса'],
]

const publicImages = import.meta.glob<string>('../assets/public-portfolio/*/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
})

export const publicPhotos: Partial<Record<string, Photo>> = Object.fromEntries(
  entries.flatMap(([path, width, height, alt]) => {
    const src = publicImages[`../assets/public-portfolio/${path}`]
    return src ? [[path, { src, width, height, alt }]] : []
  }),
)

declare const __LOCAL_PHOTOS__: string[]

export const localPhotos: Partial<Record<string, Photo>> = import.meta.env.DEV
  ? Object.fromEntries(entries.flatMap(([path, width, height, alt, reviewedPath = path]) => {
    const src = `/assets/${reviewedPath}`
    return __LOCAL_PHOTOS__.includes(src) ? [[path, { src, width, height, alt }]] : []
  }))
  : {}
