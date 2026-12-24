import { MotionSection } from '@/features/sigi/components/motion-section'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { MOBILE_SUBSECTIONS } from '@/features/home/content/home'

export function MobileSection() {
  return (
    <MotionSection id="sigi-mobile" className="bg-tint-cyan py-16 md:py-24">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center" data-gsap-reveal>
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-ok">
            Produk 03 · Sigi Mobile
          </p>
          <h2 className="t-head mt-2 text-ink">
            Pengalaman harian karyawan &amp; atasan dalam genggaman
          </h2>
          <p className="t-body mt-3 text-ink-soft">
            Dari absen wajah, semua pengajuan, hingga persetujuan dalam satu ketukan — semuanya
            tersambung langsung ke Sigi HR.
          </p>
        </div>

        <div className="mt-14 space-y-20">
          {MOBILE_SUBSECTIONS.map((block) => (
            <div
              key={block.title}
              className="grid items-center gap-10 lg:grid-cols-12"
              data-gsap-reveal
            >
              <div
                className={
                  block.reverse ? 'space-y-4 lg:order-2 lg:col-span-6' : 'space-y-4 lg:col-span-6'
                }
              >
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-ok">
                  {block.eyebrow}
                </p>
                <h3 className="t-big text-ink">{block.title}</h3>

                {/* Separate pastel cards matching Products 01 & 02 */}
                <div className="space-y-3 text-sm">
                  <div className="rounded-2xl border border-accent-orange/30 bg-tint-peach p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-accent-orange">
                      01 · Problem
                    </p>
                    <p className="mt-1 text-ink-soft">{block.problem}</p>
                  </div>
                  <div className="rounded-2xl border border-brand/30 bg-tint-sky p-4">
                    <p className="eyebrow">02 · Solusi</p>
                    <p className="mt-1 text-ink">{block.solution}</p>
                  </div>
                  <div className="rounded-2xl border border-ok/35 bg-paper p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-ok">
                      03 · Ilustrasi Case Study
                    </p>
                    <p className="mt-1 text-ink-soft">{block.caseStudy}</p>
                  </div>
                </div>

                {block.requests && <div className="sr-only">{block.requests.join(', ')}</div>}
              </div>

              <div
                className={
                  block.reverse
                    ? 'flex flex-col items-center gap-5 lg:order-1 lg:col-span-6'
                    : 'flex justify-center lg:col-span-6'
                }
              >
                {block.requests ? (
                  <div className="grid w-full max-w-lg items-center gap-4 sm:grid-cols-[1.05fr_0.95fr]">
                    {/* Floating stacked request cards visual matching baseline "Semua pengajuan, satu tempat" */}
                    <div
                      data-float
                      className="rounded-3xl border border-line bg-paper p-4 shadow-[0_24px_55px_-26px_rgba(17,17,20,0.28)]"
                      style={{ animationDuration: '5.2s', animationDelay: '0.2s' }}
                    >
                      <div className="flex items-center justify-between border-b border-line pb-2.5">
                        <span className="text-xs font-bold text-ink">Semua Pengajuan</span>
                        <span className="rounded-full bg-tint-cyan px-2 py-0.5 text-[10px] max-sm:text-xs font-bold text-ok">
                          8 Layanan
                        </span>
                      </div>
                      <div className="mt-3 space-y-2">
                        {[
                          {
                            name: 'Cuti Online',
                            meta: 'Sisa 12 hari',
                            badge: 'Disetujui',
                            tone: 'bg-tint-cyan text-ok',
                          },
                          {
                            name: 'Lembur Online',
                            meta: '2 jam · Proyek',
                            badge: 'Menunggu',
                            tone: 'bg-tint-peach text-accent-orange',
                          },
                          {
                            name: 'Dinas Luar & WFH',
                            meta: 'Lokasi tervalidasi',
                            badge: 'Aktif',
                            tone: 'bg-tint-sky text-accent-deep',
                          },
                          {
                            name: 'Koreksi Absensi',
                            meta: 'Revisi mandiri',
                            badge: 'Diajukan',
                            tone: 'bg-tint-lavender text-accent-purple',
                          },
                          {
                            name: 'Dokumen Digital',
                            meta: 'Arsip & surat HR',
                            badge: 'Tersedia',
                            tone: 'bg-tint-sky text-ink',
                          },
                          {
                            name: 'Slip Gaji & PPh 21',
                            meta: 'BPJS & rincian',
                            badge: 'Siap Unduh',
                            tone: 'bg-tint-cyan text-ok',
                          },
                        ].map((req) => (
                          <div
                            key={req.name}
                            className="flex items-center justify-between gap-2 rounded-xl border border-line/80 bg-canvas/35 px-3 py-2 text-[11px] max-sm:text-xs"
                          >
                            <div>
                              <div className="font-bold text-ink">{req.name}</div>
                              <div className="text-[10px] max-sm:text-xs text-ink-soft">
                                {req.meta}
                              </div>
                            </div>
                            <span
                              className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] max-sm:text-xs font-semibold ${req.tone}`}
                            >
                              {req.badge}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Companion floating phone screenshot */}
                    <div
                      data-float
                      className="mx-auto w-[190px] overflow-hidden rounded-[2rem] border-[6px] border-ink bg-ink p-1 shadow-[0_28px_60px_-24px_rgba(17,17,20,0.45)] sm:w-[205px]"
                      style={{ animationDuration: '4.8s', animationDelay: '0.8s' }}
                    >
                      <img
                        src={block.img}
                        alt={block.alt}
                        loading="lazy"
                        className="aspect-[480/948] w-full rounded-[1.55rem] object-cover object-top"
                      />
                    </div>
                  </div>
                ) : (
                  <div
                    data-float
                    className="w-[225px] overflow-hidden rounded-[2.2rem] border-[7px] border-ink bg-ink p-1 shadow-[0_28px_60px_-24px_rgba(17,17,20,0.45)] sm:w-[255px]"
                    style={{ animationDuration: '4.8s', animationDelay: block.delay }}
                  >
                    <img
                      src={block.img}
                      alt={block.alt}
                      loading="lazy"
                      className="aspect-[480/948] w-full rounded-[1.75rem] object-cover object-top"
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link href="/mobile-app" className="btn">
            Detail Sigi Mobile <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </MotionSection>
  )
}
