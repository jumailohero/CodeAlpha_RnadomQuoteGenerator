import { useQuoteStore } from "../store";

const CATEGORIES = [
  "any",
  "Motivation",
  "Wisdom",
  "Humor",
  "Love",
  "Tech",
  "Inspirational"
];

export function CategoryControls() {
  const currentCategory = useQuoteStore((state) => state.category);
  const setCategory = useQuoteStore((state) => state.setCategory);
  const fetchQuote = useQuoteStore((state) => state.fetchQuote);
  const isLoading = useQuoteStore((state) => state.isLoading);

  const handleCategorySelect = async (cat: string) => {
    if (isLoading) return;
    setCategory(cat);
    await fetchQuote();
  };

  return (
    <div className="w-full py-4 px-4 bg-warm-50/50 border-b border-warm-100 flex flex-col gap-2 items-center" id="category-bar">
      <span className="text-[10px] font-mono uppercase tracking-widest text-warm-500">
        Filter Creative Direction
      </span>
      <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl">
        {CATEGORIES.map((cat) => {
          const isSelected = currentCategory.toLowerCase() === cat.toLowerCase();
          return (
            <button
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              disabled={isLoading}
              className={`px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all-custom ${
                isSelected
                  ? "bg-warm-900 text-warm-50 shadow-sm"
                  : "bg-white text-warm-500 border border-warm-100 hover:text-warm-900 hover:border-warm-500 hover:shadow-xs"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
              id={`cat-btn-${cat}`}
            >
              {cat === "any" ? "Default Range" : cat}
            </button>
          );
        })}
      </div>
    </div>
  );
}
