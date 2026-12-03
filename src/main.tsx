import { StrictMode, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { aiProjects, brand, cases, certificates, recommendations, site } from './content'
import type { Photo, Project } from './content'
import { contacts, contactLinks } from './contacts'
import { legal } from './legal'
import { DevelopmentMarks, IndustryArt, ToolMark, WebsitePreview } from './visuals'
import './styles.css'

const navigation = [
  ['about', 'Обо мне'], ['services', 'Услуги'], ['cases', 'Кейсы'],
  ['ai-projects', 'AI-проекты'], ['contacts', 'Контакты'],
]

function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  function handleKey(event: KeyboardEvent) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current?.focus()
    }
  }

  return (
    <header className="header" onKeyDown={handleKey}>
      <div className="wrap header-inner">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <img src={brand.logo} width="36" height="42" alt="" />
          <span>{brand.name}</span>
        </a>
        <button className="menu-toggle" ref={toggle} type="button" aria-expanded={open}
          aria-controls="navigation" onClick={() => setOpen(!open)}>
          {open ? 'Закрыть' : 'Меню'}
        </button>
        <nav id="navigation" className="navigation" data-open={open} aria-label="Основная навигация">
          {navigation.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => {
              if (open) document.getElementById(id)?.focus()
              setOpen(false)
            }}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}

interface Selection {
  photos: readonly Photo[]
  index: number
  trigger: HTMLElement
}

type ShowGallery = (selection: Selection) => void

function Lightbox({ selection, close }: { selection: Selection; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(selection.index)
  const { photos, trigger } = selection
  const photo = photos[index]
  const multiple = photos.length > 1

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => {
      element?.close()
      trigger.focus({ preventScroll: true })
    }
  }, [trigger])

  function move(step: number) {
    setIndex((current) => (current + step + photos.length) % photos.length)
  }

  return (
    <dialog ref={dialog} className="lightbox" aria-label="Просмотр изображений"
      onCancel={(event) => { event.preventDefault(); close() }}
      onClick={(event) => { if (event.target === event.currentTarget) close() }}
      onKeyDown={(event) => {
        if (!multiple) return
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}>
      <div className="lightbox-content">
        <div className="lightbox-toolbar">
          <button type="button" autoFocus onClick={close}>Закрыть</button>
          {multiple && <>
            <button type="button" onClick={() => move(-1)}>Предыдущее</button>
            <button type="button" onClick={() => move(1)}>Следующее</button>
          </>}
        </div>
        <img {...photo} />
        <p aria-live="polite">{photo.alt}{multiple && ` (${index + 1} из ${photos.length})`}</p>
      </div>
    </dialog>
  )
}

function PhotoButton({ photos, index, show, eager = false, labeled = false }: {
  photos: readonly Photo[]; index: number; show: ShowGallery; eager?: boolean; labeled?: boolean
}) {
  const photo = photos[index]
  return (
    <button className="photo-button" type="button" aria-label={`Увеличить изображение: ${photo.alt}`}
      onClick={(event) => show({ photos, index, trigger: event.currentTarget })}>
      <img {...photo} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />
      {labeled && <span className="enlarge-label">Увеличить <Icon name="zoom" /></span>}
    </button>
  )
}

function Gallery({ photos, show, labeled }: { photos: readonly Photo[]; show: ShowGallery; labeled?: boolean }) {
  if (!photos.length) return null
  return (
    <div className="gallery">
      {photos.map((photo, index) => <PhotoButton key={photo.src} photos={photos} index={index} show={show} labeled={labeled} />)}
    </div>
  )
}



function Section({ id, title, tone = '', children }: {
  id: string; title: string; tone?: string; children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`section ${tone}`} tabIndex={-1}>
      <div className="wrap">
        <h2 id={`${id}-title`}>{title}</h2>
        {children}
      </div>
    </section>
  )
}

function TextBlocks({ blocks, highlightMetrics = false }: { blocks: string[]; highlightMetrics?: boolean }) {
  return blocks.map((block) => {
    const [first, ...rest] = block.split('\n')
    if (!rest.length) {
      const metric = highlightMetrics && /^\d+(?:\+| года)? — /.test(first)
      return <p key={block} className={metric ? 'case-metric' : undefined}>
        {metric ? first.split(/(\d+(?:\+| года)?)(?= — )/).map((part, index) =>
          index % 2 ? <strong key={index}>{part}</strong> : part) : first}
      </p>
    }
    return <div key={block}>
      <p>{first}</p>
      <ul>{rest.map((line) => <li key={line}>{line.replace(/^- /, '')}</li>)}</ul>
    </div>
  })
}

function KeepWords({ text }: { text: string }) {
  return text.split(/(e-commerce)/gi).map((part, index) =>
    /^e-commerce$/i.test(part) ? <span className="keep-word" key={index}>{part}</span> : part)
}

function Disclosure({ label, kind = '', children }: { label: string; kind?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const keepTitle = kind === 'skill-disclosure'
  return <details className={`disclosure ${kind}`} onToggle={(event) => setOpen(event.currentTarget.open)}>
    <summary aria-expanded={open}>
      <span>{open && !keepTitle ? 'Свернуть' : label}</span>
      <span className="disclosure-action">{open && keepTitle && 'Свернуть'}<Icon name={open ? 'minus' : 'plus'} /></span>
    </summary>
    <div className="disclosure-content">{children}</div>
  </details>
}

function VideoPreview({ src, poster, title }: { src: string; poster?: string; title: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  return <div className="video-preview">
    <video ref={video} controls playsInline preload="none" src={src} poster={poster} aria-label={title}
      width="720" height="1280" onPlay={() => setStarted(true)} />
    {!started && <button type="button" className="play-action" onClick={() => {
      const player = video.current
      if (player) void player.play().then(() => player.focus()).catch(() => player.focus())
    }}><Icon name="video" />Смотреть видео</button>}
  </div>
}

function ProjectCard({ project, show, editorial = false }: {
  project: Project; show: ShowGallery; editorial?: boolean
}) {
  const [open, setOpen] = useState(false)
  const detailsId = `project-${project.id}-details`
  const covers = project.photos.slice(0, project.coverCount ?? 1)
  const others = project.photos.slice(covers.length)
  const website = project.preview === 'website'
  const hasMedia = covers.length > 0 || website || project.video
  const grouped = project.groups.length > 0
  const details = <div className={`project-details ${others.length ? 'has-gallery' : ''}`}>
      <div className="rich-text">
        <TextBlocks blocks={project.details} highlightMetrics={editorial} />
        {project.link && <a href={project.link}>Открыть проект</a>}
      </div>
      {others.length > 0 && <div className="gallery">
        {others.map((photo, index) =>
          <PhotoButton key={photo.src} photos={project.photos} index={index + covers.length} show={show} />)}
      </div>}
    </div>
  return <article className={`project ${editorial ? 'project-editorial' : 'project-ai'} ${hasMedia ? 'has-cover' : ''} ${website ? 'project-website' : ''} ${grouped ? 'project-grouped' : ''}`}
    id={`project-${project.id}`}>
    {website && <WebsitePreview />}
    {project.video && <VideoPreview src={project.video} poster={covers[0]?.src} title={project.title} />}
    {!project.video && covers.length > 0 && <div className={`project-cover cover-${project.id} cover-count-${covers.length}`}>
      {covers.map((photo, index) => <PhotoButton key={photo.src} photos={project.photos} index={index} show={show} />)}
    </div>}
    <div className="project-copy">
      {project.role && <p className="project-role">{project.role}</p>}
      <h3>{project.title}</h3>
      {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
      <p>{project.summary}</p>
      {editorial && <button type="button" className="project-toggle" aria-expanded={open}
        aria-controls={detailsId} onClick={() => setOpen(!open)}>
        <span>{open ? 'Свернуть' : 'Подробнее о проекте'}</span>
        <span className="disclosure-action"><Icon name={open ? 'minus' : 'plus'} /></span>
      </button>}
      {website ? <div className="rich-text website-details"><TextBlocks blocks={project.details} /></div>
        : !project.video && !editorial && <Disclosure label="Смотреть проект" kind="project-disclosure">{details}</Disclosure>}
    </div>
    {editorial && <div className="project-editorial-details" id={detailsId} hidden={!open}>{details}</div>}
    {grouped && <GroupedGallery groups={project.groups} show={show} />}
  </article>
}

function GroupedGallery({ groups, show }: { groups: Project['groups']; show: ShowGallery }) {
  const photos = groups.flatMap((group) => group.photos)
  return <div className="infographic-gallery">
    {groups.map(({ title, photos: group }) => <div key={title} className={`infographic-group ${group.length > 1 ? 'is-series' : ''}`}>
      <h4>{title}</h4>
      <div className="infographic-slides">
        {group.map((photo) => <PhotoButton key={photo.src} photos={photos} index={photos.indexOf(photo)} show={show} />)}
      </div>
    </div>)}
  </div>
}

type IconName = 'prompt' | 'people' | 'chart' | 'loop' | 'image' | 'grid' | 'video' | 'code' | 'heart' | 'spark' | 'talk' | 'plus' | 'minus' | 'zoom' | 'academic' | 'book' | 'mic' | 'phone' | 'mail' | 'telegram' | 'up' | 'basket'
const iconPaths: Record<IconName, string> = {
  prompt: 'M4 5h16v14H4z M8 9l3 3-3 3 M13 15h3',
  people: 'M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 19v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2 M16 6a3 3 0 0 1 0 6m2 2c3 0 4 2 4 5',
  chart: 'M4 4v16h16 M8 15l4-4 3 2 5-6',
  loop: 'M20 7h-5m5 0V2m0 5a9 9 0 0 0-15 2 M4 17h5m-5 0v5m0-5a9 9 0 0 0 15-2',
  image: 'M3 4h18v16H3z M3 17l5-5 4 4 3-3 6 5 M15 8h2',
  grid: 'M4 4h7v7H4z M14 4h6v7h-6z M4 14h7v6H4z M14 14h6v6h-6z',
  video: 'M3 4h18v16H3z M10 8v8l6-4z',
  code: 'M9 5l-6 7 6 7m6-14 6 7-6 7',
  heart: 'M12 20S3 15 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 11-9 11z',
  spark: 'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',
  talk: 'M4 4h16v12h-7l-5 4v-4H4z M8 8h8m-8 4h6',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  zoom: 'M14 14l5 5m-7-10v6m-3-3h6 M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
  academic: 'm2 9 10-5 10 5-10 5-10-5Zm4 2v5c3 4 9 4 12 0v-5m4-2v7',
  book: 'M12 6c-3-3-6-3-9-2v14c4-1 7 0 9 2 2-2 5-3 9-2V4c-3-1-6-1-9 2Zm0 0v14',
  mic: 'M9 6a3 3 0 0 1 6 0v6a3 3 0 1 1-6 0V6Zm-3 5v1a6 6 0 0 0 12 0v-1m-6 7v3m-4 0h8',
  phone: 'M4 4h4l2 5-2 2c1 3 2 4 5 5l2-2 5 2v4C11 24 0 13 4 4Z',
  mail: 'M3 5h18v14H3z M3 6l9 7 9-7',
  telegram: 'm3 11 18-7-4 16-5-4-3 2 1-5 8-7-9 6-6-1Z',
  up: 'M12 20V4m-6 6 6-6 6 6',
  basket: 'M4 9h16l-2 10H6Zm3 0 3-5m7 5-3-5m-4 8v4m4-4v4',
}

function Icon({ name }: { name: IconName }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d={iconPaths[name]} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
}

function App() {
  const [selection, setSelection] = useState<Selection | null>(null)
  const { hero, about, skills, services, extra, ai, approach, education } = site
  const aiIcons: IconName[] = ['prompt', 'people', 'chart', 'loop', 'image', 'grid', 'video', 'code']
  const principleIcons: IconName[] = ['heart', 'grid', 'spark', 'talk']
  const skillIcons: IconName[] = ['chart', 'basket', 'talk', 'prompt']
  const serviceIcons: IconName[] = ['grid', 'basket', 'chart', 'spark', 'code']
  const studyIcons: IconName[] = ['academic', 'book', 'mic']

  return <>
    <a className="skip" href="#home">К основному содержанию</a>
    <Header />
    <main>
      <section className="hero" id="home" aria-labelledby="home-title" tabIndex={-1}>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="availability">{contacts.status}</p>
            <p className="hero-name">{brand.name}</p>
            <p className="hero-role">{hero.role}</p>
            <h1 id="home-title">{hero.headline.match(/[^.]+\./g)?.map((line) => <span key={line}>{line.trim()}{' '}</span>)}</h1>
            <p className="hero-experience">{hero.experience}</p>
            <a href="#contacts" className="cta">{contacts.heroCta}</a>
            <p className="hero-location">{contacts.location}</p>
          </div>
          <figure className="hero-photo">
            <PhotoButton photos={[brand.portraits[0]]} index={0} show={setSelection} eager />
          </figure>
        </div>
      </section>

      <Section id="about" title={about.title} tone="about">
        <div className="about-grid">
          <div className="about-photo"><PhotoButton photos={[brand.portraits[1]]} index={0} show={setSelection} /></div>
          <div className="rich-text">
            <TextBlocks blocks={about.paragraphs.slice(0, 2)} />
            <Disclosure label="Подробнее обо мне" kind="about-disclosure">
              <div className="rich-text"><TextBlocks blocks={about.paragraphs.slice(2, 6)} /></div>
            </Disclosure>
            <TextBlocks blocks={about.paragraphs.slice(6)} />
          </div>
        </div>
        <div className="metrics-panel">
          <h3>{about.metricsTitle}</h3>
          <dl className="metrics">{about.metrics.map(([value, description]) =>
            <div key={description}><dt>{value}</dt><dd><KeepWords text={description} /></dd></div>)}</dl>
        </div>
      </Section>

      <Section id="skills" title="Профессиональные компетенции">
        <div className="skill-groups">{skills.map((group, index) =>
          <div className="skill-group" key={group.title}>
            <h3><span className="tile-icon"><Icon name={skillIcons[index]} /></span>{group.title}</h3>
            {group.items.map(([title, description]) => <Disclosure key={title} label={title} kind="skill-disclosure">
              <p><KeepWords text={description} /></p>
            </Disclosure>)}
          </div>)}</div>
      </Section>

      <Section id="services" title="Услуги" tone="tinted">
        <div className="services">
          {services.map(({ title, body }, index) => <article key={title} className={index === services.length - 1 ? 'service-feature' : undefined}>
            <div>
              <h3><span className="tile-icon"><Icon name={serviceIcons[index]} /></span>{title}</h3>
              <div className="rich-text"><TextBlocks blocks={body.split(/\n\n+/)} /></div>
            </div>
            {index === services.length - 1 && <div className="code-illustration" aria-hidden="true"><span><Icon name="code" /></span><i /><i /><i /></div>}
          </article>)}
        </div>
        <a className="cta" href="#contacts">{contacts.heroCta}</a>
      </Section>

      <Section id="cases" title="Избранные проекты">
        <p className="section-intro">{site.projectsIntro}</p>
        <div className="marketing-projects">{cases.map((project) => <ProjectCard key={project.id} project={project} show={setSelection} editorial />)}</div>
        <div className="extra">
          <h3>{extra.title}</h3>
          <ul>{extra.items.map(([title, description], index) => <li key={title}>
            <div><strong>{title}</strong><span>{description}</span></div><IndustryArt index={index} />
          </li>)}</ul>
        </div>
      </Section>

      <Section id="ai" title={ai.title} tone="tinted">
        <div className="ai-intro">
          <div className="rich-text section-intro"><TextBlocks blocks={ai.intro} /></div>
          <div className="fox-workbench" aria-hidden="true">
            <div className="fox-symbols"><Icon name="chart" /><Icon name="image" /></div>
            <img src={brand.logo} width="180" height="178" loading="lazy" alt="" />
            <div className="fox-symbols"><Icon name="loop" /><Icon name="code" /></div>
          </div>
        </div>
        <ul className="ai-skills">{ai.skills.map(([title, description], index) => <li key={title} className={index === ai.skills.length - 1 ? 'ai-feature' : undefined}>
          <span className="tile-icon"><Icon name={aiIcons[index]} /></span><div><strong>{title}</strong><p><KeepWords text={description} /></p></div>
        </li>)}</ul>
        <p className="section-intro ai-closing">{ai.closing}</p>
        <div className="tools"><h3>{ai.toolsTitle}</h3>
          <ul>{ai.tools.map(([name, description]) => <li key={name}>
            <ToolMark name={name} /><div><strong>{name}</strong><span>{description}</span></div>
          </li>)}</ul>
          <p className="development-tools"><DevelopmentMarks />{ai.devTools}</p>
        </div>
      </Section>

      <Section id="ai-projects" title="Портфолио AI-проектов">
        <div className="ai-projects">{aiProjects.map((project) => <ProjectCard key={project.id} project={project} show={setSelection} />)}</div>
      </Section>

      <Section id="approach" title={approach.title} tone="tinted">
        <div className="principles-layout">
          <ul className="principles">{approach.principles.map(([title, description], index) =>
            <li key={title}><span className="tile-icon"><Icon name={principleIcons[index]} /></span><div><strong>{title}</strong><p>{description}</p></div></li>)}</ul>
          <div className="approach-mark" aria-hidden="true"><img src={brand.logo} width="92" height="91" loading="lazy" alt="" /></div>
        </div>
        <h3>{approach.stepsTitle}</h3>
        <ol className="steps">{approach.steps.map(([title, description], index) =>
          <li key={title}><span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><strong>{title}</strong><p>{description}</p></li>)}</ol>
        <blockquote>{approach.quote}</blockquote>
      </Section>

      <Section id="education" title="Образование и профессиональное развитие">
        <div className="education-intro"><h3>{education.intro.title}</h3><p className="section-intro">{education.intro.body}</p></div>
        <div className="education-grid">{education.groups.map((group, index) =>
          <div key={group.title}><h3><span className="tile-icon"><Icon name={studyIcons[index]} /></span>{group.title}</h3>
            <ul className="education">{group.entries.map((entry) => {
              const [year, ...description] = entry.split(' — ')
              return <li key={entry} className={year === '2026' ? 'current-study' : undefined}>
                <strong>{year}</strong><div><span>{description.join(' — ')}</span>
                  <Gallery photos={certificates[entry] ?? []} show={setSelection} labeled />
                </div>
              </li>
            })}</ul>
          </div>)}</div>
        <div className="recommendations">
          <h3>{education.recommendations.title}</h3>
          <p>{education.recommendations.body}</p>
          {recommendations.length > 0 && <div className="gallery recommendation-gallery">
            {recommendations.map(({ photo, authors }, index) => <figure key={photo.src}>
              <PhotoButton photos={recommendations.map((letter) => letter.photo)} index={index} show={setSelection} labeled />
              <figcaption>{authors.map((author) => <span key={author}>{author}</span>)}</figcaption>
            </figure>)}
          </div>}
        </div>
      </Section>

      <Section id="contacts" title={contacts.title} tone="contacts">
        <div className="contacts-grid">
          <div className="rich-text">
            <p>{contacts.intro}</p><p>{contacts.availability}</p><p>{contacts.formats}</p><p>{contacts.city}</p>
            <div className="contact-actions">
              <a className="cta telegram-cta" href={contactLinks.telegram}><Icon name="telegram" />{contacts.cta}</a>
              {contactLinks.vk && <a className="cta" href={contactLinks.vk}><Icon name="talk" />Написать ВКонтакте</a>}
            </div>
          </div>
          <address>
            <a href={contactLinks.telegram}><Icon name="telegram" /><span>Telegram <strong>@{contacts.telegram}</strong></span></a>
            <a href={contactLinks.phone}><Icon name="phone" /><span>Телефон <strong>{contacts.phoneLabel}</strong></span></a>
            <a href={contactLinks.email}><Icon name="mail" /><span>Почта <strong>{contacts.email}</strong></span></a>
            {contacts.resume && <a href={contacts.resume} download>Скачать резюме (PDF)</a>}
          </address>
        </div>
      </Section>
    </main>

    <footer className="footer">
      <div className="wrap footer-inner">
        <a href="#home" aria-label={brand.name}><img src={brand.logo} width="32" height="37" alt="" /></a>
        <div><p>{contacts.footer}</p><p>{contacts.disclaimer}</p>
          <a href={legal.privacyPage}>Политика конфиденциальности</a>
        </div>
        <a className="back-top" href="#home"><Icon name="up" />Наверх</a>
      </div>
    </footer>
    <a className="telegram-float" href={contactLinks.telegram} aria-label="Написать в Telegram">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m3 10.8 17.5-7-3.4 16.4-5.5-4.3-3 2.8.4-4.9 8.3-7-10.2 6.1L3 10.8Z"
          fill="currentColor" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    </a>
    {selection && <Lightbox selection={selection} close={() => setSelection(null)} />}
  </>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
