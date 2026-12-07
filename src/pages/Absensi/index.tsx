import { useState } from 'react';
import { AbsensiLoading } from '../../components/loading';
import { PageHeader } from '../../components/ui';
import AbsensiAdminView from './AbsensiAdminView';
import AbsensiManagerView from './AbsensiManagerView';
import { useAbsensiData } from './useAbsensiData';

export default function Absensi() {
  const {
    admin,
    lokasi,
    absen,
    locations,
    classes,
    loading,
    submitClassAttendance,
  } = useAbsensiData();

  const [activeTab, setActiveTab] = useState<'today' | 'history'>('today');

  if (loading) {
    return <AbsensiLoading admin={admin} />;
  }

  return (
    <div className="space-y-5 pb-8">
      <PageHeader
        title="Presensi Operasional Kolam"
        subtitle={
          admin
            ? 'Input presensi harian seluruh cabang dan kelola riwayat kehadiran'
            : (lokasi ? `Input presensi harian di ${lokasi}` : 'Input presensi harian kolam Anda')
        }
        actions={
          <div className="inline-flex items-center rounded-full border border-gray-200 bg-white p-1 shadow-2xs">
            <button
              type="button"
              onClick={() => setActiveTab('today')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === 'today'
                  ? 'bg-[#1D3557] text-white shadow-2xs'
                  : 'text-slate-500 hover:text-[#1D3557]'
              }`}
            >
              Presensi Hari Ini
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === 'history'
                  ? 'bg-[#1D3557] text-white shadow-2xs'
                  : 'text-slate-500 hover:text-[#1D3557]'
              }`}
            >
              Riwayat Presensi
            </button>
          </div>
        }
      />

      {/* Render Active View */}
      {activeTab === 'today' ? (
        <AbsensiManagerView
          admin={admin}
          lokasi={lokasi}
          locations={locations}
          classes={classes}
          onSaveClass={submitClassAttendance}
        />
      ) : (
        <AbsensiAdminView
          locations={locations}
          absen={admin ? absen : absen.filter((a) => !lokasi || a.lokasi === lokasi)}
        />
      )}
    </div>
  );
}
