export type TipeAntrean = 'Semua' | 'Murid' | 'Pelatih';
export type StatusAntrean = 'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED';

interface PendaftaranFilterProps {
  isAdmin: boolean;
  tipeAntrean: TipeAntrean;
  onChangeTipe: (tipe: TipeAntrean) => void;
  statusFilter: StatusAntrean;
  onChangeStatus: (status: StatusAntrean) => void;
}

const STATUS_TABS: Array<{ key: StatusAntrean; label: string }> = [
  { key: 'ALL', label: 'Semua Status' },
  { key: 'PENDING', label: 'Menunggu' },
  { key: 'APPROVED', label: 'Disetujui' },
  { key: 'REJECTED', label: 'Ditolak' },
];

export default function PendaftaranFilter({
  isAdmin,
  tipeAntrean,
  onChangeTipe,
  statusFilter,
  onChangeStatus,
}: PendaftaranFilterProps) {
  const tipeTabs: TipeAntrean[] = ['Semua', 'Murid', 'Pelatih'];

  return (
    <div className="anim-enter mb-4 flex flex-wrap items-center gap-3">
      <div className="inline-flex items-center max-w-full overflow-x-auto rounded-full border border-gray-200 bg-white p-1 shadow-2xs scrollbar-none">
        {STATUS_TABS.map((tab) => {
          const isActive = statusFilter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onChangeStatus(tab.key)}
              className={`shrink-0 rounded-full px-3 sm:px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-[#0077B6] text-white shadow-2xs'
                  : 'text-slate-500 hover:text-[#1D3557]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {isAdmin && (
        <div className="inline-flex items-center max-w-full overflow-x-auto rounded-full border border-gray-200 bg-white p-1 shadow-2xs scrollbar-none">
          {tipeTabs.map((tab) => {
            const isActive = tipeAntrean === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onChangeTipe(tab)}
                className={`shrink-0 rounded-full px-3 sm:px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#1D3557] text-white shadow-2xs'
                    : 'text-slate-500 hover:text-[#1D3557]'
                }`}
              >
                {tab === 'Semua' ? 'Semua Pendaftar' : tab === 'Murid' ? 'Murid Baru' : 'Pelatih Baru'}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
