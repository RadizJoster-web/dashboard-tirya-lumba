import { CreditCard, QrCode } from 'lucide-react';
import { Button } from '../../components/ui';
import { assetUrl } from '../../lib/api/client';
import type { ServerPaymentChannel } from './types';

interface Props {
  item: ServerPaymentChannel;
  saving: boolean;
  onEdit: (item: ServerPaymentChannel) => void;
  onToggle: (item: ServerPaymentChannel) => void;
  onDelete: (item: ServerPaymentChannel) => void;
}

export default function PaymentChannelCard({ item, saving, onEdit, onToggle, onDelete }: Props) {
  const qrPreview = item.qrImageUrl ? assetUrl(item.qrImageUrl) : null;
  const isDigital = item.category === 'DIGITAL';

  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-4 shadow-2xs flex flex-col justify-between gap-3.5">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#E0FBFC] text-[#0077B6] shrink-0">
              {isDigital ? <QrCode size={16} /> : <CreditCard size={16} />}
            </span>
            <div className="min-w-0">
              <h4 className="font-display text-sm font-bold text-[#1D3557] truncate">{item.name}</h4>
              <span className="text-[11px] text-slate-400">
                {isDigital ? 'Uang Digital / QRIS' : 'Transfer Bank'}
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={() => onToggle(item)}
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold cursor-pointer transition-colors ${
              item.isActive
                ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}
          >
            {item.isActive ? 'Aktif' : 'Nonaktif'}
          </button>
        </div>

        {qrPreview && (
          <div className="flex justify-center rounded-xl border border-gray-100 bg-slate-50/70 p-2.5">
            <img src={qrPreview} alt={`QR ${item.name}`} className="h-28 w-28 object-contain rounded-lg bg-white p-1 border border-gray-100" />
          </div>
        )}

        {(item.accountNumber || item.accountHolder) && (
          <div className="rounded-xl bg-slate-50 p-3 text-xs space-y-0.5">
            {item.accountNumber && (
              <p className="font-display font-bold text-sm text-[#0077B6] tabular-nums tracking-wide">
                {item.accountNumber}
              </p>
            )}
            {item.accountHolder && (
              <p className="text-slate-600 font-medium">a.n. {item.accountHolder}</p>
            )}
          </div>
        )}

        {item.instructions && (
          <p className="text-[11px] text-slate-500 leading-relaxed">{item.instructions}</p>
        )}
      </div>

      <div className="flex items-center justify-end gap-1.5 pt-2.5 border-t border-gray-100">
        <Button variant="ghost" size="sm" disabled={saving} onClick={() => onEdit(item)}>
          Edit
        </Button>
        <Button
          variant="secondary"
          size="sm"
          disabled={saving}
          onClick={() => onDelete(item)}
          className="text-rose-600 hover:bg-rose-50 hover:border-rose-200"
        >
          Hapus
        </Button>
      </div>
    </article>
  );
}
