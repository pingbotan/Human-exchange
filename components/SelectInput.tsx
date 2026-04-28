type SelectInputProps = {
  label: string;
  name: string;
  options: readonly string[];
  hint?: string;
  placeholder?: string;
} & Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "name">;

export function SelectInput({
  label,
  name,
  options,
  hint,
  placeholder = "Select one",
  defaultValue = "",
  ...rest
}: SelectInputProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-zinc-300">{label}</span>
      <select
        name={name}
        defaultValue={defaultValue}
        className="w-full appearance-none rounded-md border border-zinc-800 bg-zinc-950 px-4 py-3 pr-10 text-zinc-100 focus:border-zinc-400 focus:outline-none focus:ring-0 transition-colors bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23a1a1aa%22 stroke-width=%222%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><polyline points=%226 9 12 15 18 9%22/></svg>')] bg-[right_1rem_center] bg-no-repeat"
        {...rest}
      >
        <option value="" disabled className="text-zinc-600">
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-zinc-950 text-zinc-100">
            {opt}
          </option>
        ))}
      </select>
      {hint && <span className="mt-2 block text-xs text-zinc-500">{hint}</span>}
    </label>
  );
}
