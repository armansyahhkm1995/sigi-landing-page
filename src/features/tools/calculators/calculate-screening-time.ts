import { formatDecimal, formatRupiah } from '../format'
import { FIELD_KIND, type CalculatorDefinition } from '../types'

export const screeningTimeCalculator: CalculatorDefinition = {
  slug: 'kalkulator-hemat-waktu-screening',
  title: 'Kalkulator Hemat Waktu Screening CV',
  summary:
    'Hitung berapa jam kerja HR dan estimasi biaya operasional yang dihemat saat menyaring ratusan CV dengan alur terotomasi dibanding manual.',
  basis: 'Asumsi rata-rata 3 menit per CV manual',
  fields: [
    {
      name: 'cvCount',
      label: 'Jumlah CV masuk per bulan',
      kind: FIELD_KIND.NUMBER,
      min: 1,
      max: 10000,
      step: 10,
      defaultValue: '200',
    },
    {
      name: 'minutesPerCv',
      label: 'Rata-rata waktu baca manual per CV',
      kind: FIELD_KIND.NUMBER,
      min: 1,
      max: 30,
      step: 1,
      defaultValue: '3',
    },
    {
      name: 'hourlyCost',
      label: 'Estimasi biaya jam kerja HR (Rp / jam)',
      kind: FIELD_KIND.MONEY,
      min: 0,
      defaultValue: '50000',
    },
  ],
  calculate(values) {
    const cvCount = Number(values.cvCount)
    const minutesPerCv = Number(values.minutesPerCv)
    const hourlyCost = Number((values.hourlyCost ?? '0').replace(/\D/g, ''))

    if (!Number.isFinite(cvCount) || cvCount <= 0) {
      return { error: 'Masukkan jumlah CV minimal 1.' }
    }
    if (!Number.isFinite(minutesPerCv) || minutesPerCv <= 0) {
      return { error: 'Masukkan rata-rata menit per CV minimal 1.' }
    }

    const totalManualHours = (cvCount * minutesPerCv) / 60
    const workDays = totalManualHours / 8
    const estimatedSavingsHours = totalManualHours * 0.75
    const estimatedSavingsRupiah = estimatedSavingsHours * hourlyCost

    return {
      status: 'Estimasi efisiensi awal',
      formula: `${cvCount} CV × ${minutesPerCv} menit ÷ 60 = ${formatDecimal(totalManualHours)} jam manual`,
      rows: [
        {
          label: 'Total waktu screening manual',
          value: `${formatDecimal(totalManualHours)} jam (~${formatDecimal(workDays)} hari kerja)`,
        },
        {
          label: 'Potensi waktu dihemat (estimasi 75%*)',
          value: `${formatDecimal(estimatedSavingsHours)} jam / bulan`,
          isPrimary: true,
        },
        {
          label: 'Estimasi nilai biaya kerja yang dihemat',
          value: `${formatRupiah(estimatedSavingsRupiah)} / bulan`,
        },
      ],
      note: '*Simulasi konservatif 75%: waktu tetap dialokasikan untuk verifikasi manusia (human-in-the-loop) pada kandidat shortlist.',
    }
  },
}
