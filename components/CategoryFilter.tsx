interface CategoryFilterProps {
  categories: string[];
  selected: string[];
  onToggle: (category: string) => void;
}

export function CategoryFilter({
  categories,
  selected,
  onToggle,
}: CategoryFilterProps) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold text-zinc-900">
        Category
      </legend>

      <ul className="space-y-2">
        {categories.map((category) => (
          <li key={category}>
            <label className="flex cursor-pointer items-center gap-2 text-sm capitalize text-zinc-700">
              <input
                type="checkbox"
                checked={selected.includes(category)}
                onChange={() => onToggle(category)}
                className="size-4 accent-zinc-900"
              />
              {category}
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
