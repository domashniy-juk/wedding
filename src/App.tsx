import { useEffect, useRef } from 'react'

function App() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    const elements = containerRef.current?.querySelectorAll('.fade-up')
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="min-h-screen select-none">
      {/* ═══════ HERO ═══════ */}
      <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6">
        <div className="scroll-bounce absolute top-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5">
          <span className="text-warm-light text-[10px] font-medium tracking-[0.35em] uppercase">
            Листайте вниз
          </span>
          <svg
            className="text-warm-light h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
          </svg>
        </div>

        <div className="text-center">
          <h1
            className="hero-animate text-7xl leading-none font-semibold sm:text-8xl md:text-9xl"
            style={{ animationDelay: '0.2s' }}
          >
            Гоша
          </h1>
          <p
            className="hero-animate text-champagne my-3 text-3xl italic sm:text-4xl md:my-5 md:text-5xl"
            style={{ animationDelay: '0.5s' }}
          >
            и
          </p>
          <h1
            className="hero-animate text-7xl leading-none font-semibold sm:text-8xl md:text-9xl"
            style={{ animationDelay: '0.8s' }}
          >
            Арина
          </h1>
        </div>

        <div
          className="hero-animate mt-12 text-center md:mt-16"
          style={{ animationDelay: '1.2s' }}
        >
          <p className="text-warm-muted mx-auto max-w-sm text-lg leading-relaxed md:text-xl">
            Дорогие родные и&nbsp;близкие!
            <br />
            Приглашаем вас на&nbsp;нашу свадьбу!
          </p>
        </div>

        <div className="hero-animate mt-8" style={{ animationDelay: '1.5s' }}>
          <p className="text-warm-light text-xs tracking-[0.25em] uppercase sm:text-sm">
            Среда, 17 июня 2026
          </p>
        </div>
      </section>

      <Divider />

      {/* ═══════ ПРОГРАММА ═══════ */}
      <section className="bg-cream px-6 py-20 md:py-28">
        <div className="mx-auto max-w-lg text-center">
          <h2 className="fade-up mb-4 text-2xl font-semibold tracking-[0.2em] uppercase sm:text-3xl md:text-4xl">
            Программа
          </h2>
          <div className="fade-up bg-champagne mx-auto mb-16 h-px w-12" />

          <div className="fade-up">
            <TimelineItem
              time="--:--"
              title="Сбор гостей"
              description="Подарите нам свою улыбку и возьмите с&nbsp;собой хорошее настроение"
            />
          </div>

          <TimelineConnector />

          <div className="fade-up">
            <TimelineItem
              time="--:--"
              title="Банкет"
              description="Самое время для вкусной еды, танцев и&nbsp;развлечений"
            />
          </div>

          <TimelineConnector />

          <div className="fade-up">
            <TimelineItem
              time="--:--"
              title="Окончание мероприятия"
              description="Надеемся, этот вечер вам понравится"
            />
          </div>
        </div>
      </section>

      <Divider />

      {/* ═══════ ЛОКАЦИЯ ═══════ */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-lg text-center">
          <h2 className="fade-up mb-4 text-2xl font-semibold tracking-[0.2em] uppercase sm:text-3xl md:text-4xl">
            Локация
          </h2>
          <div className="fade-up bg-champagne mx-auto mb-16 h-px w-12" />

          <div className="fade-up">
            <p className="text-warm-muted mb-6 text-lg leading-relaxed md:text-xl">
              Наше торжество пройдёт в
            </p>
            <p className="text-warm-dark mb-6 text-2xl font-semibold md:text-3xl">
              Bon App Cafe
            </p>
            <p className="text-warm-muted mb-1 text-base md:text-lg">
              Москва, Никольская улица, дом&nbsp;25
            </p>
            <p className="text-warm-light mb-10 text-sm">м.&nbsp;Лубянка</p>
          </div>

          <a
            href="https://yandex.ru/maps/?text=Bon+App+Cafe+Москва+Никольская+25"
            target="_blank"
            rel="noopener noreferrer"
            className="fade-up border-champagne text-champagne hover:bg-champagne inline-block border px-8 py-3 text-sm tracking-[0.2em] uppercase transition-colors duration-300 hover:text-white"
          >
            Перейти на карту
          </a>
        </div>
      </section>

      <Divider />

      {/* ═══════ ДРЕСС-КОД ═══════ */}
      <section className="bg-cream px-6 py-20 md:py-28">
        <div className="mx-auto max-w-lg text-center">
          <h2 className="fade-up mb-4 text-2xl font-semibold tracking-[0.2em] uppercase sm:text-3xl md:text-4xl">
            Дресс-код
          </h2>
          <div className="fade-up bg-champagne mx-auto mb-16 h-px w-12" />

          <p className="fade-up text-warm-muted mx-auto max-w-md text-lg leading-relaxed md:text-xl">
            Мы трепетно относимся к&nbsp;подготовке нашего праздника
            и&nbsp;будем рады, если ваш образ будет выдержан
            в&nbsp;нежных, пастельных тонах.
            Просим избегать ярких и&nbsp;тёмных оттенков.
          </p>
        </div>
      </section>

      <Divider />

      {/* ═══════ FOOTER ═══════ */}
      <section className="px-6 py-24 text-center md:py-32">
        <h2 className="fade-up text-4xl font-semibold sm:text-5xl md:text-6xl">
          Ждём&nbsp;Вас!
        </h2>
      </section>
    </div>
  )
}

/* ── Shared sub-components ── */

function Divider() {
  return (
    <div className="flex items-center justify-center py-3">
      <div className="bg-sand h-px w-12" />
      <span className="ornament-pulse text-champagne mx-3 text-sm">✦</span>
      <div className="bg-sand h-px w-12" />
    </div>
  )
}

function TimelineItem({
  time,
  title,
  description,
}: {
  time: string
  title: string
  description: string
}) {
  return (
    <div>
      <div className="text-champagne mb-3 text-3xl font-light md:text-4xl">{time}</div>
      <h3 className="mb-2 text-xl font-semibold md:text-2xl">{title}</h3>
      <p
        className="text-warm-muted leading-relaxed"
        dangerouslySetInnerHTML={{ __html: description }}
      />
    </div>
  )
}

function TimelineConnector() {
  return (
    <div className="fade-up flex flex-col items-center gap-1 py-8">
      <div className="bg-sand w-px flex-1 min-h-6" />
      <div className="bg-champagne/50 h-1.5 w-1.5 rounded-full" />
      <div className="bg-sand w-px flex-1 min-h-6" />
    </div>
  )
}

export default App
