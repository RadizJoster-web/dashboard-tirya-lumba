interface OverviewStatsProps {
  totalSiswa: number;
  totalGuru: number;
  totalPendaftar: number;
  pendaftarLabel?: string;
}

export default function OverviewStats({
  totalSiswa,
  totalGuru,
  totalPendaftar,
  pendaftarLabel = 'Total Pendaftar',
}: OverviewStatsProps) {
  const items = [
    {
      label: 'Total Siswa Aktif',
      value: totalSiswa,
      hint: 'Siswa dengan kuota sesi > 0',
      anim: 'anim-enter-1',
    },
    {
      label: 'Total Guru / Pelatih',
      value: totalGuru,
      hint: 'Instruktur berlisensi aktif',
      anim: 'anim-enter-2',
    },
    {
      label: pendaftarLabel,
      value: totalPendaftar,
      hint: 'Registrasi rentang waktu terpilih',
      anim: 'anim-enter-3',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {items.map((item) => (
        <div
          key={item.label}
          className={`${item.anim} rounded-2xl border border-gray-200 bg-white p-5 shadow-2xs hover:border-[#00B4D8] transition-colors duration-200`}
        >
          <span
            className="block text-xs font-semibold tracking-wider uppercase text-slate-500 truncate"
            title={item.label}
          >
            {item.label}
          </span>
          <span className="mt-2.5 font-display block text-3xl font-extrabold tracking-tight text-[#1D3557] tabular-nums">
            {item.value}
          </span>
          <p className="mt-1.5 text-xs text-slate-500">{item.hint}</p>
        </div>
      ))}
    </div>
  );
}
