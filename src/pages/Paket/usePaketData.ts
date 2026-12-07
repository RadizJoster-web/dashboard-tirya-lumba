import { useCallback, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { apiGet, apiSend } from '../../lib/api/client';
import { useResource } from '../../lib/api/cache';
import type { ServerLocation, ServerPackage } from '../../lib/api/types';

export interface PackagePayload {
  locationId: string;
  type: string;
  ageCategory: 'ALL' | 'ANAK' | 'DEWASA';
  price: number;
  registrationFee: number;
  sessionCount: number;
  description?: string | null;
}

const fetchLocations = (): Promise<ServerLocation[]> => apiGet<ServerLocation[]>('/locations');
const fetchAllPackages = (): Promise<ServerPackage[]> => apiGet<ServerPackage[]>('/packages');

export function usePaketData() {
  const { data: locData, loading: locLoading, reload: reloadLocations } = useResource('/locations', fetchLocations);
  const { data: pkgData, loading: pkgLoading, reload: reloadPackages } = useResource('/packages', fetchAllPackages);

  const locations = useMemo(() => locData ?? [], [locData]);
  const allPackages = useMemo(() => pkgData ?? [], [pkgData]);
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const selectedLocation = useMemo(
    () => locations.find((l) => l.id === selectedLocationId) ?? null,
    [locations, selectedLocationId],
  );

  const selectedPackages = useMemo(
    () => allPackages.filter((p) => p.locationId === selectedLocationId),
    [allPackages, selectedLocationId],
  );

  const savePackage = useCallback(async (payload: PackagePayload, editId?: string): Promise<boolean> => {
    setSaving(true);
    try {
      if (editId) {
        await apiSend(`/packages/${editId}`, 'PUT', payload);
        toast.success('Paket kursus berhasil diperbarui.');
      } else {
        await apiSend('/packages', 'POST', payload);
        toast.success('Paket kursus baru berhasil ditambahkan.');
      }
      await reloadPackages();
      return true;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Gagal menyimpan paket.');
      return false;
    } finally {
      setSaving(false);
    }
  }, [reloadPackages]);

  const deletePackage = useCallback(async (id: string): Promise<boolean> => {
    setSaving(true);
    try {
      await apiSend(`/packages/${id}`, 'DELETE');
      toast.success('Paket kursus berhasil dihapus.');
      await reloadPackages();
      return true;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Gagal menghapus paket.');
      return false;
    } finally {
      setSaving(false);
    }
  }, [reloadPackages]);

  const saveTicketInfo = useCallback(async (locationId: string, ticketInfo: string): Promise<boolean> => {
    setSaving(true);
    try {
      await apiSend(`/locations/${locationId}`, 'PUT', { ticketInfo: ticketInfo.trim() || null });
      toast.success('Info tiket masuk & fasilitas kolam diperbarui.');
      await reloadLocations();
      return true;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Gagal menyimpan info kolam.');
      return false;
    } finally {
      setSaving(false);
    }
  }, [reloadLocations]);

  return {
    locations,
    allPackages,
    loading: (locLoading && locData === null) || (pkgLoading && pkgData === null),
    selectedLocationId,
    selectedLocation,
    selectedPackages,
    saving,
    selectLocation: setSelectedLocationId,
    clearSelection: () => setSelectedLocationId(null),
    savePackage,
    deletePackage,
    saveTicketInfo,
  };
}
