import { useEffect, useState } from "react";
import { useQuoteStore } from "./store";
import { Header } from "./components/Header";
import { CategoryControls } from "./components/CategoryControls";
import { MainQuoteCard } from "./components/MainQuoteCard";
import { FavoritesSidebar } from "./components/FavoritesSidebar";
import { 
  Shuffle, 
  Bookmark, 
  MessageSquareQuote
} from "lucide-react";

export default function App() {
  const currentQuote = useQuoteStore((state) => state.currentQuote);
  const isLoading = useQuoteStore((state) => state.isLoading);
  const fetchQuote = useQuoteStore((state) => state.fetchQuote);
  const favorites = useQuoteStore((state) => state.favorites);
  const toastMessage = useQuoteStore((state) => state.toastMessage);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Initial quote fetch on mount
  useEffect(() => {
    if (!currentQuote) {
      fetchQuote();
    }
  }, []);

  return (
    <div className="min-h-screen bg-warm-50 flex flex-col justify-between select-none relative font-sans" id="app-root">
      
      {/* Upper Area */}
      <div>
        <Header />
        <CategoryControls />
      </div>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col items-center justify-center p-6 sm:p-12 max-w-4xl mx-auto w-full" id="app-main-content">
        
        {/* Quote Card Core */}
        <div className="w-full flex justify-center animate-font-fade">
          <MainQuoteCard activeQuote={currentQuote} />
        </div>

        {/* Central Primary Trigger Actions Block */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
          
          {/* New Quote button with beautiful cursor, loading state & icon */}
          <button
            onClick={() => fetchQuote()}
            disabled={isLoading}
            className="w-full sm:w-auto px-8 py-4 bg-warm-900 hover:bg-warm-800 text-warm-50 font-serif font-semibold text-base rounded-xl transition-all shadow-md hover:shadow-lg active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 px-12 cursor-pointer border border-warm-800"
            id="btn-get-quote"
          >
            {isLoading ? (
              <>
                <div className="w-4.5 h-4.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Loading Quote...</span>
              </>
            ) : (
              <>
                <Shuffle className="w-4.5 h-4.5" />
                <span>Next Quote</span>
              </>
            )}
          </button>

          {/* Open Archive Library Button */}
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="w-full sm:w-auto px-6 py-4 bg-white hover:bg-warm-100 border border-warm-100 text-warm-700 font-medium text-sm rounded-xl transition-all hover:shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            id="btn-open-sidebar"
          >
            <Bookmark className="w-4 h-4 text-warm-500" />
            <span>Open Collections</span>
            {favorites.length > 0 && (
              <span className="ml-1 bg-warm-900 text-warm-50 text-[10px] font-mono px-2 py-0.5 rounded-full inline-block font-semibold">
                {favorites.length}
              </span>
            )}
          </button>

        </div>

      </main>

      {/* App Minimal Brand Footer */}
      <footer className="border-t border-warm-100 py-6 text-center text-xs font-mono text-warm-500 uppercase tracking-widest bg-white/40" id="app-footer">
        <div className="flex items-center justify-center gap-1.5 mb-1 text-warm-900">
          <MessageSquareQuote className="w-4 h-4" />
          <span className="font-serif italic font-semibold text-xs tracking-normal">Random Quote Generator</span>
        </div>
        <span>© {new Date().getFullYear()} — Distilled Wisdom & Pure Thought</span>
      </footer>

      {/* Sidebar Archive Component */}
      <FavoritesSidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />

      {/* Slide-Up Minimal Toast alerts */}
      {toastMessage && (
        <div 
          className="fixed bottom-6 right-6 bg-warm-900 text-warm-50 text-xs font-mono px-5 py-3 rounded-lg shadow-xl border border-warm-800 z-50 flex items-center gap-2 animate-font-fade uppercase tracking-wider"
          id="toast-notification"
        >
          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
