import { useEffect, useRef, useState } from 'react'

type EnvelopeState = 'closed' | 'opening' | 'opened'

function App() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [envelope, setEnvelope] = useState<EnvelopeState>('closed')

  useEffect(() => {
    if (envelope !== 'opened') {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [envelope])

  useEffect(() => {
    if (envelope !== 'opened') return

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
  }, [envelope])

  const handleOpen = () => {
    setEnvelope('opening')
    setTimeout(() => setEnvelope('opened'), 1300)
  }

  const h = envelope === 'opened' ? 'hero-animate' : 'opacity-0'

  return (
    <>
      {envelope !== 'opened' && (
        <Envelope isOpening={envelope === 'opening'} onOpen={handleOpen} />
      )}

      <div
        ref={containerRef}
        className={`min-h-screen select-none ${envelope !== 'opened' ? 'invisible' : ''}`}
      >
        {/* ═══════ HERO ═══════ */}
        <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-black px-6">
          <img
            src="/option_1.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-top md:object-contain"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div
            className={`${h} absolute top-8 left-1/2 z-10 -translate-x-1/2`}
            style={{ animationDelay: '0s' }}
          >
            <div className="scroll-bounce flex flex-col items-center gap-1.5">
              <span className="text-[10px] font-medium tracking-[0.35em] uppercase text-white/60">
                Листайте вниз
              </span>
              <svg
                className="h-4 w-4 text-white/60"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>

          <div className="relative z-10 -translate-y-[15vh] text-center">
            <h1
              className={`${h} text-7xl leading-none font-semibold text-white sm:text-8xl md:text-9xl`}
              style={{ animationDelay: '0.2s' }}
            >
              Гоша
            </h1>
            <p
              className={`${h} text-champagne-light my-3 text-3xl italic sm:text-4xl md:my-5 md:text-5xl`}
              style={{ animationDelay: '0.5s' }}
            >
              и
            </p>
            <h1
              className={`${h} text-7xl leading-none font-semibold text-white sm:text-8xl md:text-9xl`}
              style={{ animationDelay: '0.8s' }}
            >
              Арина
            </h1>
          </div>

        </section>

        {/* ═══════ ПРИГЛАШЕНИЕ (slide 2) ═══════ */}
        <section className="bg-cream px-6 py-20 md:py-28">
          <div className="mx-auto max-w-lg text-center">
            <p className="fade-up text-warm-muted mx-auto max-w-sm text-[1.625rem] leading-relaxed md:text-[1.75rem]">
              Дорогие родные и&nbsp;близкие!
              <br />
              Приглашаем вас на&nbsp;нашу свадьбу!
            </p>
            <div className="fade-up mt-8">
              <p className="text-[1.625rem] font-bold tracking-[0.25em] uppercase text-warm-dark sm:text-[1.75rem] md:text-[2.5rem]">
                17 июня 2026
              </p>
            </div>
          </div>
        </section>

        <Divider />

        {/* ═══════ ПРОГРАММА ═══════ */}
        <section className="bg-cream px-6 py-20 md:py-28">
          <div className="mx-auto max-w-lg text-center">
            <h2 className="fade-up mb-4 text-[2rem] font-semibold tracking-[0.2em] uppercase sm:text-[2.375rem] md:text-[2.75rem]">
              Программа
            </h2>
            <div className="fade-up bg-champagne mx-auto mb-16 h-px w-12" />

            <div className="fade-up">
              <TimelineItem
                time="15:00"
                title="Церемония регистрации брака"
                description="Таганский ЗАГС <br /> Москва, Таганская улица, 44"
              />
            </div>

            <TimelineConnector />

            <div className="fade-up">
              <TimelineItem
                time="16:30"
                title="Сбор гостей"
                description="Подарите нам свою улыбку и возьмите с&nbsp;собой хорошее настроение"
              />
            </div>

            <TimelineConnector />

            <div className="fade-up">
              <TimelineItem
                time="17:00"
                title="Банкет"
                description="Самое время для вкусной еды, танцев и&nbsp;развлечений"
              />
            </div>

            <TimelineConnector />

            <div className="fade-up">
              <TimelineItem
                time="22:00"
                title="Окончание мероприятия"
                description="Надеемся, этот вечер вам понравится"
              />
            </div>
          </div>
        </section>

        <Divider />

        {/* ═══════ ЛОКАЦИЯ ═══════ */}
        <section className="relative overflow-hidden px-6 py-20 md:py-28">
          <img
            src="/rest.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 mx-auto max-w-lg text-center">
            <h2 className="fade-up mb-4 text-[2rem] font-semibold tracking-[0.2em] uppercase text-white sm:text-[2.375rem] md:text-[2.75rem]">
              Локация
            </h2>
            <div className="fade-up bg-champagne mx-auto mb-16 h-px w-12" />

            <div className="fade-up">
              <p className="mb-6 text-[1.625rem] leading-relaxed text-white/80 md:text-[1.75rem]">
                Наше торжество пройдёт в
              </p>
              <p className="mb-6 text-[2rem] font-semibold text-white md:text-[2.375rem]">
                Bon App Cafe
              </p>
              <p className="mb-1 text-[1.5rem] text-white/80 md:text-[1.625rem]">
                Москва, Никольская улица, дом&nbsp;25
              </p>
              <p className="mb-10 text-[1.375rem] text-white/60">м.&nbsp;Лубянка</p>
            </div>

            <a
              href="https://yandex.ru/maps/?text=Bon+App+Cafe+Москва+Никольская+25"
              target="_blank"
              rel="noopener noreferrer"
              className="fade-up inline-block border border-white/70 px-8 py-3 text-[1.375rem] tracking-[0.2em] uppercase text-white transition-colors duration-300 hover:bg-white hover:text-black"
            >
              Перейти на карту
            </a>
          </div>
        </section>

        <Divider />

        {/* ═══════ ДРЕСС-КОД ═══════ */}
        <section className="bg-cream px-6 py-20 md:py-28">
          <div className="mx-auto max-w-lg text-center">
            <h2 className="fade-up mb-4 text-[2rem] font-semibold tracking-[0.2em] uppercase sm:text-[2.375rem] md:text-[2.75rem]">
              Дресс-код
            </h2>
            <div className="fade-up bg-champagne mx-auto mb-16 h-px w-12" />

            <p className="fade-up text-warm-muted mx-auto max-w-md text-[1.625rem] leading-relaxed md:text-[1.75rem]">
              Дресс-кода у нас нет — нам важно, чтобы вы чувствовали себя комфортно. Будем рады видеть вас нарядными, красивыми и счастливыми!
            </p>
          </div>
        </section>

        <Divider />

        {/* ═══════ FOOTER ═══════ */}
        <section className="px-6 py-24 text-center md:py-32">
          <h2 className="fade-up text-[2.75rem] font-semibold sm:text-[3.5rem] md:text-[4.25rem]">
            Ждём&nbsp;Вас!
          </h2>
        </section>
      </div>
    </>
  )
}

/* ── Envelope ── */

function Envelope({
  isOpening,
  onOpen,
}: {
  isOpening: boolean
  onOpen: () => void
}) {
  return (
    <div className={`envelope-overlay ${isOpening ? 'envelope-opening' : ''}`}>
      <svg
        className="envelope-lines pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <line className="envelope-line" x1="0" y1="0" x2="50" y2="53" />
        <line className="envelope-line" x1="100" y1="0" x2="50" y2="53" />
        <line className="envelope-line" x1="0" y1="100" x2="50" y2="53" />
        <line className="envelope-line" x1="100" y1="100" x2="50" y2="53" />
      </svg>

      <p className="envelope-title">
        Приглашаем на
        <br />
        нашу свадьбу
      </p>

      <button
        className="envelope-seal"
        onClick={!isOpening ? onOpen : undefined}
        aria-label="Открыть приглашение"
      >
        <svg viewBox="0 0 100 90" className="envelope-heart">
          <defs>
            <radialGradient id="wax" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#C9A87C" />
              <stop offset="100%" stopColor="#8B6E47" />
            </radialGradient>
          </defs>
          <path
            d="M50,85 C25,68 0,48 0,28 C0,12 13,0 28,0 C38,0 47,6 50,15 C53,6 62,0 72,0 C87,0 100,12 100,28 C100,48 75,68 50,85Z"
            fill="url(#wax)"
          />
        </svg>
        <span className="envelope-seal-label">
          открыть
          <br />
          здесь
        </span>
      </button>

      <div className="envelope-footer">
        <p className="envelope-footer-love">С любовью,</p>
        <p className="envelope-footer-names">Гоша и Арина</p>
      </div>
    </div>
  )
}

/* ── Shared sub-components ── */

function Divider() {
  return (
    <div className="flex items-center justify-center py-3">
      <div className="bg-sand h-px w-12" />
      <span className="ornament-pulse text-champagne mx-3 text-[1.375rem]">✦</span>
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
      <div className="text-champagne mb-3 text-[2.375rem] font-light md:text-[2.75rem]">{time}</div>
      <h3 className="mb-2 text-[1.75rem] font-semibold md:text-[2.5rem]">{title}</h3>
      <p
        className="text-warm-muted text-[1.5rem] leading-relaxed"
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
