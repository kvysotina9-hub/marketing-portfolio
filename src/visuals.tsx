import desktop from '../assets/site-v3/desktop.webp?url'
import mobile from '../assets/site-v3/mobile.webp?url'
import git from '../assets/tools/git.svg?url'
import github from '../assets/tools/github.svg?url'

const toolAssets = import.meta.glob<string>('../assets/tools/*.{svg,png}', { eager: true, query: '?url', import: 'default' })

export function ToolMark({ name }: { name: string }) {
  const base = `../assets/tools/${name.toLowerCase()}`
  const src = toolAssets[`${base}.svg`] ?? toolAssets[`${base}.png`]
  return src && <img className="tool-mark" data-tool={name.toLowerCase()} src={src} width="40" height="40" loading="lazy" alt="" />
}

export function WebsitePreview() {
  return <div className="website-preview">
    <div className="device-laptop"><img src={desktop} width="960" height="600" loading="lazy" alt="Первый экран версии 3 на компьютере" /></div>
    <div className="device-phone"><img src={mobile} width="390" height="844" loading="lazy" alt="Первый экран версии 3 на смартфоне" /></div>
  </div>
}

export function DevelopmentMarks() {
  return <span className="development-marks" aria-hidden="true">
    <img src={git} width="23" height="23" alt="" />
    <img src={github} width="23" height="23" alt="" />
  </span>
}

const scenes = [
  <>
    <path d="M27 119a126 126 0 0 1 263 12v13H27Z" fill="#dfa17d" opacity=".52" />
    <path d="M59 91h207c-13 32-41 47-105 47S73 125 59 91Z" fill="#faf7f2" stroke="#42265b" strokeWidth="2"/>
    <path d="M59 91c0-12 47-21 104-21s103 9 103 21-46 22-103 22S59 103 59 91Z" fill="#dfa17d" stroke="#42265b" strokeWidth="2"/>
    {[[104,77],[145,63],[184,69],[219,78],[137,92],[178,88]].map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}>
      <path d="M-20 4c-10-15 13-27 26-16 5 4 10 11 14 15-2 12-33 16-40 1Z" fill="#faf7f2" stroke="#42265b" strokeWidth="1.5"/>
      <path d="M-18 1C-7 8 7 6 15 0" fill="none" stroke="#c97b53" strokeWidth="2"/>
    </g>)}
    <path d="M199 46c11-18 23-23 43-20-12 10-24 17-43 20Zm-5-2c-1-16-7-24-19-33-2 14 5 25 19 33Z" fill="#39784b"/>
  </>,
  <>
    <path d="M35 139c10-76 71-106 133-106 58 0 112 47 122 106Z" fill="#e9dff2"/>
    <path d="M181 104c-9-34 4-63 31-65 27-3 50 14 53 45l-13 26-52 4Z" fill="#dfa17d" stroke="#42265b" strokeWidth="2"/>
    <path d="M206 44c-22-19-45-10-42 10l15 34c7 9 14 5 17-4Zm35 1c21-13 37 1 35 15l-9 30c-9 6-15-1-18-13Z" fill="#c97b53" stroke="#42265b" strokeWidth="2"/>
    <path d="M211 78c5-6 10-6 15 0m18-1c4-5 8-5 12 0" fill="none" stroke="#42265b" strokeWidth="2.2" strokeLinecap="round"/>
    <path d="M218 97c6-12 28-13 34 0 4 12-6 19-17 19-11 0-21-7-17-19Z" fill="#faf7f2"/>
    <path d="M231 98h8l-4 5Z" fill="#42265b"/>
    <path d="M58 127c-13-18-10-42 5-57l3-24 21 17 24-1 19-16 1 27c14 13 17 36 4 52Z" fill="#967bb5" stroke="#42265b" strokeWidth="2"/>
    <path d="M67 91c6-6 10-6 16 0m22-1c5-6 10-6 15 0m-29 7h7l-4 6m-22-2-19 2m66-4 19 2" fill="none" stroke="#42265b" strokeWidth="2" strokeLinecap="round"/>
    <path d="M102 117h105l-9 20h-87Z" fill="#faf7f2" stroke="#42265b" strokeWidth="2"/>
    <ellipse cx="154" cy="117" rx="52" ry="10" fill="#e9dff2" stroke="#42265b" strokeWidth="2"/>
    <path d="M128 116c7-3 14-3 21 0s13 3 20 0" fill="none" stroke="#967bb5" strokeWidth="2"/>
  </>,
  <>
    <path d="M26 135c20-57 92-102 155-100 53 2 92 40 112 100Z" fill="#e9dff2"/>
    <g transform="rotate(9 231 75)"><rect x="199" y="17" width="71" height="95" rx="4" fill="#faf7f2" stroke="#42265b" strokeWidth="2"/><path d="M205 26h59v16h-59Z" fill="#967bb5"/><path d="M205 75l17-13 14 7 27-17v47h-58Z" fill="#dfa17d"/><path d="M207 49h35m-35 6h29" stroke="#42265b" strokeWidth="2"/></g>
    <path d="m60 109 24-63h84l13 63Z" fill="#c97b53" stroke="#42265b" strokeWidth="2"/>
    <path d="m84 46 6 63h91l-13-63Z" fill="#faf7f2" stroke="#42265b" strokeWidth="2"/>
    <path d="M90 65h80M100 76h48m-46 11h42m-40 10h48M102 41v10m17-10v10m17-10v10m17-10v10" fill="none" stroke="#967bb5" strokeWidth="2" strokeLinecap="round"/>
    <rect x="32" y="111" width="78" height="21" rx="3" transform="rotate(-8 32 111)" fill="#dfa17d" stroke="#42265b" strokeWidth="2"/>
    <rect x="115" y="115" width="57" height="18" rx="3" transform="rotate(8 115 115)" fill="#967bb5" stroke="#42265b" strokeWidth="2"/>
    <path d="M196 103h37v25c0 12-37 12-37 0Zm37 5h6c13 0 10 14-6 14" fill="#faf7f2" stroke="#42265b" strokeWidth="2"/>
    <path d="M208 116h14m-10 5h6" stroke="#c97b53" strokeWidth="2" strokeLinecap="round"/>
  </>,
]

export function IndustryArt({ index }: { index: number }) {
  return <svg className="industry-art" viewBox="0 0 320 145" aria-hidden="true">{scenes[index]}</svg>
}
