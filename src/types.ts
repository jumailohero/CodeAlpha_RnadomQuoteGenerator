export interface Quote {
  text: string;
  author: string;
  category: string;
  explanation: string;
}

export interface ActiveQuote {
  quote: Quote;
  source: string;
  message?: string;
  error?: string;
}

export interface QuoteStoreState {
  currentQuote: ActiveQuote | null;
  isLoading: boolean;
  category: string;
  favorites: Quote[];
  history: Quote[];
  toastMessage: string | null;
  
  // Actions
  fetchQuote: () => Promise<void>;
  setCategory: (category: string) => void;
  toggleFavorite: (quote: Quote) => void;
  clearHistory: () => void;
  setToast: (msg: string | null) => void;
}
