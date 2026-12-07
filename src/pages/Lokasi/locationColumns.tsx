import type { DataTableColumn } from '../../components/ui/DataTable';
import { Button, RoleTag } from '../../components/ui';
import { assetUrl } from '../../lib/api/client';
import type { ServerLocation } from '../../lib/api/types';

export function buildLocationColumns(
  onEdit: (location: ServerLocation) => void,
  onDelete: (location: ServerLocation) => void,
): DataTableColumn<ServerLocation>[] {
  return [
    {
      key: 'name',
      header: 'Nama Kolam Renang',
      width: '34%',
      primary: true,
      render: (location) => {
        const img = assetUrl(location.imageUrl || '');
        return (
          <div className="flex items-center gap-3 min-w-0">
            {img && (
              <img
                src={img}
                alt=""
                className="h-9 w-9 rounded-lg object-cover border border-gray-200 shrink-0"
              />
            )}
            <span className="font-semibold text-[#1D3557] text-sm truncate">
              {location.name}
            </span>
          </div>
        );
      },
    },
    {
      key: 'category',
      header: 'Kategori',
      width: '20%',
      render: (location) => (
        <RoleTag role={location.category}>
          {location.category || 'Mitra Standar'}
        </RoleTag>
      ),
    },
    {
      key: 'mapUrl',
      header: 'Peta / Koordinat',
      width: '24%',
      render: (location) => {
        const isSafeUrl = Boolean(
          location.mapUrl && /^https?:\/\//i.test(location.mapUrl.trim()),
        );
        return isSafeUrl ? (
          <a
            href={location.mapUrl!}
            target="_blank"
            rel="noopener noreferrer"
            title={location.mapUrl!}
            className="text-xs font-semibold text-[#0077B6] hover:underline"
          >
            Buka Google Maps
          </a>
        ) : (
          <span className="text-xs text-slate-400">-</span>
        );
      },
    },
    {
      key: 'aksi',
      header: 'Aksi',
      width: '22%',
      asActions: true,
      render: (location) => (
        <div className="flex items-center gap-1.5">
          <Button variant="ghost" size="sm" onClick={() => onEdit(location)}>
            Edit
          </Button>
          <Button variant="danger" size="sm" onClick={() => onDelete(location)}>
            Hapus
          </Button>
        </div>
      ),
    },
  ];
}
