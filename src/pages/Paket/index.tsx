import { RouteLoading } from '../../components/loading';
import PaketHeader from './PaketHeader';
import PaketPoolGrid from './PaketPoolGrid';
import PaketPoolDetail from './PaketPoolDetail';
import { usePaketData } from './usePaketData';

export default function Paket() {
  const {
    locations,
    allPackages,
    loading,
    selectedLocation,
    selectedPackages,
    saving,
    selectLocation,
    clearSelection,
    savePackage,
    deletePackage,
    saveTicketInfo,
  } = usePaketData();

  if (loading) {
    return <RouteLoading />;
  }

  return (
    <div className="space-y-6 pb-10">
      <PaketHeader />

      {selectedLocation ? (
        <PaketPoolDetail
          location={selectedLocation}
          packages={selectedPackages}
          saving={saving}
          onBack={clearSelection}
          onSavePackage={savePackage}
          onDeletePackage={deletePackage}
          onSaveTicketInfo={saveTicketInfo}
        />
      ) : (
        <PaketPoolGrid
          locations={locations}
          allPackages={allPackages}
          onSelectPool={selectLocation}
        />
      )}
    </div>
  );
}
