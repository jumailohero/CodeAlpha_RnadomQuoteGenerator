import { useState } from "react";
import { useQuoteStore } from "../store";
import { Quote, ActiveQuote } from "../types";
import { 
  X, 
  Trash2, 
  Bookmark, 
  History as HistoryIcon,
  ChevronRight,
  Sparkles,
  Inbox
} from "lucide-react";

interface FavoritesSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FavoritesSidebar({ isOpen, onClose }: FavoritesSidebarProps) {
  const [activeTab, setActiveTab] = useState<"favorites" | "history">("favorites");
  
  const favorites = useQuoteStore((state) => state.favorites);
  const history = useQuoteStore((state) => state.history);
  const toggleFavorite = useQuoteStore((state) => state.toggleFavorite);
  const clearHistory = useQuoteStore((state) => state.clearHistory);
  const currentQuote = useQuoteStore((state) => state.currentQuote);
  
  // Custom action to load a saved/historical quote into the main screen
  const loadStoredQuote = (quote: Quote) => {
    // Wrap as ActiveQuote
    const activeQuote: ActiveQuote = {
      quote: quote,
      source: "local-saved-load"
    };
    useQuoteStore.setState({ currentQuote: activeQuote });
    // Toast
    useQuoteStore.getState().setToast(`Loaded: "${quote.author}"`);
    onClose();
  };

  const isCurrentQuote = (text: string) => {
    return currentQuote?.quote.text === text;
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-warm-900/40 backdrop-blur-xs z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar Panel */}
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white border-l border-warm-100 shadow-2xl z-50 transform transition-transform duration-300 ease-out flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        id="sidebar-panel"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-warm-100 bg-warm-50/20">
          <div>
            <h2 className="font-serif text-lg font-bold text-warm-900">Your Archive</h2>
            <p className="text-[10px] font-mono text-warm-500 uppercase tracking-wider">
              Local Library cache
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-1 px-1.5 hover:bg-warm-100 rounded text-warm-500 hover:text-warm-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex border-b border-warm-100 text-xs">
          <button
            onClick={() => setActiveTab("favorites")}
            className={`flex-1 py-3 text-center font-medium font-mono uppercase tracking-wider border-b-2 flex items-center justify-center gap-1.5 transition-all ${
              activeTab === "favorites"
                ? "border-warm-900 text-warm-900 bg-neutral-50/50"
                : "border-transparent text-warm-500 hover:text-warm-900"
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Bookmarks ({favorites.length})</span>
          </button>
          
          <button
            onClick={() => setActiveTab("history")}
            className={`flex-1 py-3 text-center font-medium font-mono uppercase tracking-wider border-b-2 flex items-center justify-center gap-1.5 transition-all ${
              activeTab === "history"
                ? "border-warm-900 text-warm-900 bg-neutral-50/50"
                : "border-transparent text-warm-500 hover:text-warm-900"
            }`}
          >
            <HistoryIcon className="w-3.5 h-3.5" />
            <span>Session History ({history.length})</span>
          </button>
        </div>

        {/* List Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3" id="sidebar-list-content">
          {activeTab === "favorites" ? (
            favorites.length === 0 ? (
              <div className="text-center py-12 px-4 flex flex-col items-center justify-center h-full">
                <div className="p-3 bg-warm-50 text-warm-400 rounded-full mb-3">
                  <Inbox className="w-6 h-6" />
                </div>
                <p className="font-serif text-warm-500 italic text-sm">
                  "No preserved entries in your collections."
                </p>
                <p className="text-[11px] text-warm-400 mt-2 max-w-xs font-sans">
                  Click the bookmark button on any quote to preserve it forever inside this local library container.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {favorites.map((q, idx) => (
                  <div 
                    key={idx}
                    className={`p-4 rounded-xl border transition-all flex flex-col justify-between gap-3 ${
                      isCurrentQuote(q.text)
                        ? "bg-warm-900/5 border-warm-900/35 shadow-xs"
                        : "bg-white border-warm-100 hover:border-warm-300"
                    }`}
                  >
                    <div 
                      className="cursor-pointer group select-text"
                      onClick={() => loadStoredQuote(q)}
                    >
                      <p className="font-serif italic text-warm-800 text-sm leading-relaxed group-hover:text-warm-900">
                        "{q.text}"
                      </p>
                      <div className="flex items-center justify-between mt-2.5">
                        <span className="font-sans text-[11px] font-semibold text-warm-500">
                          — {q.author}
                        </span>
                        <span className="text-[9px] font-mono uppercase bg-neutral-50 px-1.5 py-0.5 rounded border border-neutral-100 text-neutral-500">
                          {q.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex justify-end border-t border-warm-100/50 pt-2.5">
                      <button
                        onClick={() => toggleFavorite(q)}
                        className="text-warm-400 hover:text-red-600 p-1.5 rounded transition-colors"
                        title="Delete from bookmarks"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            // History Tab
            history.length === 0 ? (
              <div className="text-center py-12 px-4 flex flex-col items-center justify-center h-full">
                <div className="p-3 bg-warm-50 text-warm-400 rounded-full mb-3">
                  <HistoryIcon className="w-6 h-6" />
                </div>
                <p className="font-serif text-warm-500 italic text-sm">
                  "The archives of this journey are empty."
                </p>
                <p className="text-[11px] text-warm-400 mt-2 max-w-xs font-sans">
                  Generate new quotes to build your historic track list.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {history.map((q, idx) => (
                  <div 
                    key={idx}
                    onClick={() => loadStoredQuote(q)}
                    className={`p-4 rounded-xl border cursor-pointer hover:border-warm-300 transition-all flex items-start gap-3 justify-between ${
                      isCurrentQuote(q.text)
                        ? "bg-warm-900/5 border-warm-900/35"
                        : "bg-white border-warm-100"
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-serif italic text-warm-800 text-xs leading-relaxed line-clamp-3">
                        "{q.text}"
                      </p>
                      <p className="font-sans text-[10px] font-semibold text-warm-500 mt-2.5">
                        — {q.author}
                      </p>
                    </div>
                    <div className="p-1 px-1.5 hover:bg-warm-50 rounded">
                      <ChevronRight className="w-4 h-4 text-warm-400" />
                    </div>
                  </div>
                ))}

                <button
                  onClick={clearHistory}
                  className="w-full mt-6 py-2 border border-dashed border-red-200 text-red-600 hover:bg-red-50 text-xs font-mono rounded-lg transition-colors cursor-pointer"
                >
                  Clear History Log
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </>
  );
}
