import { cn } from '@/lib/utils'

export type Screen = { src: string; phone: boolean }

/** Tangkapan layar asli produk: bingkai HP untuk Sigi Mobile, bingkai jendela untuk web. */
export function ScreenShot({
  screen,
  alt,
  className,
}: {
  screen: Screen
  alt: string
  className?: string
}) {
  if (screen.phone) {
    return (
      <div
        className={cn(
          'mx-auto w-[225px] overflow-hidden rounded-[2.2rem] border-[7px] border-ink bg-ink p-1 shadow-[0_28px_60px_-24px_rgba(17,17,20,0.45)] sm:w-[260px]',
          className,
        )}
      >
        <img
          src={screen.src}
          alt={alt}
          loading="lazy"
          className="aspect-[480/948] w-full rounded-[1.75rem] object-cover object-top"
        />
      </div>
    )
  }

  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_28px_70px_-34px_rgba(22,104,184,0.38)]',
        className,
      )}
    >
      <img
        src={screen.src}
        alt={alt}
        loading="lazy"
        className="aspect-[16/10] w-full object-cover object-top"
      />
    </div>
  )
}
