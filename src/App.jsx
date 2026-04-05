import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BrowserRouter,
  Link,
  Navigate,
  NavLink,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import './App.css'

const architectureImage =
  'https://cdn.prod.website-files.com/5fb39592cb1bfc03c9f9b6d2/635a967923d18e0e284c386f_clean_arch.jpeg'

const navItems = [
  { path: '/', label: 'Overview' },
  { path: '/mobile-os', label: 'The Mobile OS' },
  { path: '/features', label: 'Features' },
  { path: '/foundation', label: 'Foundation' },
  { path: '/architecture', label: 'Architecture' },
  { path: '/impact', label: 'Impact' },
]

const themes = {
  home: { accent: '#1f8fff', soft: 'rgba(31, 143, 255, 0.14)' },
  os: { accent: '#149ea5', soft: 'rgba(20, 158, 165, 0.14)' },
  features: { accent: '#c98c25', soft: 'rgba(201, 140, 37, 0.14)' },
  foundation: { accent: '#2f9b72', soft: 'rgba(47, 155, 114, 0.14)' },
  architecture: { accent: '#df664d', soft: 'rgba(223, 102, 77, 0.14)' },
  impact: { accent: '#496fe2', soft: 'rgba(73, 111, 226, 0.14)' },
}

const pageMotion = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
  transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
}

const sectionStagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const sectionItem = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: 'easeOut' },
  },
}

const MotionMain = motion.main
const MotionSection = motion.section
const MotionArticle = motion.article
const MotionDiv = motion.div

const chapterLinks = [
  {
    path: '/mobile-os',
    number: '01',
    title: 'The Mobile OS',
    summary: 'What a mobile operating system is and why Android and iOS diverge.',
  },
  {
    path: '/features',
    number: '02',
    title: 'Features',
    summary: 'Freedom and multitasking versus security and uniformity.',
  },
  {
    path: '/foundation',
    number: '03',
    title: 'Foundation',
    summary: 'Linux roots for Android and Darwin roots for iOS.',
  },
  {
    path: '/architecture',
    number: '04',
    title: 'Architecture',
    summary: 'How LMK and freeze/suspend manage memory and process life cycles.',
  },
  {
    path: '/impact',
    number: '05',
    title: 'Impact & Conclusion',
    summary: 'Why the trade-off matters in real devices and real use cases.',
  },
]

function App() {
  return (
    <BrowserRouter>
      <PresentationApp />
    </BrowserRouter>
  )
}

function PresentationApp() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="site-shell">
      <header className="topbar">
        <Link className="brand" to="/" aria-label="Go to the overview">
          <span className="brand__mark">MO</span>
          <span className="brand__copy">
            <span className="brand__eyebrow">Class presentation</span>
            <span className="brand__title">Mobile OS Case Study</span>
          </span>
        </Link>

        <nav className="topnav" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `nav-link${isActive ? ' nav-link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <p className="shell-note">React + Vite presentation with animated route transitions</p>

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/mobile-os" element={<MobileOsPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/foundation" element={<FoundationPage />} />
          <Route path="/architecture" element={<ArchitecturePage />} />
          <Route path="/impact" element={<ImpactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}

function PageFrame({ theme, eyebrow, title, summary, aside, introAction, children }) {
  return (
    <MotionMain
      className="page"
      style={{ '--accent': theme.accent, '--accent-soft': theme.soft }}
      {...pageMotion}
    >
      <section className="page__hero">
        <div className="page__intro">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="page__summary">{summary}</p>
          {introAction ? <div className="page__actions">{introAction}</div> : null}
        </div>

        <aside className="page__aside">{aside}</aside>
      </section>

      <MotionSection
        className="page__sections"
        variants={sectionStagger}
        initial="hidden"
        animate="show"
      >
        {children}
      </MotionSection>
    </MotionMain>
  )
}

function SectionCard({ eyebrow, title, children, className = '' }) {
  return (
    <MotionArticle className={`section-card ${className}`.trim()} variants={sectionItem}>
      {eyebrow ? <p className="section-card__eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      <div className="section-card__body">{children}</div>
    </MotionArticle>
  )
}

function ChapterLink({ to, number, title, summary }) {
  return (
    <MotionDiv className="chapter-card" variants={sectionItem}>
      <Link className="chapter-card__link" to={to}>
        <span className="chapter-card__index">{number}</span>
        <span className="chapter-card__copy">
          <span className="chapter-card__title">{title}</span>
          <span className="chapter-card__summary">{summary}</span>
        </span>
        <span className="chapter-card__arrow" aria-hidden="true">
          ↗
        </span>
      </Link>
    </MotionDiv>
  )
}

function BulletList({ items }) {
  return (
    <ul className="bullet-list">
      {items.map((item, index) => (
        <li key={`${item}-${index}`}>{item}</li>
      ))}
    </ul>
  )
}

function PillRow({ items }) {
  return (
    <div className="pill-row">
      {items.map((item, index) => (
        <span className="pill" key={`${item}-${index}`}>
          {item}
        </span>
      ))}
    </div>
  )
}

function MetricStrip({ items }) {
  return (
    <div className="metric-strip">
      {items.map((item, index) => (
        <div className="metric-strip__item" key={`${item.label}-${index}`}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  )
}

function HomePage() {
  return (
    <PageFrame
      theme={themes.home}
      eyebrow="Overview"
      title="Mobile OS"
      summary="This case study compares Android and iOS as two different answers to the same problem: how a phone should balance freedom, security, background work, and battery life."
      introAction={
        <>
          <Link className="button button--primary" to="/mobile-os">
            Start Chapter 1
          </Link>
          <Link className="button button--secondary" to="/impact">
            Jump to Conclusion
          </Link>
        </>
      }
      aside={
        <div className="aside-stack">
          <p className="aside-label">Presentation roadmap</p>
          <h3 className="aside-title">Six pages, one comparison.</h3>
          <p className="aside-body">
            Android and iOS make different choices about openness, process
            management, and how much work stays alive in the background.
          </p>
          <MetricStrip
            items={[
              { value: '5', label: 'chapters' },
              { value: '2', label: 'platforms' },
              { value: '1', label: 'trade-off' },
            ]}
          />
        </div>
      }
    >
      <SectionCard
        eyebrow="Core thesis"
        title="Android stretches the platform. iOS tightens it."
        className="section-card--banner"
      >
        <p>
          Both systems are designed to make phones reliable. They just choose
          different rules: Android prioritizes openness and flexibility, while
          iOS prioritizes control and consistency.
        </p>
      </SectionCard>

      <div className="chapter-grid">
        {chapterLinks.map((chapter) => (
          <ChapterLink key={chapter.path} {...chapter} />
        ))}
      </div>
    </PageFrame>
  )
}

function MobileOsPage() {
  return (
    <PageFrame
      theme={themes.os}
      eyebrow="Chapter 1"
      title="The Mobile OS"
      summary="A mobile operating system manages hardware and provides the interface between the user and the device, much like a desktop OS does on a personal computer."
      aside={
        <div className="aside-stack">
          <p className="aside-label">Definition</p>
          <h3 className="aside-title">Software that turns hardware into a usable mobile experience.</h3>
          <p className="aside-body">
            It sits between the user, the hardware, and the apps running on the
            device.
          </p>
          <PillRow items={['Android', 'iOS', 'Symbian', 'Windows Phone OS']} />
        </div>
      }
    >
      <div className="grid-2">
        <SectionCard eyebrow="A. What is Mobile OS?" title="Definition">
          <p>
            Mobile operating systems are defined as software interfaces that
            manage and operate hardware units on mobile devices, enabling users
            to interact with the device in a manner similar to personal
            computers.
          </p>
          <PillRow
            items={['hardware management', 'user interaction', 'app control', 'device rules']}
          />
        </SectionCard>

        <SectionCard eyebrow="Examples" title="Common mobile operating systems">
          <BulletList
            items={['Android', 'iOS', 'Symbian', 'Windows phone OS']}
          />
        </SectionCard>
      </div>

      <div className="comparison-grid">
        <SectionCard eyebrow="B. Android" title="The Open Ecosystem">
          <BulletList
            items={[
              'Developed by Google and launched in 2008 as an open-source operating system.',
              'It is hardware-independent and runs on thousands of device models from brands such as Samsung, Xiaomi, and Motorola.',
              'Because of that flexibility, Android powers everything from budget phones to premium foldables.',
              'It is the undisputed global market leader, with roughly 70% of the worldwide mobile OS market share.',
            ]}
          />
        </SectionCard>

        <SectionCard eyebrow="D. iOS" title="The Closed Ecosystem">
          <BulletList
            items={[
              'Launched by Apple in 2007 as a closed-source, proprietary operating system.',
              'iOS runs exclusively on Apple hardware, so the software and the iPhone are built to fit together tightly.',
              'Apple controls both the silicon chips and the software code, which keeps the experience highly consistent.',
              'Its walled-garden model emphasizes security, efficiency, and a uniform user experience.',
            ]}
          />
        </SectionCard>
      </div>
    </PageFrame>
  )
}

function FeaturesPage() {
  return (
    <PageFrame
      theme={themes.features}
      eyebrow="Chapter 2"
      title="Features"
      summary="Android gives users room to customize and multitask. iOS keeps the experience strict, secure, and uniform."
      aside={
        <div className="aside-stack">
          <p className="aside-label">Feature lens</p>
          <h3 className="aside-title">Freedom versus uniformity.</h3>
          <p className="aside-body">
            The same interface can feel powerful or restrictive depending on how
            much control the system gives back to the user.
          </p>
          <PillRow items={['customization', 'sideloading', 'sandboxing', 'background limits']} />
        </div>
      }
    >
      <SectionCard
        eyebrow="Feature comparison"
        title="Android and iOS are designed around different priorities"
        className="section-card--banner"
      >
        <p>
          Android leans toward user control and background freedom. iOS leans
          toward security, polish, and system-wide consistency.
        </p>
      </SectionCard>

      <div className="comparison-grid">
        <SectionCard eyebrow="A. Android Features" title="Freedom and Multitasking">
          <BulletList
            items={[
              'Extreme customization: users can change launchers, default apps, and core settings.',
              'Sideloading allows APK files to be installed directly from outside the official store.',
              'True background multitasking lets apps keep doing work while other apps are in use.',
              'The open file system feels closer to a traditional PC-style file manager.',
            ]}
          />
        </SectionCard>

        <SectionCard eyebrow="B. iOS Features" title="Security and Uniformity">
          <BulletList
            items={[
              'Consistent uniformity keeps the experience nearly identical across iPhone models.',
              'Strict app security blocks sideloading and routes apps through the App Store review process.',
              'App sandboxing isolates every app in its own digital space.',
              'Restricted background activity protects battery life and overall performance.',
            ]}
          />
        </SectionCard>
      </div>
    </PageFrame>
  )
}

function FoundationPage() {
  return (
    <PageFrame
      theme={themes.foundation}
      eyebrow="Chapter 3"
      title="Foundation"
      summary="Android is built on a highly modified Linux kernel. iOS is built on Darwin, which Apple tuned for mobile constraints from the start."
      aside={
        <div className="aside-stack">
          <p className="aside-label">Why the kernel matters</p>
          <h3 className="aside-title">The foundation shapes battery life, reliability, and memory behavior.</h3>
          <p className="aside-body">
            The OS foundation determines how aggressively the phone can save
            power and how much background freedom apps receive.
          </p>
        </div>
      }
    >
      <SectionCard
        eyebrow="Reliability angle"
        title="Android and iOS solve the same problem from opposite directions"
        className="section-card--banner"
      >
        <p>
          Android had to adapt a desktop-style kernel for a phone. iOS began as
          a mobile-first system, so its rules were built around a tiny battery
          and limited RAM from the beginning.
        </p>
      </SectionCard>

      <div className="comparison-grid">
        <SectionCard eyebrow="A. Android Foundation" title="Adapted from Linux">
          <BulletList
            items={[
              'Android is built on top of a highly modified version of the Linux kernel.',
              'Standard Linux assumes a device is plugged in, so Android had to add mobile power management.',
              'To survive on a phone, Android uses wakelocks to wake the CPU, finish a task, and go back to sleep.',
              'That foundation is powerful for complex background work, but it demands larger batteries to sustain it.',
            ]}
          />
        </SectionCard>

        <SectionCard eyebrow="B. iOS Foundation" title="Optimized from Darwin">
          <BulletList
            items={[
              'iOS is built on Darwin, a Unix-like core that Apple customized specifically for mobile constraints.',
              'It was designed for a device with limited RAM and a very small battery, so the rules are stricter by design.',
              'Darwin blocks apps from accessing core system files in order to reduce crashes and protect the OS.',
              'The result is excellent standby battery life and smooth performance that prioritizes system health over app freedom.',
            ]}
          />
        </SectionCard>
      </div>
    </PageFrame>
  )
}

function ArchitecturePage() {
  return (
    <PageFrame
      theme={themes.architecture}
      eyebrow="Chapter 4"
      title="Architecture"
      summary="Process management shows the clearest difference: Android cleans up background pressure with LMK, while iOS prevents pressure from building in the first place."
      aside={
        <figure className="figure-card">
          <img
            src={architectureImage}
            alt="Architecture diagram used in the mobile OS case study"
          />
          <figcaption>
            Architecture visual for the Android versus iOS process model.
          </figcaption>
        </figure>
      }
    >
      <SectionCard
        eyebrow="Process management"
        title="Android manages pressure after it appears. iOS prevents it earlier."
        className="section-card--banner"
      >
        <p>
          Android allows apps to keep running in the background, then removes
          low-priority work when RAM gets tight. iOS freezes apps as soon as
          they leave the foreground, saving state and keeping the system quiet.
        </p>
      </SectionCard>

      <div className="comparison-grid">
        <SectionCard eyebrow="A. Android Architecture" title="The Low Memory Killer (LMK)">
          <BulletList
            items={[
              'Because Android is Linux-based, apps can genuinely continue running in the background.',
              'That freedom fills RAM quickly, so the system needs a way to protect itself from a freeze or crash.',
              'The Low Memory Killer constantly monitors RAM and assigns OOM scores to apps.',
              'When memory gets critically low, LMK silently kills low-priority background apps to free up space.',
            ]}
          />
          <PillRow items={['foreground app = highest priority', 'background app = lower priority', 'RAM pressure = cleanup']} />
        </SectionCard>

        <SectionCard eyebrow="B. iOS Architecture" title="Freeze and Suspend">
          <BulletList
            items={[
              'iOS does not let apps run wild and clean them up later.',
              'The moment an app leaves the foreground, the operating system pauses it and gives it no CPU attention.',
              'If the phone needs more memory, iOS dumps the frozen app from RAM instead of keeping it active.',
              'When the app returns, iOS reloads it from the saved state, which feels like multitasking but is really controlled state-saving.',
            ]}
          />
          <PillRow items={['foreground = live', 'background = frozen', 'return = restored state']} />
        </SectionCard>
      </div>
    </PageFrame>
  )
}

function ImpactPage() {
  return (
    <PageFrame
      theme={themes.impact}
      eyebrow="Chapter 5"
      title="The Real-World Impact & Conclusion"
      summary="Software efficiency versus brute force is the key takeaway: an iPhone with less RAM can still feel faster, while Android wins when long-running background work matters more."
      aside={
        <div className="aside-stack">
          <p className="aside-label">Final takeaway</p>
          <h3 className="aside-title">Android is flexible. iOS is disciplined.</h3>
          <p className="aside-body">
            The best mobile OS depends on whether the user values background
            freedom or battery-first stability more.
          </p>
        </div>
      }
    >
      <div className="comparison-grid">
        <SectionCard eyebrow="Efficiency vs brute force" title="Why 8GB can outperform 12GB">
          <p>
            Because iOS freezes apps aggressively, an iPhone with 8GB of RAM can
            often outperform an Android phone with 12GB. iOS leans on
            efficiency, while Android relies more on hardware headroom.
          </p>
        </SectionCard>

        <SectionCard eyebrow="Multitasking reality" title="Different use cases, different winners">
          <p>
            If you need to render a video in the background while browsing the
            web, Android is the clear winner. If you want maximum standby
            battery without background lag, iOS wins.
          </p>
        </SectionCard>
      </div>

      <SectionCard eyebrow="Conclusion" title="There is no single best OS">
        <BulletList
          items={[
            'Android chose an architecture of absolute freedom and flexibility.',
            'It builds a PC-like experience for power users and devices of many shapes and price points.',
            'iOS chose strict control and perfect integration, trading user freedom for security and efficiency.',
            'Both systems are successful because they solve the same problem with different priorities.',
          ]}
        />
        <div className="page__actions">
          <Link className="button button--primary" to="/">
            Back to Overview
          </Link>
          <Link className="button button--secondary" to="/architecture">
            Review Architecture
          </Link>
        </div>
      </SectionCard>
    </PageFrame>
  )
}

export default App
