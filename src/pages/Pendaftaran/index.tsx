import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../lib/auth-context';
import { RouteLoading } from '../../components/loading';
import { PageHeader } from '../../components/ui';
import type { ServerRegistration } from '../../lib/api/types';
import PendaftaranFilter, { type StatusAntrean, type TipeAntrean } from './PendaftaranFilter';
import PendaftaranTable from './PendaftaranTable';
import PendaftaranRejectModal from './PendaftaranRejectModal';
import { usePendaftaranData } from './usePendaftaranData';

export default function Pendaftaran() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const admin = user?.role === 'admin';

  const {
    registrations,
    isLoading,
    actionLoading,
    approveRegistration,
    rejectRegistration,
  } = usePendaftaranData();

  const [tipeAntrean, setTipeAntrean] = useState<TipeAntrean>('Semua');
  const [statusFilter, setStatusFilter] = useState<StatusAntrean>('ALL');
  const [rejectTarget, setRejectTarget] = useState<ServerRegistration | null>(null);

  if (isLoading) {
    return <RouteLoading />;
  }

  const scopedRows = registrations.filter((r) => {
    if (!admin) return r.type === 'NEW_STUDENT';
    if (tipeAntrean === 'Murid') return r.type === 'NEW_STUDENT';
    if (tipeAntrean === 'Pelatih') return r.type === 'NEW_INSTRUCTOR';
    return true;
  });

  const filteredRows = scopedRows.filter((r) =>
    statusFilter === 'ALL' ? true : r.status === statusFilter,
  );

  const pendingCount = scopedRows.filter((r) => r.status === 'PENDING').length;
  const rejectedCount = scopedRows.filter((r) => r.status === 'REJECTED').length;

  return (
    <div className="space-y-5 pb-8">
      <PageHeader
        title="Data & Antrean Pendaftaran"
        subtitle={
          admin
            ? 'Tinjau seluruh pendaftaran (menunggu, disetujui, dan ditolak) untuk murid & pelatih'
            : (user?.lokasi ? `Seluruh pendaftaran murid di ${user.lokasi}` : 'Pendaftaran murid di kolam Anda')
        }
        actions={
          <>
            <span className="inline-flex items-center rounded-full bg-[#E0FBFC] px-3 py-1 text-xs font-semibold text-[#0077B6]">
              {pendingCount} Menunggu
            </span>
            {rejectedCount > 0 && (
              <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
                {rejectedCount} Ditolak
              </span>
            )}
          </>
        }
      />

      <PendaftaranFilter
        isAdmin={admin}
        tipeAntrean={tipeAntrean}
        onChangeTipe={setTipeAntrean}
        statusFilter={statusFilter}
        onChangeStatus={setStatusFilter}
      />

      <PendaftaranTable
        rows={filteredRows}
        actionLoading={actionLoading}
        onDetail={(id) => navigate(`/pendaftaran/${id}`)}
        onApprove={(id) => void approveRegistration(id)}
        onReject={(target) => setRejectTarget(target)}
      />

      <PendaftaranRejectModal
        rejectTarget={rejectTarget}
        saving={actionLoading}
        onClose={() => setRejectTarget(null)}
        onConfirmReject={async (alasan) => {
          if (!rejectTarget) return;
          const ok = await rejectRegistration(rejectTarget.id, alasan);
          if (ok) setRejectTarget(null);
        }}
      />
    </div>
  );
}
