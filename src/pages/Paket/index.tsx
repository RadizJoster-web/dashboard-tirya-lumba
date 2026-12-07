import {
  SkeletonHeader,
  SkeletonPage,
  SkeletonStats,
  SkeletonTable,
} from '../../components/loading';
import PaketHeader from './PaketHeader';
import PaketPoolDetail from './PaketPoolDetail';
import PaketPoolGrid from './PaketPoolGrid';
import PaketToolbar from './PaketToolbar';
import { usePaketData } from './usePaketData';

export default function Paket() {
  const {
    areas,
    locations,
    filteredLocations,
    stats,
    loading,
    refreshing,
    selectedLocation,
    searchQuery,
    setSearchQuery,
    areaFilter,
    setAreaFilter,
    configFilter,
    setConfigFilter,
    saving,
    selectLocation,
    clearSelection,
    reloadAll,
    savePackage,
    deletePackage,
    saveTicketInfo,
  } = usePaketData();

  if (loading && locations.length === 0) {
    return (
      <SkeletonPage label="Memuat katalog harga dan paket kursus">
        <SkeletonHeader />
        <SkeletonStats count={4} />
        <SkeletonTable rows={4} cols={3} />
      </SkeletonPage>
    );
  }

  const hasActiveFilters =
    searchQuery.trim().length > 0 || areaFilter !== 'ALL' || configFilter !== 'ALL';

  function resetFilters() {
    setSearchQuery('');
    setAreaFilter('ALL');
    setConfigFilter('ALL');
  }

  function handleSelectPool(id: string) {
    selectLocation(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="space-y-5 pb-12">
      <PaketHeader
        stats={stats}
        showStats={!selectedLocation}
        refreshing={refreshing}
        onRefresh={() => void reloadAll()}
      />

      {selectedLocation ? (
        <PaketPoolDetail
          location={selectedLocation}
          allLocations={locations}
          saving={saving}
          onBack={clearSelection}
          onSwitchPool={handleSelectPool}
          onSavePackage={savePackage}
          onDeletePackage={deletePackage}
          onSaveTicketInfo={saveTicketInfo}
        />
      ) : (
        <div className="space-y-4">
          <PaketToolbar
            areas={areas}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            areaFilter={areaFilter}
            onAreaFilterChange={setAreaFilter}
            configFilter={configFilter}
            onConfigFilterChange={setConfigFilter}
            counts={{
              all: stats.totalPools,
              configured: stats.configuredPools,
              empty: stats.emptyPools,
            }}
          />
          <PaketPoolGrid
            locations={filteredLocations}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={resetFilters}
            onSelectPool={handleSelectPool}
          />
        </div>
      )}
    </div>
  );
}
