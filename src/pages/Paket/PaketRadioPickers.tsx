import { AGE_CATEGORIES, PACKAGE_TYPES, type AgeCategory } from './paketHelpers';

interface PaketRadioPickersProps {
  type: string;
  onTypeChange: (value: string) => void;
  ageCategory: AgeCategory;
  onAgeCategoryChange: (value: AgeCategory) => void;
}

export default function PaketRadioPickers({
  type,
  onTypeChange,
  ageCategory,
  onAgeCategoryChange,
}: PaketRadioPickersProps) {
  return (
    <>
      <fieldset>
        <legend className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Jenis Paket Kursus *
        </legend>
        <div className="mt-1.5 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {PACKAGE_TYPES.map((item) => {
            const checked = type === item.value;
            return (
              <label
                key={item.value}
                className={`relative flex flex-col rounded-xl border p-2.5 cursor-pointer transition-all ${
                  checked
                    ? 'border-[#0077B6] bg-[#E0FBFC]/45 ring-2 ring-[#00B4D8]/25'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="packageType"
                  value={item.value}
                  checked={checked}
                  onChange={() => onTypeChange(item.value)}
                  className="sr-only"
                />
                <span className="text-xs font-bold text-[#1D3557]">{item.label}</span>
                <span className="text-[10px] text-slate-500 mt-0.5">{item.hint}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Kategori Usia Peserta *
        </legend>
        <div className="mt-1.5 grid grid-cols-3 gap-2">
          {AGE_CATEGORIES.map((cat) => {
            const checked = ageCategory === cat.value;
            return (
              <label
                key={cat.value}
                className={`flex items-center justify-center rounded-xl border px-3 py-2 text-center text-xs font-semibold cursor-pointer transition-all ${
                  checked
                    ? 'border-[#0077B6] bg-[#E0FBFC]/45 text-[#0077B6] ring-2 ring-[#00B4D8]/25'
                    : 'border-gray-200 bg-white text-slate-600 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="ageCategory"
                  value={cat.value}
                  checked={checked}
                  onChange={() => onAgeCategoryChange(cat.value)}
                  className="sr-only"
                />
                {cat.label}
              </label>
            );
          })}
        </div>
      </fieldset>
    </>
  );
}
