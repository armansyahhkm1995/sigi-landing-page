import { MotionSection } from '@/features/sigi/components/motion-section'
import { Check, Minus } from 'lucide-react'
import { Fragment } from 'react'

import { COMPARISON_GROUPS } from '@/features/pricing/content/pricing'

function CellValue({ val }: { val: boolean | string }) {
  if (val === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-tint-cyan text-ok">
        <Check className="h-3.5 w-3.5" />
      </span>
    )
  }
  if (val === false) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center text-ink-soft/40">
        <Minus className="h-4 w-4" />
      </span>
    )
  }
  return (
    <span className="rounded-full bg-tint-sky px-2.5 py-0.5 text-[11px] max-sm:text-xs font-semibold text-accent-deep">
      {val}
    </span>
  )
}

export function ComparisonTable() {
  return (
    <MotionSection className="bg-paper py-16 md:py-24">
      <div className="container-page" data-gsap-reveal>
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Komparasi Paket</p>
          <h2 className="t-head mt-2 text-ink">Bandingkan apa yang Anda dapatkan</h2>
        </div>

        <div className="mt-10 overflow-x-auto rounded-3xl border border-line bg-paper">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line bg-tint-sky/60">
                <th className="px-6 py-4 font-bold text-ink">Fitur</th>
                <th className="px-4 py-4 text-center font-bold text-ink">Sigi ATS</th>
                <th className="px-4 py-4 text-center font-bold text-ink">Sigi HR + Mobile</th>
                <th className="bg-ink px-4 py-4 text-center font-bold text-paper">Sigi Suite</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_GROUPS.map((group) => (
                <Fragment key={group.group}>
                  <tr className="border-b border-line bg-tint-lavender/35">
                    <td
                      colSpan={4}
                      className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-ink"
                    >
                      {group.group}
                    </td>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.feature} className="border-b border-line/70 last:border-b-0">
                      <td className="px-6 py-3.5 text-ink-soft">{row.feature}</td>
                      <td className="px-4 py-3.5 text-center">
                        <CellValue val={row.ats} />
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <CellValue val={row.hris} />
                      </td>
                      <td className="bg-tint-sky/35 px-4 py-3.5 text-center">
                        <CellValue val={row.suite} />
                      </td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </MotionSection>
  )
}
