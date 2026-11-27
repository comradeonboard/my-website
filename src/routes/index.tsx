import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight, Check } from 'lucide-react'

const site = {
  name: 'Web3 Opportunity Hub',
  logo: 'https://assets-2-prod.whop.com/public/uploads/2026-11-27/e0ae3dcd-1e4f-4207-9425-5d651151ec0b/image.png',
  heroImage:
    'https://assets-2-prod.whop.com/public/uploads/2026-11-27/33e5675e-4a58-4901-8c06-99afb11bd7af/image.png',
  hubUrl: 'https://web3-opportunity-hub.whop.site',
  hero: {
    eyebrow: 'A practical Web3 career hub',
    headline: 'Find your place in Web3',
    body: 'Learn how the space works, build skills that matter, and discover roles, projects and people worth knowing — all in one place.',
    note: 'For curious beginners, active builders and teams looking for Web3 talent.',
  },
  focus: [
    {
      title: 'Understand the landscape',
      body: 'Get clear on the concepts, tools and vocabulary behind Web3 before you commit time or money.',
    },
    {
      title: 'Build useful skills',
      body: 'Turn interest into practical ability with learning paths built around real work, not buzzwords.',
    },
    {
      title: 'Discover opportunities',
      body: 'Find roles, bounties and projects with a clear next step instead of scrolling endless feeds.',
    },
    {
      title: 'Meet the community',
      body: 'Connect with builders and teams who are active in the space and happy to share what they know.',
    },
  ],
  steps: [
    { title: 'Pick your path', body: 'Start with the area that fits your goals: learning, building or hiring.' },
    { title: 'Do the work', body: 'Follow a focused path and build something you can point to.' },
    { title: 'Make your move', body: 'Explore opportunities and connect with the people behind them.' },
  ],
  audience: {
    heading: 'Built for people who want to move, not just watch',
    items: [
      'Newcomers who want a straight answer on where to start',
      'Builders looking for their next project or role',
      'Teams that want to reach people who actually understand Web3',
    ],
  },
  statement: 'Web3 moves fast. Your next step should be clear.',
  faq: [
    {
      q: 'Do I need Web3 experience?',
      a: 'No. Start with the fundamentals and move at your own pace toward more practical work.',
    },
    {
      q: 'What kind of opportunities will I find?',
      a: 'The hub is organised around learning, projects, roles and the people building them.',
    },
    {
      q: 'Where do I go from here?',
      a: 'Visit the Web3 Opportunity Hub on Whop to see what is available right now and join the community.',
    },
  ],
  final: {
    heading: 'Your next Web3 opportunity starts with a clear first step',
    body: 'Come learn, build and connect with people who are actually doing the work.',
  },
}

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: `${site.name} — Find your place in Web3` },
      { name: 'description', content: site.hero.body },
      { property: 'og:title', content: site.hero.headline },
      { property: 'og:description', content: site.hero.body },
      { property: 'og:image', content: site.heroImage },
    ],
  }),
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header />
      <main>
        <Hero />
        <Focus />
        <Process />
        <Audience />
        <Statement />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}

function PrimaryButton({ children }: { children: string }) {
  return (
    <a
      href={site.hubUrl}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 font-semibold text-accent-ink transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {children}
      <ArrowRight className="size-4" aria-hidden />
    </a>
  )
}

function Header() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
      <a href="/" className="flex items-center gap-3 font-semibold">
        <img src={site.logo} alt="" className="size-9 rounded-full bg-card object-cover" />
        <span className="font-display">{site.name}</span>
      </a>
      <nav className="flex items-center gap-6 text-sm">
        <a href="#focus" className="hidden text-muted hover:text-ink sm:block">
          What you'll find
        </a>
        <a href="#faq" className="hidden text-muted hover:text-ink sm:block">
          FAQ
        </a>
        <a
          href="#start"
          className="inline-flex min-h-11 items-center rounded-full border border-ink/20 px-5 font-semibold hover:border-accent hover:text-accent"
        >
          Get started
        </a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-8 pb-20 md:grid-cols-2 md:pt-16 md:pb-28">
      <div>
        <p className="text-sm font-semibold tracking-wide text-accent uppercase">{site.hero.eyebrow}</p>
        <h1 className="mt-4 font-display text-5xl leading-[1.05] font-bold tracking-tight text-balance md:text-7xl">
          {site.hero.headline}
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-pretty text-muted">{site.hero.body}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <PrimaryButton>Explore the hub</PrimaryButton>
          <a href="#focus" className="font-semibold underline decoration-line underline-offset-4 hover:decoration-accent">
            See what's inside
          </a>
        </div>
        <p className="mt-8 max-w-md text-sm leading-relaxed text-muted">{site.hero.note}</p>
      </div>
      <img
        src={site.heroImage}
        alt="Web3 Opportunity Hub brand banner"
        className="aspect-4/3 w-full rounded-card border border-line object-cover"
      />
    </section>
  )
}

function Focus() {
  return (
    <section id="focus" className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[1fr_1.4fr] md:py-28">
        <h2 className="font-display text-4xl leading-tight font-bold tracking-tight text-balance md:text-5xl">
          One place for the whole journey
        </h2>
        <ul className="divide-y divide-line border-y border-line">
          {site.focus.map((item) => (
            <li key={item.title} className="flex items-start gap-4 py-5">
              <Check className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
              <div>
                <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <p className="text-sm font-semibold tracking-wide text-accent uppercase">How it works</p>
      <h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">Three steps, no guesswork</h2>
      <ol className="mt-12 grid gap-x-12 md:grid-cols-3">
        {site.steps.map((step, index) => (
          <li key={step.title} className="border-t border-line pt-6">
            <span className="font-display text-2xl font-semibold text-accent tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Audience() {
  return (
    <section className="bg-card">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1fr_1.2fr] md:py-28">
        <div>
          <p className="text-sm font-semibold tracking-wide text-accent uppercase">Who it's for</p>
          <h2 className="mt-3 font-display text-4xl leading-tight font-bold tracking-tight text-balance md:text-5xl">
            {site.audience.heading}
          </h2>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {site.audience.items.map((item) => (
            <li key={item} className="flex items-start gap-4 py-5 text-lg">
              <Check className="mt-1 size-5 shrink-0 text-accent" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Statement() {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto max-w-5xl px-6 py-20 text-center md:py-28">
        <p className="font-display text-3xl leading-snug font-semibold text-balance md:text-5xl">{site.statement}</p>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-20 md:py-28">
      <p className="text-sm font-semibold tracking-wide text-accent uppercase">Good questions</p>
      <h2 className="mt-3 font-display text-4xl font-bold tracking-tight">Before you start</h2>
      <div className="mt-8 divide-y divide-line border-y border-line">
        {site.faq.map((item) => (
          <details key={item.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
              {item.q}
              <span className="text-2xl text-muted transition group-open:rotate-45" aria-hidden>
                +
              </span>
            </summary>
            <p className="mt-3 max-w-prose leading-relaxed text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section id="start" className="border-t border-line bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-6 py-20 md:flex-row md:items-center md:justify-between md:py-24">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl leading-tight font-bold tracking-tight text-balance md:text-4xl">
            {site.final.heading}
          </h2>
          <p className="mt-4 leading-relaxed text-muted">{site.final.body}</p>
        </div>
        <PrimaryButton>Visit the hub</PrimaryButton>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <span>
        © {new Date().getFullYear()} {site.name}
      </span>
      <a href={site.hubUrl} className="hover:text-accent">
        web3-opportunity-hub.whop.site
      </a>
    </footer>
  )
}
