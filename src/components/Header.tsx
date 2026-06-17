import { Quote } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-warm-100 flex items-center justify-between py-6 px-6 sm:px-12 bg-white/70 backdrop-blur-md sticky top-0 z-10" id="header-main">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-warm-900 text-warm-50 rounded-lg shadow-sm">
          <Quote className="w-5 h-5 text-warm-200" />
        </div>
        <div>
          <h1 className="font-serif text-lg font-bold tracking-tight text-warm-900">Random Quote Generator</h1>
          <p className="text-[10px] font-mono uppercase tracking-wider text-warm-500">
            A Treasury of Human Thought
          </p>
        </div>
      </div>
    </header>
  );
}
