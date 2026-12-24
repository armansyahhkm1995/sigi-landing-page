import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { SIGI_HR_ROW_1, SIGI_HR_ROW_2, SIGI_HR_ROW_3 } from '@/features/home/content/home'

export function HrSection() {
  return (
    <MotionSection id="sigi-hr" className="bg-tint-lavender py-16 md:py-24">
      <div className="container-page">
        <div className="max-w-2xl" data-gsap-reveal>
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-accent-purple">
            Produk 02 · Sigi HR
          </p>
          <h2 className="t-head mt-2 text-ink">Satu sistem untuk keseharian operasional HR</h2>
          <p className="t-body mt-3 text-ink-soft">
            Dirancang fokus pada kebutuhan HR non-IT tanpa membebani tim dengan modul akuntansi atau
            finance ERP.
          </p>
        </div>

        {/* Horizontal 3-card flow: Problem (Orange) -> Solusi (Blue) -> Case Study (Green) */}
        <div className="mt-10 grid gap-5 md:grid-cols-3" data-gsap-reveal>
          <div className="rounded-3xl border border-accent-orange/30 bg-tint-peach p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-accent-orange">
              01 · Problem
            </p>
            <h3 className="mt-2 text-lg font-bold text-ink">Data HR tercecer di banyak file</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Database karyawan, jadwal shift, cuti, lembur, dan slip gaji tersebar di spreadsheet —
              sementara ERP besar terlalu rumit dipakai harian.
            </p>
          </div>
          <div className="rounded-3xl border border-brand/30 bg-tint-sky p-6">
            <p className="eyebrow">02 · Solusi</p>
            <h3 className="mt-2 text-lg font-bold text-ink">Terpusat &amp; berbasis peran</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Sigi HR merapikan seluruh alur HR harian dalam satu dashboard bersih yang menyesuaikan
              menu dengan peran HR, manajer, dan karyawan.
            </p>
          </div>
          <div className="rounded-3xl border border-ok/35 bg-tint-cyan p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-ok">
              03 · Ilustrasi Case Study
            </p>
            <h3 className="mt-2 text-lg font-bold text-ink">Kandidat lolos → karyawan aktif</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Saat kandidat diterima di Sigi ATS, profilnya langsung mengalir ke Sigi HR untuk
              jadwal kerja, absensi, dan slip gaji tanpa input ulang.
            </p>
          </div>
        </div>

        {/* 3-Row Alternating Horizontal Auto-Scroll Marquee of ALL 23 Sigi HR Features */}
        <div className="mt-10 space-y-4" data-gsap-reveal>
          <p className="text-center text-xs font-medium text-ink-soft">
            23 fitur operasional Sigi HR · Arahkan kursor untuk menjeda
          </p>

          {/* Row 1 -> Left */}
          <div className="marquee-wrap">
            <div className="marquee-track-left">
              {[...SIGI_HR_ROW_1, ...SIGI_HR_ROW_1].map((item, idx) => (
                <div
                  key={`${item.name}-r1-${idx}`}
                  className="w-64 shrink-0 rounded-2xl border border-line bg-paper p-4"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-deep" />
                    <h3 className="text-sm font-bold text-ink">{item.name}</h3>
                  </div>
                  <p className="mt-1 text-xs text-ink-soft">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 -> Right */}
          <div className="marquee-wrap">
            <div className="marquee-track-right">
              {[...SIGI_HR_ROW_2, ...SIGI_HR_ROW_2].map((item, idx) => (
                <div
                  key={`${item.name}-r2-${idx}`}
                  className="w-64 shrink-0 rounded-2xl border border-line bg-paper p-4"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-purple" />
                    <h3 className="text-sm font-bold text-ink">{item.name}</h3>
                  </div>
                  <p className="mt-1 text-xs text-ink-soft">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Row 3 -> Left */}
          <div className="marquee-wrap">
            <div className="marquee-track-left" style={{ animationDuration: '44s' }}>
              {[...SIGI_HR_ROW_3, ...SIGI_HR_ROW_3].map((item, idx) => (
                <div
                  key={`${item.name}-r3-${idx}`}
                  className="w-64 shrink-0 rounded-2xl border border-line bg-paper p-4"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-ok" />
                    <h3 className="text-sm font-bold text-ink">{item.name}</h3>
                  </div>
                  <p className="mt-1 text-xs text-ink-soft">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <Link href="/hris" className="btn">
            Detail Sigi HR <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </MotionSection>
  )
}
