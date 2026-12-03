import Icon from "./Icon";
import { clamp } from "../utils/format";

export default function Stepper({
  id,
  label,
  hint,
  value,
  min,
  max,
  onChange,
  unit,
}) {
  const set = (v) => onChange(clamp(v, min, max));
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-navy-900">
        {label}
      </label>
      {hint && <p className="text-xs text-navy-800/60">{hint}</p>}
      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          onClick={() => set(value - 1)}
          disabled={value <= min}
          aria-label={`Kurangi ${label}`}
          className="grid h-11 w-11 place-items-center rounded-lg border border-navy-900/20 text-navy-900 transition-colors hover:bg-sky-100 disabled:opacity-40"
        >
          <Icon name="minus" className="h-4 w-4" />
        </button>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          onChange={(e) => set(parseInt(e.target.value || min, 10))}
          className="h-11 w-20 rounded-lg border border-navy-900/20 bg-white text-center font-bold text-navy-900"
        />
        <button
          type="button"
          onClick={() => set(value + 1)}
          disabled={value >= max}
          aria-label={`Tambah ${label}`}
          className="grid h-11 w-11 place-items-center rounded-lg border border-navy-900/20 text-navy-900 transition-colors hover:bg-sky-100 disabled:opacity-40"
        >
          <Icon name="plus" className="h-4 w-4" />
        </button>
        {unit && <span className="text-sm text-navy-800/70">{unit}</span>}
      </div>
    </div>
  );
}
