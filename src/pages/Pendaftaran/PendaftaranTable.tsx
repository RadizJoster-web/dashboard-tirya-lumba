import { useMemo } from 'react';
import DataTable, { type DataTableColumn } from '../../components/ui/DataTable';
import { Button, RoleTag, StatusBadge } from '../../components/ui';
import { assetUrl } from '../../lib/api/client';
import type { ServerRegistration } from '../../lib/api/types';

interface PendaftaranTableProps {
  rows: ServerRegistration[];
  actionLoading?: boolean;
  onDetail: (id: string) => void;
  onApprove?: (id: string) => void;
  onReject?: (target: ServerRegistration) => void;
}

export default function PendaftaranTable({
  rows,
  actionLoading = false,
  onDetail,
  onApprove,
  onReject,
}: PendaftaranTableProps) {
  const columns = useMemo<DataTableColumn<ServerRegistration>[]>(
    () => [
      {
        key: 'name',
        header: 'Pendaftar',
        width: '26%',
        primary: true,
        render: (r) => {
          const photo = assetUrl(r.profilePictureUrl ?? undefined);
          const initial = r.name ? r.name.charAt(0).toUpperCase() : '?';
          return (
            <div className="flex items-center gap-3">
              {photo ? (
                <div className="relative h-9 w-9 shrink-0">
                  <img
                    src={photo}
                    alt={r.name}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const fallback = e.currentTarget.parentElement?.querySelector('.avatar-fallback');
                      if (fallback) (fallback as HTMLElement).style.display = 'grid';
                    }}
                    className="h-9 w-9 rounded-full object-cover border border-gray-200"
                  />
                  <div className="avatar-fallback hidden absolute inset-0 place-items-center rounded-full bg-gradient-to-br from-[#0077B6] to-[#00B4D8] text-xs font-bold text-white shadow-2xs">
                    {initial}
                  </div>
                </div>
              ) : (
                <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#0077B6] to-[#00B4D8] text-xs font-bold text-white shrink-0 shadow-2xs">
                  {initial}
                </div>
              )}
              <div className="min-w-0">
                <span className="block font-semibold text-[#1D3557] truncate text-sm">
                  {r.name}
                </span>
                <span className="block text-xs text-slate-400 truncate">
                  {r.email ?? r.phone ?? 'Tidak ada kontak'}
                </span>
              </div>
            </div>
          );
        },
      },
      {
        key: 'type',
        header: 'Jenis',
        width: '14%',
        render: (r) => (
          <RoleTag role={r.type === 'NEW_INSTRUCTOR' ? 'instructor' : 'student'}>
            {r.type === 'NEW_INSTRUCTOR' ? 'Pelatih Baru' : 'Murid Baru'}
          </RoleTag>
        ),
      },
      {
        key: 'lokasi',
        header: 'Lokasi Kolam',
        width: '19%',
        render: (r) => (
          <span className="text-xs font-medium text-slate-600 line-clamp-2">
            {r.lokasi || 'Belum dipilih'}
          </span>
        ),
      },
      {
        key: 'status',
        header: 'Status Verifikasi',
        width: '17%',
        render: (r) => (
          <div className="space-y-1">
            <StatusBadge status={r.status ?? 'PENDING'} />
            {r.status === 'REJECTED' && r.rejectionReason && (
              <p
                className="text-[11px] text-rose-600 line-clamp-2 max-w-[180px]"
                title={r.rejectionReason}
              >
                {r.rejectionReason}
              </p>
            )}
          </div>
        ),
      },
      {
        key: 'aksi',
        header: 'Aksi',
        width: '24%',
        asActions: true,
        render: (r) => (
          <div className="flex flex-wrap items-center gap-1">
            <Button variant="ghost" size="sm" onClick={() => onDetail(r.id)}>
              Detail
            </Button>
            {r.status === 'PENDING' && onApprove && (
              <Button variant="primary" size="sm" disabled={actionLoading} onClick={() => onApprove(r.id)} title="Setujui pendaftaran" className="hidden 2xl:inline-flex">
                Setujui
              </Button>
            )}
            {r.status === 'PENDING' && onReject && (
              <Button variant="danger" size="sm" disabled={actionLoading} onClick={() => onReject(r)} title="Tolak pendaftaran" className="hidden 2xl:inline-flex">
                Tolak
              </Button>
            )}
          </div>
        ),
      },
    ],
    [onDetail, onApprove, onReject, actionLoading],
  );

  return (
    <DataTable<ServerRegistration>
      columns={columns}
      rows={rows}
      rowKey={(r) => r.id}
      emptyText="Tidak ada antrean pendaftaran yang menunggu persetujuan."
    />
  );
}
