import { useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { PengelolaLoading } from '../../components/loading';
import { Button, Card, DataTable, PageHeader } from '../../components/ui';
import type { DataTableColumn } from '../../components/ui/DataTable';
import { assetUrl } from '../../lib/api/client';
import { initials } from '../../lib/format';
import type { ServerPoolManager } from '../../lib/api/types';
import PengelolaDetailModal from './PengelolaDetailModal';
import PengelolaFormModal, { type PengelolaFormState } from './PengelolaFormModal';
import PengelolaDeleteModal from './PengelolaDeleteModal';
import { usePengelolaData } from './usePengelolaData';

export default function Pengelola() {
  const [detailId, setDetailId] = useState<string | null>(null);
  const [formState, setFormState] = useState<PengelolaFormState>(null);
  const [deleteTarget, setDeleteTarget] = useState<ServerPoolManager | null>(null);

  const {
    rows,
    locations,
    locationName,
    saving,
    isLoading,
    error,
    reload,
    addManager,
    updateManager,
    deleteManager,
  } = usePengelolaData();

  if (isLoading) return <PengelolaLoading />;

  const detail = detailId ? rows.find((r) => r.id === detailId) ?? null : null;

  const columns: DataTableColumn<ServerPoolManager>[] = [
    {
      key: 'fullName',
      header: 'Pengelola',
      width: '34%',
      primary: true,
      render: (row) => {
        const avatar = assetUrl(row.profilePictureUrl ?? undefined);
        return (
          <div className="flex items-center gap-3 min-w-0">
            {avatar ? (
              <img
                src={avatar}
                alt={row.fullName}
                className="h-9 w-9 rounded-full object-cover border border-gray-200 shrink-0"
              />
            ) : (
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#0077B6] to-[#00B4D8] font-display text-xs font-bold text-white">
                {initials(row.fullName)}
              </span>
            )}
            <span className="font-semibold text-[#1D3557] truncate">{row.fullName}</span>
          </div>
        );
      },
    },
    {
      key: 'phone',
      header: 'No. HP (Login)',
      width: '20%',
      render: (row) => row.phone || '-',
    },
    {
      key: 'locationId',
      header: 'Kolam Dikelola',
      width: '24%',
      render: (row) =>
        row.location?.name ?? (row.locationId ? locationName.get(row.locationId) ?? '-' : '-'),
    },
  ];

  async function handleFormSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formState) return;
    const fd = new FormData(e.currentTarget);
    const fullName = String(fd.get('fullName') ?? '').trim();
    const phone = String(fd.get('phone') ?? '').trim();
    const password = String(fd.get('password') ?? '').trim();
    const locationId = String(fd.get('locationId') ?? '').trim();
    const profilePictureUrl = String(fd.get('profilePictureUrl') ?? '').trim() || null;

    const ok =
      formState.kind === 'add'
        ? await addManager({ fullName, phone, password, locationId, profilePictureUrl, isActive: true })
        : await updateManager(formState.row.id, {
            fullName,
            phone,
            locationId,
            profilePictureUrl,
            ...(password ? { password } : {}),
          });
    if (ok) setFormState(null);
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Pengelola Kolam"
        subtitle="Kelola akun pengelola (login menggunakan No. HP & Password) dan kolam renang tugasnya"
        actions={
          <Button onClick={() => setFormState({ kind: 'add' })}>
            <Plus size={16} /> Tambah
          </Button>
        }
      />

      {error && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <span>Gagal memuat data pengelola: {error}</span>
          <Button variant="ghost" size="sm" onClick={() => void reload()}>
            Coba lagi
          </Button>
        </div>
      )}

      <Card bodyClassName="p-0">
        <DataTable
          columns={columns}
          rows={rows}
          rowKey={(r) => r.id}
          actionsWidth="22%"
          emptyText="Belum ada data pengelola kolam."
          actions={(row) => (
            <div className="flex items-center justify-end gap-1.5">
              <Button variant="ghost" size="sm" onClick={() => setDetailId(row.id)}>
                Detail
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setFormState({ kind: 'edit', row })}>
                <Pencil size={14} />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setDeleteTarget(row)}>
                <Trash2 size={14} className="text-rose-600" />
              </Button>
            </div>
          )}
        />
      </Card>

      <PengelolaFormModal form={formState} locations={locations} saving={saving} onClose={() => setFormState(null)} onSubmit={(e) => void handleFormSubmit(e)} />
      <PengelolaDetailModal detail={detail} locationName={locationName} onClose={() => setDetailId(null)} />
      <PengelolaDeleteModal target={deleteTarget} saving={saving} onClose={() => setDeleteTarget(null)} onConfirm={() => { if (deleteTarget) void deleteManager(deleteTarget.id).then((ok) => { if (ok) setDeleteTarget(null); }); }} />
    </div>
  );
}
