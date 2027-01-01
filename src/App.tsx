import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

type Language = 'en' | 'ar'
type Pair = readonly [string, string]
const text = (en: string, ar: string): Pair => [en, ar]
const nav = [
  ['home', text('Home', 'الرئيسية')], ['business', text('Our Business', 'أعمالنا')],
  ['projects', text('Projects', 'المشاريع')], ['capabilities', text('Capabilities', 'قدراتنا')],
  ['partners', text('Partners', 'الشركاء')], ['about', text('About', 'من نحن')], ['contact', text('Contact', 'تواصل معنا')],
] as const
const divisions = [
  [text('NexFix Ecosystem', 'منظومة NexFix'), text('ERP, CRM and\nB2B Marketplace', 'تخطيط الموارد وإدارة العملاء وسوق للأعمال'), text('Laptop displaying business software', 'حاسوب يعرض برامج الأعمال')],
  [text('NexFix Rentals', 'NexFix للتأجير'), text('Machinery, equipment,\ntrucks and manpower', 'آلات ومعدات وشاحنات وقوى عاملة'), text('Yellow wheel loader on a worksite', 'جرافة صفراء في موقع العمل')],
  [text('Construction &\nEngineering', 'البناء والهندسة'), text('Shoring, secant piling,\ndeep piling and more', 'التدعيم والخوازيق المتداخلة والعميقة والمزيد'), text('Tower cranes on a construction site', 'رافعات برجية في موقع بناء')],
  [text('Equipment Workshop', 'ورشة المعدات'), text('Repair, maintenance,\noverhaul and more', 'الإصلاح والصيانة والعمرة الشاملة والمزيد'), text('Heavy machinery in an equipment workshop', 'آلات ثقيلة في ورشة المعدات')],
  [text('Manufacturing &\nIndustrial Solutions', 'التصنيع والحلول الصناعية'), text('Attachments, tools,\nsteel structures', 'ملحقات وأدوات وهياكل فولاذية'), text('Industrial facility with steel tanks', 'منشأة صناعية بخزانات فولاذية')],
  [text('Software House', 'دار البرمجيات'), text('Mobile apps, websites\nand custom software', 'تطبيقات جوال ومواقع إلكترونية وبرمجيات مخصصة'), text('Laptop with a software development interface', 'حاسوب يعرض واجهة تطوير البرمجيات')],
  [text('International Trading &\nSourcing', 'التجارة الدولية والتوريد'), text('China & South Korea\nprocurement', 'التوريد من الصين وكوريا الجنوبية'), text('Shipping containers at a freight yard', 'حاويات شحن في ساحة بضائع')],
  [text('Business Setup &\nAdvisory', 'تأسيس الأعمال والاستشارات'), text('Company registration\nand licensing', 'تسجيل الشركات وإصدار التراخيص'), text('Two business partners shaking hands', 'شريكان يتصافحان')],
  [text('Saudi Premium\nResidency', 'الإقامة المميزة السعودية'), text('Application assistance\nand advisory', 'المساعدة في تقديم الطلبات والاستشارات'), text('Residency paperwork and passport', 'مستندات الإقامة وجواز سفر')],
  [text('Property Development &\nInvestment', 'التطوير والاستثمار العقاري'), text('Real estate investment\nand partnerships', 'الاستثمار العقاري والشراكات'), text('Modern high-rise property development', 'مشروع عقاري بمبانٍ حديثة شاهقة')],
  [text('Landscaping & Outdoor\nDevelopment', 'تنسيق الحدائق وتطوير المساحات الخارجية'), text('Design, construction\nand maintenance', 'التصميم والتنفيذ والصيانة'), text('Landscaped park with palm trees', 'حديقة منسقة بأشجار النخيل')],
] as const
const projects = [
  text('Multi-storey building under construction', 'مبنى متعدد الطوابق قيد الإنشاء'),
  text('Heavy lifting equipment on a construction site', 'معدات رفع ثقيلة في موقع بناء'),
  text('Contemporary commercial building', 'مبنى تجاري حديث'),
  text('Industrial workshop interior', 'الجزء الداخلي من ورشة صناعية'),
  text('Landscaped gardens and walkways', 'حدائق منسقة وممرات للمشاة'),
]
const capabilities = [
  ['gear', text('Advanced\nTechnology', 'تقنية متقدمة')],
  ['shield', text('Quality\nAssurance', 'ضمان الجودة')],
  ['team', text('Expert\nTeam', 'فريق خبراء')],
  ['handshake', text('Strategic\nPartnerships', 'شراكات استراتيجية')],
  ['growth', text('Sustainable\nGrowth', 'نمو مستدام')],
] as const
const stats = [
  ['building', '11+', text('Business\nDivisions', 'قطاع أعمال')],
  ['gear', '500+', text('Projects\nDelivered', 'مشروع منجز')],
  ['team', '200+', text('Expert Team', 'خبير في الفريق')],
  ['saudi', '100%', text('Saudi Focus', 'تركيز على السعودية')],
] as const
const partners = ['aramco', 'sabic', 'stc', 'neom', 'maaden', 'hyundai'] as const

function configuredUrl(value: string | undefined) {
  if (!value) return undefined
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.href : undefined
  } catch { return undefined }
}
const contact = configuredUrl(import.meta.env.VITE_NEXFIX_CONTACT_URL) ?? '#contact'
const whatsapp = 'https://wa.me/966509346740?text=Hello%20NexFix%20Team%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.'
const email = 'info@nexfix.sa'
const ecosystemUrl = 'https://globalnexfix.com/'
const story = configuredUrl(import.meta.env.VITE_NEXFIX_STORY_URL)
const social = [
  ['linkedin', 'LinkedIn', configuredUrl(import.meta.env.VITE_NEXFIX_LINKEDIN_URL)],
  ['youtube', 'YouTube', configuredUrl(import.meta.env.VITE_NEXFIX_YOUTUBE_URL)],
  ['x', 'X', configuredUrl(import.meta.env.VITE_NEXFIX_X_URL)],
  ['instagram', 'Instagram', configuredUrl(import.meta.env.VITE_NEXFIX_INSTAGRAM_URL)],
] as const

const shell = 'w-full px-5 sm:px-8 lg:px-[2.75rem]'
const red = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#be0928] px-5 text-sm font-bold whitespace-nowrap text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#a60623] active:translate-y-0 active:scale-[.98] lg:min-h-0 lg:text-[.625rem]'
const outline = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-current px-4 text-sm font-bold whitespace-nowrap transition duration-200 hover:-translate-y-0.5 hover:bg-[#18386212] active:translate-y-0 active:scale-[.98] lg:min-h-0 lg:text-[.575rem]'
const dialogButton = 'inline-grid size-11 place-items-center rounded-full border border-[#c8d4e7] bg-white text-[#092146] hover:bg-[#e8eef8]'
const title = 'font-display text-[1.55rem] leading-[1.05] font-extrabold tracking-[-.025em] whitespace-pre-line lg:text-[1.125rem]'
const body = 'text-sm leading-[1.25] lg:text-[.625rem]'

function Icon({ name, className = 'size-4' }: { name: string; className?: string }) {
  const paths: Record<string, ReactNode> = {
    arrow: <path d="M3.5 12h16m-6.5-6.5 6.5 6.5-6.5 6.5" />,
    play: <path d="m8 4 12 8-12 8z" fill="currentColor" stroke="none" />,
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    close: <path d="m5 5 14 14M19 5 5 19" />,
    globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18m-16-5h14M5 17h14" /></>,
    email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    whatsapp: <><path d="M3 21l1.4-5A9 9 0 1 1 8 20l-5 1Z" /><path fill="currentColor" stroke="none" d="M9 7 7 8c-.8 2.2 3.6 7.4 7.1 8.1l2-1.2.1-1.5-2.8-1.4-1 1c-1.7-.6-2.9-1.8-3.3-3.1l1-1Z" /></>,
    gear: <><path fill="currentColor" stroke="none" d="m9.5 2-.6 3-1.5.7L4.8 4l-2.4 2.4 1.7 2.5-.7 1.6-3 .6v3.3l3 .6.7 1.6-1.7 2.5 2.4 2.4 2.6-1.7 1.5.7.6 3h3.4l.6-3 1.5-.7 2.6 1.7 2.4-2.4-1.7-2.5.7-1.6 3-.6v-3.3l-3-.6-.7-1.6 1.7-2.5L17.6 4 15 5.7 13.5 5l-.6-3Zm1.7 6.7a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z" /></>,
    shield: <path fill="currentColor" fillRule="evenodd" stroke="none" d="M12 1 22 5v6c0 6-3 10-10 13C5 21 2 17 2 11V5Zm-2 13.9 7-7-1.7-1.7-5.3 5.3-2.3-2.3-1.7 1.7Z" />,
    team: <g fill="currentColor" stroke="none"><circle cx="12" cy="7" r="4" /><circle cx="4.5" cy="9" r="2.7" /><circle cx="19.5" cy="9" r="2.7" /><path d="M5.8 20v-3.3a6.2 6.2 0 0 1 12.4 0V20Zm-5.6-1v-2a4.5 4.5 0 0 1 5.7-4.3 7 7 0 0 0-1.2 4.1V19Zm19.1 0v-2.2a7 7 0 0 0-1.2-4.1 4.5 4.5 0 0 1 5.7 4.3v2Z" /></g>,
    handshake: <path fill="currentColor" stroke="none" d="m2 4 4 2-3 10-3-1zm20-1 2 11-4 2-4-9zM6 7l4-2 3 1-5 5q1 4 5 1l2-1 4 5-5 5-3-.4-7-5zm3 4 5-5 2 .5 3.6 8-4-4.8-2.8 1.4q-3.1 2-3.8-.1" />,
    growth: <><path d="m2 13 6-5 4 3 8-8m-5 0h5v5" /><path fill="currentColor" stroke="none" d="M1 17h4v6H1zm6-2h4v8H7zm6 1h4v7h-4zm6-5h4v12h-4z" /></>,
    building: <path fill="currentColor" fillRule="evenodd" stroke="none" d="M0 22v-2h2V9h5v11h2V2h9v18h2v-9h3v9h1v2ZM11 5v2h2V5Zm3 0v2h2V5Zm-3 4v2h2V9Zm3 0v2h2V9Zm-3 4v2h2v-2Zm3 0v2h2v-2ZM4 12v2h1v-2Zm0 4v2h1v-2Z" />,
    saudi: <path fill="currentColor" stroke="none" d="m2 2 4 1 1-2 6 3 3 4 2 1 1 3 4 2-4 6-6 3-3-3-3-1-1-4-3-3L0 6Z" />,
    linkedin: <><circle cx="12" cy="12" r="12" fill="currentColor" stroke="none" /><path fill="#071630" stroke="none" d="M6 10h2v8H6zm0-4h2v2H6zm4 4h2v1q1-1 3-1c2 0 3 1 3 4v4h-2v-4q0-2-2-2t-2 2v4h-2Z" /></>,
    youtube: <><circle cx="12" cy="12" r="12" fill="currentColor" stroke="none" /><rect x="5" y="7" width="14" height="10" rx="3" fill="#071630" stroke="none" /><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" /></>,
    x: <path d="M4 3h4l12 18h-4zm15 0L5 21" />,
    instagram: <><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" /></>,
  }
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function Photo({ file, alt, width, height, className, eager = false }: {
  file: string; alt: string; width: number; height: number; className: string; eager?: boolean
}) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <span className={`${className} grid place-items-center bg-[#233b5e] p-2 text-center text-sm text-white`} role={alt ? 'img' : undefined} aria-label={alt || undefined}>{alt}</span>
    : <img src={`${import.meta.env.BASE_URL}nexfix/${file}.webp`} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding={eager ? 'auto' : 'async'} className={className} onError={() => setFailed(true)} />
}
const tile = (index: number) => `tile-${String(index).padStart(2, '0')}`

function Wordmark() {
  const gradient = useId()
  return <span dir="ltr" className="inline-flex items-center gap-[.35rem] font-display text-[1.55rem] leading-none font-bold tracking-[-.035em] text-white lg:text-[1.43rem]">
    <svg aria-hidden="true" className="h-[1.65rem] w-[2.35rem]" viewBox="0 0 44 30">
      <defs><linearGradient id={gradient} x2=".85" y2="1"><stop stopColor="#ff4549" /><stop offset="1" stopColor="#a60723" /></linearGradient></defs>
      <path d="M1 29 16 1h9L11 29zM26 29 37 1h7L34 29z" fill={`url(#${gradient})`} />
      <path d="M17 1h8l14 28h-8z" fill="#e72b3b" /><path d="m18 4 13 25h7L25 4z" fill="#83112d" /><path d="m33 21 6 8h-5l-3-5z" fill="#eceef1" />
    </svg>
    NexFix
  </span>
}
function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`flex items-center gap-[.4rem] text-xs font-bold tracking-[.045em] uppercase before:block before:h-[2px] before:w-[1.05rem] before:shrink-0 before:bg-[#d9ae58] lg:text-[.44rem] ${className}`}>{children}</p>
}
function Skyline({ className }: { className: string }) {
  const gradient = useId()
  return <svg aria-hidden="true" viewBox="0 0 350 110" preserveAspectRatio="xMidYMax meet" className={className}>
    <defs><linearGradient id={gradient}><stop stopColor="#a1aecb" stopOpacity="0" /><stop offset=".55" stopColor="#9daacd" /><stop offset="1" stopColor="#7386b6" /></linearGradient></defs>
    <path fill={`url(#${gradient})`} d="M0 110V99h10v-7h8v4h9V86h8v5h10V76h7v18h7V81h10v7h8V73h8v23h10V81h6V64h7v14h6V52h8v38h8V65l4-8 4 8v24h8V69h7v-9h6v-8h5v-10h6v44h8V66h9v13h7V50h5V38h9v8h4v37h8V54h5V22h16v61h7V69h8V46h8v23h10V46l7-9 6 9v40h9V65h9v-9h6V45h7V26h5V10h3V0h2v14h4v17h4v25h5v32h6V64h9v-6h5v27h8v-9h10v34ZM211 26l3 18h2l4-18Z" fillRule="evenodd" />
  </svg>
}
function Network() {
  return <svg className="pointer-events-none absolute inset-y-0 end-0 h-full w-2/3 text-[#4879ae]/18" viewBox="0 0 650 205" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="m307 178 21-52 49-23 3-43 65-21 28 14 52-24 39 18 16 44 64 25-9 40-48 9-30 36-86-8-47-22-63 16Z" fill="currentColor" fillOpacity=".45" stroke="currentColor" />
    <path d="M268 208 322 83l66-44 59-20 80 2L579 0l71 51m-372 157 81-109 95-3 73 48 46-54 76 91M368 65l79 19 52-37 53 38-8 32 42 41 62-23m-223 70 11-65 49-5 32-55 49-45m-60 172 19-59-43-28-17-56m101-40 43-13 38 21" fill="none" stroke="currentColor" />
  </svg>
}
function PartnerMark({ name }: { name: typeof partners[number] }) {
  const marks = {
    aramco: <><span className="text-[.85rem] tracking-[-.06em]">aramco</span><span className="grid size-[1.32rem] place-items-center bg-[conic-gradient(from_25deg,#445470,#a8b2c9,#4c5874,#8490aa,#445470)] text-[1.02rem] text-white">✦</span></>,
    sabic: <span className="flex flex-col items-end leading-[.83]"><span lang="ar" className="font-arabic text-[1.1rem]">سابك</span><i className="text-[.77rem]">sabic</i></span>,
    stc: <span className="font-display text-[1.83rem] leading-none font-extrabold tracking-[-.085em]">stc</span>,
    neom: <><svg viewBox="0 0 32 32" className="size-[1.56rem]" aria-hidden="true"><path fill="#77829a" d="m16 0 6 5 8 1-1 8 3 6-7 4-4 8-8-3-8 1-2-8-3-6 5-6V4z" /><path fill="#283a57" d="m16 0 2 12L5 4l2 12L0 16l10 5-5 9 11-6 5 8-1-13 12 1-10-6 8-8-10 3z" /><path fill="#fff" d="m16 11 5 5-5 5-5-5z" /></svg><span className="text-[.69rem] tracking-[.19em]">NEOM</span></>,
    maaden: <><svg viewBox="0 0 24 32" className="h-[1.6rem] w-[1.13rem]" aria-hidden="true"><path fill="currentColor" d="M1 14 10 20v12L1 26zm22 0v12l-9 6V20zM12 0l1 7 5-5-3 7 7-2-6 5 6 1-7 2-3 4-3-4-7-2 6-1-6-5 7 2-3-7 5 5z" /></svg><span className="flex flex-col leading-none"><span className="font-arabic text-[.74rem]" lang="ar">معادن</span><span className="text-[.55rem]">MA’ADEN</span></span></>,
    hyundai: <span className="flex flex-col items-center gap-[.1rem] leading-none"><svg viewBox="0 0 46 24" className="h-[1.1rem] w-[2.1rem]" aria-hidden="true"><ellipse cx="23" cy="12" rx="21" ry="10" stroke="currentColor" strokeWidth="2" fill="none" /><path d="M14 4h7l-2 6 10-3 2-4h6l-7 16h-7l3-7-10 3-2 5H8Z" fill="currentColor" /></svg><span className="text-[.65rem] font-extrabold">HYUNDAI</span></span>,
  }
  return <span role="img" aria-label={name === 'maaden' ? "Ma’aden" : name} dir="ltr" className="inline-flex h-[2.55rem] min-w-[5.3rem] items-center justify-center gap-[.17rem] font-bold text-[#192d50]">{marks[name]}</span>
}

type Overlay = { kind: 'division' | 'project'; index: number } | null
export default function App() {
  const [language, setLanguage] = useState<Language>('en')
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState(() => window.location.hash.slice(1) || 'home')
  const [partnerStart, setPartnerStart] = useState(0)
  const [overlay, setOverlay] = useState<Overlay>(null)
  const [video, setVideo] = useState(false)
  const [formFeedback, setFormFeedback] = useState(false)
  const panel = useRef<HTMLDialogElement>(null)
  const mobileToggle = useRef<HTMLButtonElement>(null)
  const mobileNav = useRef<HTMLElement>(null)
  const ar = language === 'ar'
  const t = (pair: Pair) => pair[ar ? 1 : 0]
  const c = (en: string, arabic: string) => ar ? arabic : en
  const isDialogOpen = overlay !== null || video

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    document.documentElement.classList.add('motion-ready')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' })
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => observer.observe(element))
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('motion-ready')
    }
  }, [])
  useEffect(() => {
    const sectionIds = nav.map(([id]) => id)
    const updateActiveSection = () => {
      const marker = 64 + window.innerHeight * 0.28
      const sections = sectionIds.flatMap((id) => {
        const element = document.getElementById(id)
        return element ? [{ id, element, rect: element.getBoundingClientRect() }] : []
      })
      const current = sections.find(({ rect }) => rect.top <= marker && rect.bottom > marker)
        ?? sections.filter(({ rect }) => rect.top <= marker).at(-1)
        ?? sections[0]
      if (current) setActive(current.id)
    }
    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('scrollend', updateActiveSection)
    window.addEventListener('resize', updateActiveSection)
    window.addEventListener('hashchange', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('scrollend', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
      window.removeEventListener('hashchange', updateActiveSection)
    }
  }, [])
  useEffect(() => {
    if (isDialogOpen && panel.current && !panel.current.open) panel.current.showModal()
    if (!isDialogOpen && panel.current?.open) panel.current.close()
  }, [isDialogOpen])
  useEffect(() => {
    if (menu) mobileNav.current?.querySelector('a')?.focus()
  }, [menu])
  function updateProject(delta: number) {
    setOverlay((previous) => previous?.kind === 'project'
      ? { kind: 'project', index: (previous.index + delta + projects.length) % projects.length } : previous)
  }
  function closeDialog() {
    setOverlay(null)
    setVideo(false)
  }
  function goTo(id: string) {
    setMenu(false)
    setActive(id)
    requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }))
  }
  function languageButton() {
    return <button type="button" onClick={() => setLanguage(ar ? 'en' : 'ar')} aria-label={c('Switch to Arabic', 'التبديل إلى الإنجليزية')} className="relative inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-[.22rem] rounded-full text-xs font-medium text-white lg:min-h-0 lg:border lg:border-[#a5afc7] lg:px-[.45rem] lg:py-[.25rem] lg:text-[.5rem] lg:before:absolute lg:before:inset-y-[-.45rem] lg:before:inset-x-0" dir="ltr">
      <Icon name="globe" className="size-[.7rem]" /> <span className={ar ? '' : 'font-bold'} lang="en">EN</span><span aria-hidden="true">|</span><span className={ar ? 'font-bold' : ''} lang="ar">العربية</span>
    </button>
  }
  const contactLabel = c('Let’s Work Together', 'لنعمل معًا')
  function primary(className = '') {
    return <a href={contact} onClick={contact === '#contact' ? () => goTo('contact') : undefined} className={`${red} ${className}`}>{contactLabel}<Icon name="arrow" className="size-[.75rem] rtl:rotate-180" /></a>
  }
  function unavailable(label: string, glyph: string) {
    return <span className="inline-flex items-center gap-[.45rem] text-sm font-bold lg:text-[.6rem]" title={c('No destination was supplied', 'لم يتم توفير رابط')}>
      <span className={`grid size-[1.9rem] place-items-center rounded-full border-[1.5px] border-white ${glyph === 'whatsapp' ? 'bg-[#0b4d46]/70' : ''}`}><Icon name={glyph} className="size-[.97rem]" /></span>
      {label}<span className="sr-only"> — {c('link unavailable', 'الرابط غير متوفر')}</span>
    </span>
  }

  return <div className={`relative overflow-clip bg-[#f6f8fc] ${ar ? 'font-arabic' : ''}`}>
    <a href="#home" onClick={() => goTo('home')} className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-white focus:p-4">{c('Skip to content', 'انتقل إلى المحتوى')}</a>
      <header className={`${shell} absolute inset-x-0 top-0 z-10 flex min-h-[4rem] items-center justify-between gap-3 text-[#f8f8fc] lg:h-[3.9rem]`}>
        <a href="#home" aria-label={c('NexFix home', 'NexFix الرئيسية')} onClick={() => goTo('home')} className="inline-flex min-h-11 shrink-0 items-center"><Wordmark /></a>
        <nav aria-label={c('Main navigation', 'التنقل الرئيسي')} className="hidden items-center gap-[1.42rem] lg:flex">
          {nav.map(([id, name]) => <a key={id} href={`#${id}`} onClick={() => goTo(id)} aria-current={active === id ? 'location' : undefined} className="relative grid min-h-11 place-items-center whitespace-nowrap text-[.58rem] font-medium transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-[.44rem] after:h-[2px] after:origin-start after:scale-x-0 after:bg-[#f15561] after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=location]:after:scale-x-100 aria-[current=location]:after:bg-[#d41c38]">{t(name)}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-3 lg:gap-[.9rem]">
          {languageButton()}
          {primary('hidden lg:inline-flex lg:h-[1.45rem] lg:px-[.65rem] lg:text-[.53rem]')}
          <button ref={mobileToggle} type="button" aria-label={menu ? c('Close menu', 'أغلق القائمة') : c('Open menu', 'افتح القائمة')} aria-expanded={menu} aria-controls="mobile-navigation" onClick={() => setMenu(!menu)} className="grid size-11 place-items-center rounded-full border border-white/60 lg:hidden"><Icon name={menu ? 'close' : 'menu'} className="size-5" /></button>
        </div>
        <nav ref={mobileNav} id="mobile-navigation" aria-hidden={!menu} inert={!menu} aria-label={c('Mobile navigation', 'قائمة الجوال')} onKeyDown={(event) => { if (event.key === 'Escape') { setMenu(false); mobileToggle.current?.focus() } }} className={`absolute inset-x-5 top-full rounded-lg border border-[#48617f] bg-[#081933] p-3 shadow-xl transition-[opacity,transform,visibility] duration-200 lg:hidden ${menu ? 'visible translate-y-0 scale-y-100 opacity-100' : 'invisible -translate-y-1 scale-y-[.98] opacity-0'}`}>
          {nav.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => goTo(id)} className="flex min-h-11 items-center rounded px-3 text-sm aria-[current=location]:bg-white/15">{t(name)}</a>)}
        </nav>
      </header>
    <main id="content">
    <section className="relative isolate min-h-svh bg-[#091936] text-[#f8f8fc]" id="home" tabIndex={-1}>
      <Photo file="hero" alt={c('Riyadh skyline and a construction site at dusk', 'أفق الرياض وموقع بناء وقت الغروب')} width={1920} height={640} eager className="hero-background absolute inset-0 -z-20 size-full object-cover object-[60%_center] lg:object-center" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#06142f_0%,#06142fea_16%,#071630c7_31%,#07163014_53%,transparent_80%),linear-gradient(180deg,#07163075,transparent_40%)] rtl:-scale-x-100 max-lg:bg-[linear-gradient(90deg,#06142ff0,#06142f87_70%,#06142f40)]" />
      <div className={`${shell} pb-16 pt-32 sm:pb-20 sm:pt-36 lg:pb-[2rem] lg:pt-[7.5rem]`}>
        <Eyebrow className="hero-motion hero-motion-1 text-[#f3e0ca] before:w-[1.85rem] lg:text-[.61rem]">{c('NexFix Group', 'مجموعة NexFix')}</Eyebrow>
        <h1 className="hero-motion hero-motion-2 mt-[.34rem] font-display text-[clamp(2rem,6.1vw,3.35rem)] leading-[.98] font-extrabold tracking-[-.02em] whitespace-pre-line lg:text-[2.24rem]">{c('NexFix – One Group.\nMultiple Solutions.', 'NexFix – مجموعة واحدة.\nحلول متعددة.')}</h1>
        <p className="hero-motion hero-motion-3 mt-[.44rem] font-display text-xl leading-tight font-extrabold tracking-[-.02em] text-[#f8bd58] lg:text-[1.43rem]">{c('Built for Business in Saudi Arabia.', 'صُممت للأعمال في المملكة العربية السعودية.')}</p>
        <p className="hero-motion hero-motion-4 mt-[.63rem] max-w-[22rem] text-sm leading-[1.32] lg:text-[.78rem]">{c('A diversified Saudi-focused business group, delivering innovation, expertise and excellence across multiple industries.', 'مجموعة أعمال متنوعة تركز على السعودية، وتقدم الابتكار والخبرة والتميز عبر قطاعات متعددة.')}</p>
        <div className="hero-motion hero-motion-5 mt-[1.15rem] flex flex-wrap items-center gap-x-[1.4rem] gap-y-3">
          {primary('lg:h-[1.98rem] lg:px-[1.43rem]')}
          {story ? <button type="button" className="inline-flex min-h-11 items-center gap-[.45rem] text-sm font-bold lg:text-[.6rem]" onClick={() => setVideo(true)}><span className="grid size-[1.9rem] place-items-center rounded-full border border-white"><Icon name="play" className="size-[.97rem]" /></span>{c('Watch Our Story', 'شاهد قصتنا')}</button> : unavailable(c('Watch Our Story', 'شاهد قصتنا'), 'play')}
        </div>
      </div>
      <svg aria-hidden="true" className="pointer-events-none absolute bottom-0 start-0 -z-10 hidden h-[2.6rem] w-[32%] lg:block rtl:-scale-x-100" viewBox="0 0 330 48" preserveAspectRatio="none">
        <path d="M-20-4C86 27 157 39 320 30M-9 13C43 25 98 38 151 37" fill="none" stroke="#b5a88c" strokeOpacity=".7" />
      </svg>
    </section>
      <section id="business" tabIndex={-1} className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_78%_92%,#e8ecf8,transparent_43%),linear-gradient(135deg,#fafbfd,#f5f7fc)]">
        <Skyline className="pointer-events-none absolute end-0 bottom-0 -z-10 hidden h-[6.25rem] w-[32%] opacity-48 lg:block rtl:-scale-x-100" />
        <div aria-hidden="true" className="absolute end-0 bottom-0 -z-10 hidden h-[7rem] w-[13rem] bg-[#062149] [clip-path:polygon(100%_10%,100%_100%,35%_100%)] lg:block rtl:-scale-x-100" />
        <div aria-hidden="true" className="absolute end-0 bottom-0 -z-10 hidden h-[7rem] w-[13rem] bg-[linear-gradient(120deg,#ff4b40,#ab092a)] [clip-path:polygon(100%_0%,100%_20%,49%_100%,36%_100%)] lg:block rtl:-scale-x-100" />
        <div aria-hidden="true" className="absolute end-0 bottom-0 -z-10 hidden h-[7rem] w-[13rem] bg-white [clip-path:polygon(100%_20%,100%_25%,53%_100%,49%_100%)] lg:block rtl:-scale-x-100" />
        <div className={`${shell} py-10 sm:py-12 lg:py-[4rem]`}>
          <div data-reveal className="mb-6 grid items-center gap-4 lg:mb-[2rem] lg:grid-cols-[37%_1fr] lg:gap-[2rem]">
            <div><Eyebrow className="before:w-[1.85rem] lg:text-[.56rem]">{c('Our Business Divisions', 'قطاعات أعمالنا')}</Eyebrow><h2 className={`${title} mt-[.26rem] lg:text-[1.42rem]`}>{c('A Complete Ecosystem\nfor Growth & Success', 'منظومة متكاملة\nللنمو والنجاح')}</h2></div>
            <p className={`${body} max-w-[19rem] leading-[1.5]`}>{c('From digital solutions to construction, we provide integrated services to empower businesses and build a stronger future in Saudi Arabia.', 'من الحلول الرقمية إلى البناء، نقدم خدمات متكاملة لتمكين الأعمال وبناء مستقبل أقوى في المملكة العربية السعودية.')}</p>
          </div>
          <ul className="motion-stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.02fr_.99fr_1.02fr] lg:gap-x-[1rem] lg:gap-y-[.85rem]">
            {divisions.map(([name, desc, alt], index) => {
              const cardContent = <>
                <Photo file={tile(index)} width={380} height={212} alt={t(alt)} className="h-full min-h-0 w-full rounded-[.35rem] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
                <span className="min-w-0 py-1"><span className="block text-sm leading-[1.06] font-extrabold lg:text-[.72rem] lg:whitespace-pre-line">{t(name)}</span><span className="mt-[.22rem] block text-sm leading-[1.12] lg:text-[.655rem] lg:whitespace-pre-line">{t(desc)}</span></span>
                <span className="grid size-[1rem] place-items-center rounded-full bg-[#092145] text-white group-hover:bg-[#be0928]"><Icon name="arrow" className="size-[.62rem] rtl:rotate-180" /></span>
              </>
              const cardClass = "group grid h-full min-h-[7rem] w-full cursor-pointer grid-cols-[36%_1fr_auto] items-center gap-2 rounded-[.52rem] border border-[#e1e7f1] bg-[linear-gradient(135deg,#f9faff,#eef2fa)] pe-[.48rem] text-start shadow-[0_1px_6px_#28476d12] transition duration-300 hover:-translate-y-1 hover:border-[#9eb0cf] hover:shadow-[0_12px_28px_#28476d24] lg:h-[5.75rem] lg:min-h-0 lg:grid-cols-[42%_1fr_auto] lg:gap-[.68rem]"
              return <li data-reveal key={name[0]} className="min-w-0">
                {index === 0
                  ? <a href={ecosystemUrl} target="_blank" rel="noopener noreferrer" className={cardClass}>{cardContent}</a>
                  : <button type="button" onClick={() => setOverlay({ kind: 'division', index })} className={cardClass}>{cardContent}</button>}
              </li>
            })}
          </ul>
        </div>
      </section>
      <section id="about" tabIndex={-1} className="relative isolate overflow-hidden bg-[#041d3f] text-white lg:min-h-[520px]">
        <Network />
        <div className="pointer-events-none relative aspect-[1.8] bg-[#e3e9f4] lg:absolute lg:inset-y-0 lg:start-0 lg:aspect-auto lg:w-[33.7%] lg:[clip-path:polygon(0_0,83%_0,86%_8%,100%_100%,0_100%)] rtl:lg:[clip-path:polygon(17%_0,100%_0,100%_100%,0_100%,14%_8%)]">
          <Photo file="about" width={910} height={428} alt={c('Construction engineer surveying a site', 'مهندس يعاين موقع بناء')} className="size-full object-cover object-[39%_center] lg:[clip-path:polygon(0_0,82%_0,85%_9%,99%_100%,0_100%)] rtl:lg:[clip-path:polygon(18%_0,100%_0,100%_100%,1%_100%,15%_9%)]" />
        </div>
        <div className={`${shell} grid gap-8 py-10 lg:min-h-[520px] lg:grid-cols-[43%_57%] lg:items-center lg:gap-[16px] lg:ps-[34.65%] lg:pe-[2.2rem] lg:py-[56px]`}>
          <div data-reveal className="relative">
            <Eyebrow className="font-medium text-[#f0dfc8]">{c('About NexFix', 'عن NexFix')}</Eyebrow>
            <h2 className={`${title} mt-[.28rem]`}>{c('Building a Stronger,\nSmarter Saudi Arabia', 'نبني سعودية أقوى وأكثر تطورًا')}</h2>
            <p className={`${body} mt-[.58rem]`}>{c('With a commitment to quality, innovation and long-term partnerships, NexFix is your trusted partner for comprehensive business solutions.', 'بالتزامنا بالجودة والابتكار والشراكات طويلة الأمد، تعد NexFix شريكك الموثوق لحلول الأعمال المتكاملة.')}</p>
            <a href="#capabilities" onClick={() => goTo('capabilities')} className={`${red} mt-[.73rem] lg:h-[1.47rem] lg:px-[1.07rem] lg:text-[.55rem]`}>{c('Learn More', 'اعرف المزيد')} <Icon name="arrow" className="size-[.7rem] rtl:rotate-180" /></a>
          </div>
          <dl className="motion-stagger relative grid grid-cols-2 gap-y-4 sm:grid-cols-4 lg:gap-0">
            {stats.map(([icon, value, label]) => <div data-reveal key={value} className="flex min-w-0 flex-col items-center border-[#5f779c44] px-1 text-center not-first:border-s lg:min-h-[5.55rem] lg:justify-start lg:pt-[.25rem]">
              <dt className={`${body} order-2 mt-[.15rem] whitespace-pre-line`}>{t(label)}</dt><dd dir="ltr" className="order-1 flex flex-col items-center gap-[.4rem] text-xl font-extrabold lg:text-[1.15rem]"><Icon name={icon} className="size-7 text-[#f0b750] lg:size-[1.65rem]" />{value}</dd>
            </div>)}
          </dl>
        </div>
      </section>
      <section id="projects" tabIndex={-1} className="scroll-mt-16 bg-[linear-gradient(144deg,#fbfcfe,#f0f3fa_68%,#fbfcfe)]">
        <div className={`${shell} grid items-center gap-6 py-10 sm:py-12 lg:min-h-[560px] lg:grid-cols-[24.8%_1fr] lg:gap-[2rem] lg:py-[5rem] lg:pe-[2.35rem]`}>
          <div>
            <Eyebrow>{c('Our Portfolio', 'أعمالنا المنجزة')}</Eyebrow>
            <h2 className={`${title} mt-[.23rem]`}>{c('Proven Expertise.\nReal Impact.', 'خبرة مثبتة.\nأثر ملموس.')}</h2>
            <p className={`${body} mt-[.4rem] max-w-[13rem]`}>{c('Explore our latest projects across construction, technology, and industrial solutions.', 'استكشف أحدث مشاريعنا في مجالات البناء والتقنية والحلول الصناعية.')}</p>
            <button type="button" onClick={() => setOverlay({ kind: 'project', index: 0 })} className={`${outline} mt-[.66rem] cursor-pointer lg:h-[1.44rem] lg:px-[.85rem]`}>{c('View All Projects', 'عرض كل المشاريع')} <Icon name="arrow" className="size-[.64rem] rtl:rotate-180" /></button>
          </div>
          <ul aria-label={c('Project gallery', 'معرض المشاريع')} className="motion-stagger flex snap-x gap-2 overflow-x-auto rounded-md pb-2 lg:grid lg:grid-cols-5 lg:gap-[.46rem] lg:overflow-visible lg:rounded-none lg:pb-0">
            {projects.map((project, index) => <li data-reveal key={project[0]} className="w-[55%] min-w-0 shrink-0 snap-start sm:w-[33%] lg:w-auto">
              <button className="group block h-[13rem] w-full cursor-pointer overflow-hidden rounded-[.42rem] focus-visible:outline-offset-[-3px] sm:h-[15rem] lg:h-[17rem]" type="button" onClick={() => setOverlay({ kind: 'project', index })}>
                <Photo file={tile(11 + index)} alt={t(project)} width={380} height={212} className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]" />
              </button>
            </li>)}
          </ul>
        </div>
      </section>
      <section id="capabilities" tabIndex={-1} className="relative isolate scroll-mt-16 overflow-hidden border-y border-[#e8eef7] bg-[linear-gradient(55deg,#edf1fa,#f6f8fc_38%,#e8edf8)]">
        <Skyline className="absolute end-[-1.8rem] bottom-0 -z-10 hidden h-[7.25rem] w-[20%] opacity-50 lg:block rtl:-scale-x-100" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-white/25 [clip-path:polygon(0_0,24%_0,35%_100%,25%_100%,12%_25%,0_55%,0_30%,18%_10%,37%_33%,55%_0,65%_0,45%_100%,55%_100%,84%_0,91%_0,82%_100%,77%_100%,88%_0)]" />
        <div className={`${shell} grid items-center gap-8 py-10 sm:py-12 lg:min-h-[410px] lg:grid-cols-[29%_1fr] lg:gap-0 lg:py-[4.5rem] lg:pe-[3.4rem]`}>
          <div data-reveal><Eyebrow className="before:w-[1.7rem]">{c('Our Capabilities', 'قدراتنا')}</Eyebrow><h2 className={`${title} mt-[.32rem] lg:text-[1.04rem]`}>{c('Innovation. Experience.\nExcellence.', 'ابتكار. خبرة.\nتميز.')}</h2><p className={`${body} mt-[.38rem] max-w-[13rem]`}>{c('Advanced technology, skilled workforce and comprehensive capabilities to deliver more.', 'تقنية متقدمة وكوادر ماهرة وقدرات متكاملة لتقديم المزيد.')}</p></div>
          <ul className="motion-stagger grid grid-cols-2 gap-y-7 sm:grid-cols-5 lg:gap-0">
            {capabilities.map(([icon, label]) => <li data-reveal key={icon} className="grid min-h-[7rem] content-center justify-items-center gap-4 border-[#ccd7e969] px-2 py-3 text-center not-first:border-s lg:min-h-[9rem] lg:gap-[1.2rem]"><Icon name={icon} className="size-9 text-[#0a284e] lg:size-[2.1rem]" /><span className="text-sm leading-[1.16] font-medium whitespace-pre-line lg:text-[.67rem]">{t(label)}</span></li>)}
          </ul>
        </div>
      </section>
      <section id="partners" tabIndex={-1} className="scroll-mt-16 bg-[#fdfdfe]">
        <div className={`${shell} grid items-center gap-4 py-8 sm:py-10 lg:min-h-[310px] lg:grid-cols-[19.6%_1fr] lg:gap-[1.5rem] lg:py-[4.5rem]`}>
          <div data-reveal><Eyebrow>{c('Our Partners', 'شركاؤنا')}</Eyebrow><h2 className={`${title} mt-[.2rem] lg:text-[.9rem]`}>{c('Trusted by Leading\nOrganizations', 'محل ثقة المؤسسات الرائدة')}</h2></div>
          <div className="grid min-w-0 grid-cols-[auto_1fr_auto] items-center gap-2 lg:gap-[.35rem]">
            <button type="button" aria-label={c('Previous partner', 'الشريك السابق')} onClick={() => setPartnerStart((partnerStart + partners.length - 1) % partners.length)} className="group grid size-11 cursor-pointer place-items-center transition-transform duration-200 hover:scale-105 active:scale-95 lg:size-[1.32rem]"><span className="grid size-[1.12rem] place-items-center rounded-full ring-[1.5px] ring-[#c7d1e4] group-hover:bg-[#e8eef9]"><Icon name="arrow" className="size-[.65rem] rotate-180 rtl:rotate-0" /></span></button>
            <ul className="motion-stagger grid min-w-0 grid-cols-2 items-center overflow-hidden min-[500px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-6">
              {partners.map((_, index) => {
                const name = partners[(partnerStart + index) % partners.length]
                return <li data-reveal key={name} className="grid min-h-[5.4rem] place-items-center border-[#edf0f7] py-3 not-first:border-s max-[499px]:nth-[n+3]:hidden min-[500px]:max-sm:nth-[n+4]:hidden sm:max-lg:nth-[n+5]:hidden"><PartnerMark name={name} /></li>
              })}
            </ul>
            <button type="button" aria-label={c('Next partner', 'الشريك التالي')} onClick={() => setPartnerStart((partnerStart + 1) % partners.length)} className="group grid size-11 cursor-pointer place-items-center transition-transform duration-200 hover:scale-105 active:scale-95 lg:size-[1.32rem]"><span className="grid size-[1.12rem] place-items-center rounded-full ring-[1.5px] ring-[#c7d1e4] group-hover:bg-[#e8eef9]"><Icon name="arrow" className="size-[.65rem] rtl:rotate-180" /></span></button>
          </div>
        </div>
      </section>
      <section id="grow-together" className="relative isolate overflow-hidden bg-[#0a1c38] text-white">
        <Photo file="cta" alt={c('Riyadh skyline and a modern curved-roof building at dusk', 'أفق الرياض ومبنى حديث بسقف منحني وقت الغروب')} width={1536} height={428} className="absolute inset-0 -z-20 size-full object-cover object-[center_55%]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#071630_0%,#071630e6_27%,#07163074_61%,#07163008)] rtl:-scale-x-100" />
        <div className={`${shell} py-10 sm:py-12 lg:py-[4.5rem]`}>
          <div className="grid items-center gap-6 rounded-xl border border-white/15 bg-[#071630]/55 px-5 py-7 shadow-[0_18px_50px_#02091655] backdrop-blur-[2px] sm:px-8 sm:py-9 lg:min-h-[250px] lg:grid-cols-[44%_1fr] lg:gap-[1.5rem] lg:px-10 lg:py-10">
          <div data-reveal><h2 className="font-display text-2xl leading-tight font-extrabold tracking-[-.025em] lg:text-[1.35rem]">{c('Ready to Grow Together?', 'هل أنت مستعد للنمو معنا؟')}</h2><p className="mt-[.24rem] text-sm font-medium lg:text-[.71rem]">{c('Let’s build your next success story with NexFix.', 'لنصنع قصة نجاحك القادمة مع NexFix.')}</p></div>
          <div data-reveal className="flex flex-wrap items-center gap-x-[1.35rem] gap-y-2">
            {primary('lg:h-[1.93rem] lg:px-[1.45rem]')}
            {whatsapp ? <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-[.45rem] text-sm font-bold lg:text-[.6rem]"><span className="grid size-[1.9rem] place-items-center rounded-full border border-white bg-[#0b4d46]/70"><Icon name="whatsapp" className="size-[.97rem]" /></span>{c('Chat on WhatsApp', 'تحدث عبر واتساب')}</a> : unavailable(c('Chat on WhatsApp', 'تحدث عبر واتساب'), 'whatsapp')}
          </div>
          </div>
        </div>
      </section>
      <section id="contact" tabIndex={-1} className="scroll-mt-16 bg-[linear-gradient(145deg,#f8faff,#edf1f8)]">
        <div className={`${shell} py-6 sm:py-8 lg:py-[2.5rem]`}>
          <div className="mx-auto max-w-[72rem]">
            <div data-reveal className="mb-5 max-w-[38rem] sm:mb-6 lg:mb-[1.25rem]">
              <Eyebrow>{c('Contact NexFix', 'تواصل مع NexFix')}</Eyebrow>
              <h2 className="mt-1.5 font-display text-2xl leading-[1.08] font-extrabold tracking-[-.025em] lg:text-[1.55rem]">{c("Let's Talk About Your Next Project", 'لنتحدث عن مشروعك القادم')}</h2>
              <p className="mt-2 max-w-[36rem] text-[.82rem] leading-relaxed text-[#42526b] lg:mt-[.45rem] lg:text-[.7rem]">{c('Whether you need construction services, equipment solutions, technology or business advisory, our team is ready to help you move forward.', 'سواء كنت بحاجة إلى خدمات البناء أو حلول المعدات أو التقنية أو استشارات الأعمال، فريقنا مستعد لمساعدتك على التقدم.')}</p>
            </div>
            <div className="grid gap-6 lg:grid-cols-[.82fr_1.18fr] lg:gap-[1.5rem]">
              <div className="motion-stagger grid gap-3 lg:grid-cols-1 lg:gap-[.55rem]">
                <a data-reveal href={`https://${'wa.me'}/966509346740?text=Hello%20NexFix%20Team%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.`} target="_blank" rel="noreferrer" className="group flex min-h-[3.8rem] items-center gap-3 rounded-lg border border-[#dce3ef] bg-white px-3 py-2.5 shadow-[0_6px_22px_#102a500c] transition duration-200 hover:-translate-y-0.5 hover:border-[#b9c7dc] hover:shadow-[0_12px_30px_#102a5015] lg:min-h-[3.65rem] lg:px-[.8rem]">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#be0928]/10 text-[#be0928]"><Icon name="whatsapp" className="size-4" /></span>
                  <span className="min-w-0"><span className="block text-xs font-bold tracking-wide text-[#617089]">WhatsApp</span><span dir="ltr" className="mt-1 block text-base font-bold text-[#092146] lg:text-[.72rem]">+966 50 934 6740</span></span>
                  <Icon name="arrow" className="ms-auto size-4 text-[#be0928] transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                </a>
                <a data-reveal href={`mailto:${email}`} className="group flex min-h-[3.8rem] items-center gap-3 rounded-lg border border-[#dce3ef] bg-white px-3 py-2.5 shadow-[0_6px_22px_#102a500c] transition duration-200 hover:-translate-y-0.5 hover:border-[#b9c7dc] hover:shadow-[0_12px_30px_#102a5015] lg:min-h-[3.65rem] lg:px-[.8rem]">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#be0928]/10 text-[#be0928]"><Icon name="email" className="size-4" /></span>
                  <span className="min-w-0"><span className="block text-xs font-bold tracking-wide text-[#617089]">{c('Email', 'البريد الإلكتروني')}</span><span dir="ltr" className="mt-1 block break-all text-base font-bold text-[#092146] lg:text-[.72rem]">{email}</span></span>
                  <Icon name="arrow" className="ms-auto size-4 shrink-0 text-[#be0928] transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                </a>
                <div data-reveal className="flex min-h-[3.8rem] items-center gap-3 rounded-lg border border-[#dce3ef] bg-white px-3 py-2.5 shadow-[0_6px_22px_#102a500c] lg:min-h-[3.65rem] lg:px-[.8rem]">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#be0928]/10 text-[#be0928]"><Icon name="pin" className="size-4" /></span>
                  <span><span className="block text-xs font-bold tracking-wide text-[#617089]">{c('Our Locations', 'مواقعنا')}</span><span className="mt-1 block text-base font-bold text-[#092146] lg:text-[.72rem]">Riyadh <span className="px-1 text-[#c99749]">|</span> Jeddah <span className="px-1 text-[#c99749]">|</span> Al Qassim</span></span>
                </div>
              </div>
              <form data-reveal noValidate={false} onSubmit={(event) => { event.preventDefault(); setFormFeedback(true) }} className="rounded-lg border border-[#dce3ef] bg-white p-3.5 shadow-[0_8px_28px_#102a500e] sm:p-4 lg:p-[1rem]">
                <div className="mb-2 flex items-center gap-2.5 border-b border-[#e7ebf2] pb-2.5 lg:mb-[.5rem] lg:pb-[.45rem]">
                  <span className="h-6 w-1 rounded-full bg-[#be0928]" />
                  <h3 className="font-display text-base font-extrabold text-[#092146] lg:text-[.78rem]">{c('Send an Enquiry', 'أرسل استفسارك')}</h3>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2 lg:gap-[.45rem]">
                  <label className="grid gap-1 text-[.7rem] font-bold text-[#263a58] lg:gap-[.2rem] lg:text-[.62rem]">{c('Full Name', 'الاسم الكامل')}<input name="name" autoComplete="name" required className="min-h-9 rounded-md border border-[#d6deeb] bg-[#fbfcfe] px-2.5 text-sm font-normal outline-none transition focus:border-[#9eafca] focus:bg-white lg:min-h-[1.9rem] lg:px-[.5rem] lg:text-[.65rem]" /></label>
                  <label className="grid gap-1 text-[.7rem] font-bold text-[#263a58] lg:gap-[.2rem] lg:text-[.62rem]">{c('Company Name', 'اسم الشركة')}<input name="company" autoComplete="organization" className="min-h-9 rounded-md border border-[#d6deeb] bg-[#fbfcfe] px-2.5 text-sm font-normal outline-none transition focus:border-[#9eafca] focus:bg-white lg:min-h-[1.9rem] lg:px-[.5rem] lg:text-[.65rem]" /></label>
                  <label className="grid gap-1 text-[.7rem] font-bold text-[#263a58] lg:gap-[.2rem] lg:text-[.62rem]">{c('Email Address', 'البريد الإلكتروني')}<input name="email" type="email" autoComplete="email" required className="min-h-9 rounded-md border border-[#d6deeb] bg-[#fbfcfe] px-2.5 text-sm font-normal outline-none transition focus:border-[#9eafca] focus:bg-white lg:min-h-[1.9rem] lg:px-[.5rem] lg:text-[.65rem]" /></label>
                  <label className="grid gap-1 text-[.7rem] font-bold text-[#263a58] lg:gap-[.2rem] lg:text-[.62rem]">{c('Phone Number', 'رقم الهاتف')}<input name="phone" type="tel" autoComplete="tel" pattern="[+()0-9\s-]{7,20}" title={c('Enter a valid phone number.', 'أدخل رقم هاتف صحيحًا.')} required className="min-h-9 rounded-md border border-[#d6deeb] bg-[#fbfcfe] px-2.5 text-sm font-normal outline-none transition focus:border-[#9eafca] focus:bg-white lg:min-h-[1.9rem] lg:px-[.5rem] lg:text-[.65rem]" /></label>
                  <label className="grid gap-1 text-xs font-bold text-[#263a58] lg:gap-[.2rem] lg:text-[.62rem]">{c('Business Division', 'قطاع الأعمال')}<select name="division" required defaultValue="" className="min-h-9 rounded-md border border-[#d6deeb] bg-[#fbfcfe] px-2.5 text-sm font-normal outline-none transition focus:border-[#9eafca] focus:bg-white lg:min-h-[1.9rem] lg:px-[.5rem] lg:text-[.65rem]"><option value="" disabled>{c('Select a division', 'اختر قطاعًا')}</option>{divisions.map(([name]) => <option key={name[0]} value={name[0]}>{t(name).replace('\n', ' ')}</option>)}<option value="other">{c('Other', 'أخرى')}</option></select></label>
                  <label className="grid gap-1 text-xs font-bold text-[#263a58] lg:gap-[.2rem] lg:text-[.62rem]">{c('Subject', 'الموضوع')}<input name="subject" required className="min-h-9 rounded-md border border-[#d6deeb] bg-[#fbfcfe] px-2.5 text-sm font-normal outline-none transition focus:border-[#9eafca] focus:bg-white lg:min-h-[1.9rem] lg:px-[.5rem] lg:text-[.65rem]" /></label>
                  <label className="grid gap-1 text-xs font-bold text-[#263a58] sm:col-span-2 lg:gap-[.2rem] lg:text-[.62rem]">{c('Message', 'الرسالة')}<textarea name="message" required rows={3} className="min-h-20 resize-y rounded-md border border-[#d6deeb] bg-[#fbfcfe] px-2.5 py-1.5 text-sm font-normal outline-none transition focus:border-[#9eafca] focus:bg-white lg:min-h-[3.2rem] lg:px-[.5rem] lg:py-[.3rem] lg:text-[.65rem]" /></label>
                </div>
                <div className="mt-3 flex flex-col items-start gap-2 lg:mt-[.55rem]">
                  <button type="submit" className={`${red} min-h-10 px-5 text-sm lg:min-h-[2rem] lg:px-[.85rem] lg:text-[.58rem]`}>{c('Submit Enquiry', 'إرسال الاستفسار')}<Icon name="arrow" className="size-4 rtl:rotate-180" /></button>
                  {formFeedback && <p role="alert" className="text-sm leading-relaxed text-[#8e1730] lg:text-[.55rem]">{c('Your details are not sent yet because this site has no enquiry form service configured. Please contact us by email or WhatsApp using the links provided.', 'لم يتم إرسال بياناتك لعدم إعداد خدمة استقبال النماذج في هذا الموقع. يرجى التواصل معنا عبر البريد الإلكتروني أو واتساب من الروابط أعلاه.')}</p>}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
    <footer className="bg-[#071630] text-white">
      <div className={`${shell} pt-9 pb-5 sm:pt-11 lg:pt-[3rem]`}>
        <div data-reveal className="flex flex-col gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between lg:pb-[1.65rem]">
          <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-5">
            <a href="#home" onClick={() => goTo('home')} aria-label={c('NexFix home', 'NexFix الرئيسية')} className="inline-flex"><Wordmark /></a>
            <span aria-hidden="true" className="hidden h-6 w-px bg-white/20 sm:block" />
            <p className="text-sm leading-relaxed text-white/70 lg:text-[.6rem]">{c('Building Tomorrow Together', 'نبني الغد معًا')}</p>
          </div>
          {languageButton()}
        </div>
        <div className="motion-stagger grid grid-cols-2 gap-x-6 gap-y-8 py-7 sm:grid-cols-3 sm:gap-x-5 sm:py-8 lg:gap-x-0 lg:py-[2.1rem]">
          <div data-reveal className="flex flex-col items-start sm:pe-4 lg:pe-[1.5rem]">
            <h2 className="mb-2 text-sm font-bold lg:mb-[.55rem] lg:text-[.63rem]">{c('Quick Links', 'روابط سريعة')}</h2>
            {[nav[0], nav[1], nav[2], nav[6]].map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => goTo(id)} className="flex min-h-10 items-center text-sm text-white/70 transition-colors hover:text-[#f0b750] lg:min-h-[1.25rem] lg:text-[.56rem]">{t(label)}</a>)}
          </div>
          <div data-reveal className="flex flex-col items-start border-white/10 sm:border-s sm:ps-5 lg:ps-[1.5rem]">
            <h2 className="mb-2 text-sm font-bold lg:mb-[.55rem] lg:text-[.63rem]">{c('Our Divisions', 'قطاعاتنا')}</h2>
            {divisions.slice(0, 3).map(([name], index) => index === 0
              ? <a key={name[0]} href={ecosystemUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-10 items-center text-start text-sm text-white/70 transition-colors hover:text-[#f0b750] lg:min-h-[1.25rem] lg:text-[.56rem]">{t(name).replace('\n', ' ')}</a>
              : <button type="button" key={name[0]} onClick={() => setOverlay({ kind: 'division', index })} className="flex min-h-10 cursor-pointer items-center text-start text-sm text-white/70 transition-colors hover:text-[#f0b750] lg:min-h-[1.25rem] lg:text-[.56rem]">{t(name).replace('\n', ' ')}</button>)}
            <a href="#business" onClick={() => goTo('business')} className="flex min-h-10 items-center text-sm text-white/70 transition-colors hover:text-[#f0b750] lg:min-h-[1.25rem] lg:text-[.56rem]">{c('And More...', 'والمزيد...')}</a>
          </div>
          <div data-reveal className="border-white/10 sm:border-s sm:ps-5 lg:ps-[1.5rem]">
            <h2 className="mb-2 text-sm font-bold lg:mb-[.7rem] lg:text-[.63rem]">{c('Stay Connected', 'ابقَ على تواصل')}</h2>
            <ul className="flex flex-wrap items-center gap-2">
              {social.map(([icon, name, url]) => <li key={icon}>{url ? <a href={url} aria-label={name} className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white/35 hover:bg-white/10 hover:text-[#f0b750] lg:size-[1.8rem]"><Icon name={icon} className="size-4 lg:size-[.9rem]" /></a> : <span role="img" aria-label={`${name} — ${c('link unavailable', 'الرابط غير متوفر')}`} className="grid size-10 place-items-center rounded-full border border-white/10 text-white/70 lg:size-[1.8rem]"><Icon name={icon} className="size-4 lg:size-[.9rem]" /></span>}</li>)}
            </ul>
          </div>
        </div>
        <div data-reveal className="flex flex-col gap-2 border-t border-white/10 pt-4 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between lg:pt-[1rem] lg:text-[.48rem]">
          <small>© {new Date().getFullYear()} NexFix. {c('All rights reserved.', 'جميع الحقوق محفوظة.')}</small>
          <a href="#home" onClick={() => goTo('home')} className="w-fit transition-colors hover:text-[#f0b750]">{c('Back to top ↑', 'العودة إلى الأعلى ↑')}</a>
        </div>
      </div>
    </footer>
    <dialog ref={panel} aria-labelledby="dialog-title" onClose={closeDialog} onClick={(event) => { if (event.target === event.currentTarget) closeDialog() }} onKeyDown={(event) => {
      if (overlay?.kind !== 'project') return
      if (event.key === 'ArrowLeft') { event.preventDefault(); updateProject(ar ? 1 : -1) }
      if (event.key === 'ArrowRight') { event.preventDefault(); updateProject(ar ? -1 : 1) }
    }} className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[39rem] overflow-auto rounded-xl bg-white p-0 text-[#092146] shadow-xl backdrop:bg-[#06142fbd]">
      <div className="p-4 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 id="dialog-title" className="font-display text-lg font-extrabold">{video ? c('Watch Our Story', 'شاهد قصتنا') : overlay?.kind === 'project' ? c('Project Gallery', 'معرض المشاريع') : overlay && t(divisions[overlay.index][0]).replace('\n', ' ')}</h2>
          <button autoFocus type="button" aria-label={c('Close dialog', 'أغلق النافذة')} onClick={closeDialog} className={dialogButton}><Icon name="close" /></button>
        </div>
        {overlay?.kind === 'project' && <>
          <Photo key={overlay.index} file={tile(11 + overlay.index)} alt={t(projects[overlay.index])} width={380} height={212} className="aspect-[380/212] w-full rounded-md object-cover" />
          <div className="mt-3 grid grid-cols-[auto_1fr_auto] items-center gap-3">
            <button className={dialogButton} type="button" aria-label={c('Previous project', 'المشروع السابق')} onClick={() => updateProject(-1)}><Icon name="arrow" className="size-4 rotate-180 rtl:rotate-0" /></button>
            <p className="text-center text-sm" aria-live="polite">{overlay.index + 1} / {projects.length} — {t(projects[overlay.index])}</p>
            <button className={dialogButton} type="button" aria-label={c('Next project', 'المشروع التالي')} onClick={() => updateProject(1)}><Icon name="arrow" className="size-4 rtl:rotate-180" /></button>
          </div>
        </>}
        {overlay?.kind === 'division' && <>
          <Photo key={overlay.index} file={tile(overlay.index)} alt={t(divisions[overlay.index][2])} width={380} height={212} className="aspect-[380/212] w-full rounded-md object-cover" />
          <p className="mt-3 text-base">{t(divisions[overlay.index][1]).replace('\n', ' ')}</p>
          <a href={contact} className={`${red} mt-4 lg:min-h-11 lg:text-sm`} onClick={() => { closeDialog(); if (contact === '#contact') goTo('contact') }}>{contactLabel}<Icon name="arrow" className="size-4 rtl:rotate-180" /></a>
        </>}
        {video && story && <video controls preload="metadata" src={story} className="aspect-video w-full rounded-md bg-[#071630]"><a href={story}>{c('Open video', 'افتح الفيديو')}</a></video>}
        {video && story && <a href={story} className="mt-3 flex min-h-11 items-center text-sm underline">{c('Open video source', 'افتح مصدر الفيديو')}</a>}
      </div>
    </dialog>
  </div>
}
