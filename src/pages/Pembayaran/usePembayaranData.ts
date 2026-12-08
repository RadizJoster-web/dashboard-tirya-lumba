import { useCallback, useState } from 'react';
import { toast } from 'sonner';
import { apiGet, apiSend } from '../../lib/api/client';
import { useResource } from '../../lib/api/cache';
import type { PaymentChannelPayload, ServerPaymentChannel } from './types';

const fetchAllChannels = (): Promise<ServerPaymentChannel[]> =>
  apiGet<ServerPaymentChannel[]>('/payment-methods/manage');

export function usePembayaranData() {
  const { data, loading, reload } = useResource(
    '/payment-methods/manage',
    fetchAllChannels,
  );
  const [saving, setSaving] = useState(false);

  const channels = data ?? [];

  const saveChannel = useCallback(
    async (payload: PaymentChannelPayload, editId?: string) => {
      setSaving(true);
      try {
        if (editId) {
          await apiSend(`/payment-methods/${editId}`, 'PUT', payload);
          toast.success('Metode pembayaran berhasil diperbarui.');
        } else {
          await apiSend('/payment-methods', 'POST', payload);
          toast.success('Metode pembayaran berhasil ditambahkan.');
        }
        await reload();
        return true;
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Gagal menyimpan metode pembayaran.');
        return false;
      } finally {
        setSaving(false);
      }
    },
    [reload],
  );

  const toggleActive = useCallback(
    async (item: ServerPaymentChannel) => {
      setSaving(true);
      try {
        await apiSend(`/payment-methods/${item.id}`, 'PUT', {
          category: item.category,
          name: item.name,
          accountNumber: item.accountNumber ?? null,
          accountHolder: item.accountHolder ?? null,
          qrImageUrl: item.qrImageUrl ?? null,
          instructions: item.instructions ?? null,
          isActive: !item.isActive,
        });
        toast.success(`${item.name} ${!item.isActive ? 'diaktifkan' : 'dinonaktifkan'}.`);
        await reload();
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Gagal mengubah status.');
      } finally {
        setSaving(false);
      }
    },
    [reload],
  );

  const deleteChannel = useCallback(
    async (id: string) => {
      setSaving(true);
      try {
        await apiSend(`/payment-methods/${id}`, 'DELETE');
        toast.success('Metode pembayaran berhasil dihapus.');
        await reload();
        return true;
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Gagal menghapus metode pembayaran.');
        return false;
      } finally {
        setSaving(false);
      }
    },
    [reload],
  );

  return { channels, loading, saving, saveChannel, toggleActive, deleteChannel };
}
