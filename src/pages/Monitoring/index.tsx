import {
  SkeletonPage,
  SkeletonHeader,
  SkeletonStats,
  SkeletonTable,
} from '../../components/loading';
import { PageHeader } from '../../components/ui';
import { useMonitoringData } from './useMonitoringData';
import { MonitoringGlobalStats } from './MonitoringGlobalStats';
import { PoolCatalogGrid } from './PoolCatalogGrid';
import { PoolDrillDownView } from './PoolDrillDownView';

export default function Monitoring() {
  const {
    loading,
    globalStats,
    pools,
    filteredPools,
    selectedPool,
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
        <SkeletonStats count={4} />
        <SkeletonTable rows={4} cols={3} />
      </SkeletonPage>
    );
  }

  return (
    <div className="space-y-5 pb-12">
      <PageHeader
        title="Monitoring Kuota & Alokasi Pelatih"
        subtitle="Analisis beban kerja pelatih dan jumlah murid untuk mengontrol pembukaan pendaftaran pelatih baru"
      />

      {!selectedPool && (
        <MonitoringGlobalStats
          totalInstructors={globalStats.totalActiveInstructors}
          totalStudents={globalStats.totalActiveStudents}
          totalPools={pools.length}
        />
      )}

      {selectedPool ? (
        <PoolDrillDownView
          pool={selectedPool}
          onBack={() => setSelectedPoolId(null)}
          onToggleCoachStatus={handleToggleCoachStatus}
          isToggling={togglingId === selectedPool.id}
        />
      ) : (
        <PoolCatalogGrid
          pools={filteredPools}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onSelectPool={(id) => {
            setSelectedPoolId(id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}
    </div>
  );
}
