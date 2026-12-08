import React, { useEffect, useState } from 'react';
import { apiGet } from '../../lib/api/client';
import type { ServerRegistrationDetail } from '../../lib/api/types';
import { PendaftaranScheduleTable } from './PendaftaranScheduleTable';

interface SessionRef {
  dayOfWeek: string;
  sessionName: string;
  startTime: string;
  endTime: string;
}

const DAYS_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

export const PendaftaranInstructorClassInfo: React.FC<{
  detail: ServerRegistrationDetail;
}> = ({ detail }) => {
  const user = detail.user;
  return (
    <div className="mt-4 space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-slate-50/80 p-3.5 border border-gray-100">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Lisensi &amp; Sertifikasi
          </span>
          <p className="mt-1 font-semibold text-[#1D3557]">
            {user?.instructorProfile?.license || 'Belum ada lisensi dicantumkan'}
          </p>
        </div>
        <div className="rounded-lg bg-slate-50/80 p-3.5 border border-gray-100">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Pengalaman Mengajar
          </span>
          <p className="mt-1 font-semibold text-[#1D3557]">
            {user?.instructorProfile?.experience || 'Belum ada keterangan pengalaman'}
          </p>
        </div>
      </div>

      <div className="rounded-lg bg-slate-50/80 p-3.5 border border-gray-100">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2.5">
          Jadwal Ketersediaan Mengajar ({detail.schedules?.length ?? 0} Sesi)
        </span>
        <PendaftaranScheduleTable schedules={detail.schedules} />
      </div>

      {user?.instructorProfile?.shortBio && (
        <div className="rounded-lg bg-slate-50/80 p-3.5 border border-gray-100">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Bio &amp; Ringkasan Diri
          </span>
          <p className="mt-1 text-xs text-slate-700 leading-relaxed whitespace-pre-line">
            {user.instructorProfile.shortBio}
          </p>
        </div>
      )}
    </div>
  );
};

export const PendaftaranStudentClassInfo: React.FC<{
  detail: ServerRegistrationDetail;
}> = ({ detail }) => {
  const [sessions, setSessions] = useState<SessionRef[]>([]);
  const locId = detail.location?.id;
  const hasFlex = Array.isArray(detail.flexibleSchedules) && detail.flexibleSchedules.length > 0;

  useEffect(() => {
    if (!hasFlex || !locId) return;
    let active = true;
    apiGet<SessionRef[]>(`/sessions?locationId=${locId}`)
      .then((rows) => { if (active) setSessions(rows ?? []); })
      .catch(() => { if (active) setSessions([]); });
    return () => { active = false; };
  }, [hasFlex, locId]);

  const getTime = (dateStr: string, sessionName: string) => {
    const d = new Date(`${dateStr.slice(0, 10)}T00:00:00+07:00`);
    const day = (DAYS_ID[d.getDay()] ?? '').toLowerCase();
    const sess = sessionName.trim().toLowerCase();
    const m = sessions.find((s) => s.dayOfWeek.trim().toLowerCase() === day && s.sessionName.trim().toLowerCase() === sess);
    return m ? ` (${m.startTime.replace(':', '.')}–${m.endTime.replace(':', '.')} WIB)` : '';
  };

  return (
    <div className="mt-4 space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-lg bg-slate-50/80 p-3.5 border border-gray-100">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Lokasi Kolam Renang
          </span>
          <p className="mt-1 font-bold text-[#0077B6]">
            {detail.location?.name
              ? detail.location.name.toLowerCase().startsWith('kolam')
                ? detail.location.name
                : `Kolam Renang ${detail.location.name}`
              : detail.lokasi || '-'}
          </p>
        </div>
        <div className="rounded-lg bg-slate-50/80 p-3.5 border border-gray-100">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Paket Les &amp; Biaya
          </span>
          <p className="mt-1 font-bold text-[#1D3557]">
            {detail.package?.type || 'Paket Les'}
            {detail.package?.ageCategory && detail.package.ageCategory !== 'ALL'
              ? ` (${detail.package.ageCategory === 'ANAK' ? 'Anak' : 'Dewasa'})`
              : ''}{' '}
            —{' '}
            {detail.package?.price
              ? `Rp ${Number(detail.package.price).toLocaleString('id-ID')}`
              : '-'}
          </p>
          {typeof detail.package?.registrationFee === 'number' && detail.package.registrationFee > 0 && (
            <p className="mt-0.5 text-[11px] text-slate-500">
              + Biaya Pendaftaran Murid Baru: Rp {Number(detail.package.registrationFee).toLocaleString('id-ID')}
            </p>
          )}
        </div>
      </div>

      {hasFlex && (
        <div className="rounded-lg bg-sky-50/70 p-3.5 border border-sky-200/70 space-y-2">
          <span className="text-xs font-semibold text-[#0077B6] uppercase tracking-wider block">
            Jadwal Kelas Atlit ({detail.flexibleSchedules!.length} Pertemuan)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {detail.flexibleSchedules!.map((slot, idx) => (
              <div key={`${slot.date}-${slot.sessionName}-${idx}`} className="rounded-md bg-white px-3 py-2 border border-sky-100 text-xs">
                <span className="font-bold text-[#0077B6]">Pertemuan {idx + 1}:</span>{' '}
                <span className="font-semibold text-[#1D3557]">
                  {new Date(slot.date).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
                </span>{' '}
                • {slot.sessionName}
                <span className="text-slate-500">{getTime(slot.date, slot.sessionName)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className={`grid grid-cols-1 gap-4 ${hasFlex ? '' : 'sm:grid-cols-2'}`}>
        {!hasFlex && (
          <div className="rounded-lg bg-slate-50/80 p-3.5 border border-gray-100">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
              Rencana Pertemuan Pertama
            </span>
            <p className="mt-1 font-semibold text-[#1D3557] text-xs">
              {detail.firstMeetDate
                ? new Date(detail.firstMeetDate).toLocaleDateString('id-ID', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })
                : '-'}{' '}
              • {detail.firstMeetSession || '-'}
            </p>
          </div>
        )}
        <div className="rounded-lg bg-slate-50/80 p-3.5 border border-gray-100">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Pelatih yang Dipilih
          </span>
          <p className="mt-1 font-semibold text-[#1D3557] text-xs">
            {detail.instructor?.fullName || 'Belum ditentukan'}
          </p>
        </div>
      </div>
    </div>
  );
};
