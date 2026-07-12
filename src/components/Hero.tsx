import { Link } from '@tanstack/react-router'
import { BushyTree, PineTree, RoundTree, SunIcon } from './icons'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-light via-cream to-cream">
      <div className="mx-auto max-w-5xl px-6 pt-14 pb-4 sm:px-8 sm:pt-20">
        <div className="relative">
          <SunIcon
            className="animate-float animate-glow pointer-events-none absolute -top-6 right-2 h-20 w-20 sm:-top-10 sm:right-6 sm:h-28 sm:w-28"
            aria-hidden="true"
          />

          <p className="font-display text-sm font-semibold tracking-[0.3em] text-berry uppercase italic sm:text-base">
            tiny climate journal
          </p>
          <h1 className="mt-3 max-w-xl font-display text-4xl leading-[1.1] font-semibold text-leaf-dark sm:text-6xl">
            Notes from a warming, growing world.
          </h1>
          <p className="mt-4 max-w-md text-base text-bark-dark/80 sm:text-lg">
            Field notes, small wins, and slow-growing ideas about living with a changing climate —
            written by anyone who wants to plant one.
          </p>

          <Link
            to="/new"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-berry px-5 py-2.5 font-semibold text-cream shadow-sm shadow-berry-dark/25 transition hover:bg-berry-dark active:scale-95"
          >
            🌱 Plant a note
          </Link>
        </div>

        <div className="mt-10 flex items-end justify-center gap-2 sm:mt-14 sm:gap-6" aria-hidden="true">
          <PineTree className="animate-sway-slow tree-sway h-20 w-20 text-leaf sm:h-28 sm:w-28" />
          <RoundTree className="animate-sway tree-sway h-24 w-24 text-leaf sm:h-36 sm:w-36" />
          <BushyTree className="animate-sway-fast tree-sway h-16 w-16 text-leaf sm:h-24 sm:w-24" />
          <RoundTree className="animate-sway-slow tree-sway h-14 w-14 text-leaf sm:h-20 sm:w-20" />
          <PineTree className="animate-sway tree-sway h-20 w-20 text-leaf sm:h-32 sm:w-32" />
        </div>
      </div>
    </section>
  )
}
