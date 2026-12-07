import React from 'react';
import { Stat } from '../../components/ui';

interface GlobalStatsProps {
  totalInstructors: number;
  totalStudents: number;
  totalPools: number;
}

export const MonitoringGlobalStats: React.FC<GlobalStatsProps> = ({
  totalInstructors,
  totalStudents,
  totalPools,
}) => {
  const avgRatio =
    totalInstructors > 0
      ? (totalStudents / totalInstructors).toFixed(1)
      : '0';

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <Stat
        label="Total Pelatih Aktif"
        value={totalInstructors}
        subtitle="Terdaftar & aktif mengajar"
      />
      <Stat
        label="Total Murid Aktif"
        value={totalStudents}
        subtitle="Siswa dengan kelas berjalan"
      />
      <Stat
        label="Total Kolam Cabang"
        value={totalPools}
        subtitle="Lokasi kolam renang mitra"
      />
      <Stat
        label="Rasio Murid / Pelatih"
        value={`${avgRatio} : 1`}
        subtitle="Rata-rata beban global"
      />
    </div>
  );
};
