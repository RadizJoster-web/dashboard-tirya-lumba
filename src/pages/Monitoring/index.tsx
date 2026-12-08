import {
  SkeletonPage,
  SkeletonHeader,
  SkeletonTable,
} from '../../components/loading';
import { PageHeader } from '../../components/ui';
import { useMonitoringData } from './useMonitoringData';
import { PoolCatalogGrid } from './PoolCatalogGrid';
import { PoolDetailSidebar } from './PoolDetailSidebar';

export default function Monitoring() {
  const {
    loading,
    globalStats,
    pools,
    filteredPools,
    selectedPool,
    selectedPoolId,
    setSelectedPoolId,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    togglingId,
    handleToggleCoachStatus,
  } = useMonitoringData();

  if (loading && pools.length === 0) {
    return (
      <SkeletonPage label="Memuat monitoring kuota kolam">
        <SkeletonHeader />
        <SkeletonTable rows={4} cols={3} />
      </SkeletonPage>
    );
  }

  return (
    <div className="space-y-5 pb-12">
      <PageHeader
        title="Monitoring Kuota & Alokasi Pelatih"
        subtitle={`${pools.length} Kolam · ${globalStats.totalActiveInstructors} Pelatih Aktif · ${globalStats.totalActiveStudents} Murid Aktif`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_500px] xl:grid-cols-[1fr_560px] gap-5 items-start">
        <PoolCatalogGrid
          pools={filteredPools}
          selectedPoolId={selectedPoolId}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onSelectPool={(id) => setSelectedPoolId((prev) => (prev === id ? null : id))}
        />

        <PoolDetailSidebar
          pool={selectedPool}
          onClose={() => setSelectedPoolId(null)}
          onToggleCoachStatus={handleToggleCoachStatus}
          isToggling={togglingId === selectedPool?.id}
        />
      </div>
    </div>
  );
}
