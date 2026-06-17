import { create } from "zustand";
import { QuoteStoreState, Quote, ActiveQuote } from "./types";

// Helper to get items from localStorage with error safety
const getLocalStorageItem = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) {
    console.error(`Error reading ${key} from localStorage`, e);
    return defaultValue;
  }
};

// Helper to write items to localStorage with safety
const setLocalStorageItem = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error writing ${key} to localStorage`, e);
  }
};

export const useQuoteStore = create<QuoteStoreState>((set, get) => {
  // Initialize state from local storage safely
  const initialFavorites = getLocalStorageItem<Quote[]>("quote_favorites", []);
  const initialHistory = getLocalStorageItem<Quote[]>("quote_history", []);
  const initialCurrentQuote = getLocalStorageItem<ActiveQuote | null>("quote_current", null);
  const initialCategory = getLocalStorageItem<string>("quote_category", "any");

  return {
    currentQuote: initialCurrentQuote,
    isLoading: false,
    category: initialCategory,
    favorites: initialFavorites,
    history: initialHistory,
    toastMessage: null,

    fetchQuote: async () => {
      set({ isLoading: true });
      try {
        const response = await fetch("/api/quote", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ category: get().category }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data && data.quote) {
          const activeQuote: ActiveQuote = {
            quote: data.quote,
            source: data.source,
          };

          // Update current and prepend to history
          const updatedHistory = [activeQuote.quote, ...get().history.filter(
            q => q.text !== activeQuote.quote.text
          )].slice(0, 50); // limit history count

          set({
            currentQuote: activeQuote,
            history: updatedHistory,
          });

          // Sync to localStorage
          setLocalStorageItem("quote_current", activeQuote);
          setLocalStorageItem("quote_history", updatedHistory);
        }
      } catch (error: any) {
        console.error("Store failed to fetch quote:", error);
        
        const fallbackQuote: Quote = {
          text: "The beautiful thing about learning is that no one can take it away from you.",
          author: "B.B. King",
          category: "Inspirational",
          explanation: "Knowledge and wisdom acquired in life reside permanently within, forming a secure anchor against any storm."
        };
        
        const errorQuote: ActiveQuote = {
          quote: fallbackQuote,
          source: "local-fallback"
        };
        
        set({ currentQuote: errorQuote });
      } finally {
        set({ isLoading: false });
      }
    },

    setCategory: (category: string) => {
      set({ category });
      setLocalStorageItem("quote_category", category);
    },

    toggleFavorite: (quote: Quote) => {
      const { favorites } = get();
      const isAlreadyFav = favorites.some((q) => q.text === quote.text);
      
      let updatedFavorites: Quote[];
      if (isAlreadyFav) {
        updatedFavorites = favorites.filter((q) => q.text !== quote.text);
        get().setToast("Removed from collections");
      } else {
        updatedFavorites = [...favorites, quote];
        get().setToast("Saved to collections");
      }

      set({ favorites: updatedFavorites });
      setLocalStorageItem("quote_favorites", updatedFavorites);
    },

    clearHistory: () => {
      set({ history: [] });
      setLocalStorageItem("quote_history", []);
      get().setToast("History cleared");
    },

    setToast: (toastMessage: string | null) => {
      set({ toastMessage });
      if (toastMessage) {
        setTimeout(() => {
          if (get().toastMessage === toastMessage) {
            set({ toastMessage: null });
          }
        }, 2200);
      }
    },
  };
});
