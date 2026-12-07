import { useCallback, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { apiGet, apiSend } from '../../lib/api/client';
import { useResource } from '../../lib/api/cache';
import type { ServerArea, ServerLocation, ServerPackage } from '../../lib/api/types';
import { sortPackages, type AgeCategory, type ConfigFilter } from './paketHelpers';

export interface PackagePayload {
  locationId: string;
  type: string;
  ageCategory: AgeCategory;
  price: number;
  registrationFee: number;
  sessionCount: number;
  description?: string | null;
}

export interface EnrichedPoolLocation extends ServerLocation {
  resolvedAreaName: string;
  packages: ServerPackage[];
}

const fetchLocations = (): Promise<ServerLocation[]> => apiGet<ServerLocation[]>('/locations');
const fetchAllPackages = (): Promise<ServerPackage[]> => apiGet<ServerPackage[]>('/packages');
const fetchAreas = (): Promise<ServerArea[]> => apiGet<ServerArea[]>('/areas');

export function usePaketData() {
  const { data: locData, loading: locLoading, reload: reloadLocations } = useResource('/locations', fetchLocations);
  const { data: pkgData, loading: pkgLoading, reload: reloadPackages } = useResource('/packages', fetchAllPackages);
  const { data: areaData, reload: reloadAreas } = useResource('/areas', fetchAreas);

  const areas = useMemo(() => areaData ?? [], [areaData]);
  const allPackages = useMemo(() => pkgData ?? [], [pkgData]);

  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [areaFilter, setAreaFilter] = useState('ALL');
  const [configFilter, setConfigFilter] = useState<ConfigFilter>('ALL');
  const [saving, setSaving] = useState(false);

  const areaMap = useMemo(() => new Map(areas.map((a) => [a.id, a.name])), [areas]);

  const enrichedLocations = useMemo<EnrichedPoolLocation[]>(() => {
    const raw = locData ?? [];
    return raw.map((loc) => ({
      ...loc,
      resolvedAreaName: loc.areaName || (loc.areaId ? areaMap.get(loc.areaId) : '') || 'Wilayah Umum',
      packages: sortPackages(allPackages.filter((p) => p.locationId === loc.id)),
    }));
  }, [locData, areaMap, allPackages]);

  const stats = useMemo(() => {
    const configured = enrichedLocations.filter((l) => l.packages.length > 0).length;
    return {
      totalPools: enrichedLocations.length,
      configuredPools: configured,
      emptyPools: enrichedLocations.length - configured,
      totalPackages: allPackages.length,
    };
  }, [enrichedLocations, allPackages.length]);

  const filteredLocations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedLocations.filter((loc) => {
      if (areaFilter !== 'ALL' && loc.areaId !== areaFilter) return false;
      if (configFilter === 'CONFIGURED' && loc.packages.length === 0) return false;
      if (configFilter === 'EMPTY' && loc.packages.length > 0) return false;
      if (!q) return true;
      const pkgMatch = loc.packages.some((p) => p.type.toLowerCase().includes(q));
      return (
        loc.name.toLowerCase().includes(q) ||
        loc.resolvedAreaName.toLowerCase().includes(q) ||
        (loc.ticketInfo ?? '').toLowerCase().includes(q) ||
        pkgMatch
      );
    });
  }, [enrichedLocations, areaFilter, configFilter, searchQuery]);

  const selectedLocation = useMemo(
    () => enrichedLocations.find((l) => l.id === selectedLocationId) ?? null,
    [enrichedLocations, selectedLocationId],
  );

  const reloadAll = useCallback(async () => {
    await Promise.all([reloadLocations(), reloadPackages(), reloadAreas()]);
  }, [reloadLocations, reloadPackages, reloadAreas]);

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

  const activeAreas = useMemo(
    () => areas.filter((a) => enrichedLocations.some((l) => l.areaId === a.id)),
    [areas, enrichedLocations],
  );

  return {
    areas: activeAreas,
    locations: enrichedLocations,
    filteredLocations,
    stats,
    loading: (locLoading && locData === null) || (pkgLoading && pkgData === null),
    refreshing: locLoading || pkgLoading,
    selectedLocation,
    searchQuery,
    setSearchQuery,
    areaFilter,
    setAreaFilter,
    configFilter,
    setConfigFilter,
    saving,
    selectLocation: setSelectedLocationId,
    clearSelection: () => setSelectedLocationId(null),
    reloadAll,
    savePackage,
    deletePackage,
    saveTicketInfo,
  };
}
