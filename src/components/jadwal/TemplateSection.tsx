import type { FormEvent } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '../ui';
import type { SessionTemplate } from './session-templates';

interface TemplateSectionProps {
  templates: SessionTemplate[];
  templateName: string;
  startTime: string;
  nextEnd: string;
  onNameChange: (value: string) => void;
  onStartTimeChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onRemove: (id: string) => void;
}

export default function TemplateSection({
  templates,
  templateName,
  startTime,
  nextEnd,
  onNameChange,
  onStartTimeChange,
  onSubmit,
  onRemove,
}: TemplateSectionProps) {
  return (
    <section className="min-w-0 max-w-full rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-2xs space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-sm font-bold text-[#1D3557]">
          Template Sesi
        </h3>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 tabular-nums">
          {templates.length} Sesi
        </span>
      </div>

      <form onSubmit={onSubmit} className="space-y-2.5">
        <div>
          <label htmlFor="template-session-name" className="sr-only">
            Nama sesi
          </label>
          <input
            id="template-session-name"
            value={templateName}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Nama sesi (mis. Sesi Pagi 1)"
            required
            className="block w-full rounded-xl border border-gray-200 bg-slate-50/60 px-3.5 py-2 text-xs font-medium text-[#1D3557] focus:bg-white focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/25 transition-all"
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="flex-1 min-w-0">
            <label htmlFor="template-start-time" className="sr-only">
              Jam mulai
            </label>
            <input
              id="template-start-time"
              type="time"
              value={startTime}
              onChange={(e) => onStartTimeChange(e.target.value)}
              required
              title="Jam mulai (+1 jam otomatis)"
              className="block w-full rounded-xl border border-gray-200 bg-slate-50/60 px-3 py-2 text-xs font-semibold text-[#1D3557] focus:bg-white focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/25 transition-all tabular-nums"
            />
          </div>

          <span
            title="Jam selesai otomatis (+1 jam)"
            className="shrink-0 rounded-xl border border-gray-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-500 tabular-nums"
          >
            – {nextEnd || '-'}
          </span>

          <Button
            type="submit"
            size="icon"
            aria-label="Tambah Template Sesi"
            title="Tambah Template Sesi"
          >
            <Plus size={16} />
          </Button>
        </div>
      </form>

      {templates.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-200 bg-slate-50/50 p-4 text-center text-xs text-slate-400">
          Belum ada template sesi.
        </div>
      ) : (
        <div className="grid gap-2">
          {templates.map((template) => (
            <div
              key={template.id}
              className="group flex items-center justify-between gap-2 rounded-xl border border-gray-200 bg-slate-50/60 px-3 py-2 text-xs transition-colors hover:bg-white hover:border-[#00B4D8]"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-semibold text-[#1D3557] truncate">
                  {template.name}
                </span>
                <span className="shrink-0 text-[11px] font-medium text-slate-500 tabular-nums">
                  {template.startTime}–{template.endTime}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onRemove(template.id)}
                aria-label={`Hapus ${template.name}`}
                title="Hapus template sesi"
                className="p-1 text-slate-400 hover:text-[#FF6F59] transition-colors cursor-pointer shrink-0 opacity-90 sm:opacity-60 sm:group-hover:opacity-100"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
