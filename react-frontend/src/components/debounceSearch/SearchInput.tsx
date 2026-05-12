type Props = {
  value: string;
  onChange: (next: string) => void;
};

const SearchInput = ({ value, onChange }: Props) => {
  return (
    <div className="w-full max-w-xl">
      <label
        htmlFor="search"
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        Search people
      </label>
      <input
        id="search"
        type="search"
        name="search"
        value={value}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-[#A43B2C] focus:ring-4 focus:ring-[#A43B2C]/10"
        placeholder="Search by email or name"
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
};

export default SearchInput;
