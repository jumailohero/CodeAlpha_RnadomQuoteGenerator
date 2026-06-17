import { useState, useEffect } from "react";
import { ActiveQuote } from "../types";
import { useQuoteStore } from "../store";
import { 
  Bookmark, 
  Copy, 
  Volume2, 
  VolumeX,
  Eye,
  EyeOff,
  Check,
  CornerDownRight
} from "lucide-react";

interface MainQuoteCardProps {
  activeQuote: ActiveQuote | null;
}

export function MainQuoteCard({ activeQuote }: MainQuoteCardProps) {
  const [showExplanation, setShowExplanation] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleFavorite = useQuoteStore((state) => state.toggleFavorite);
  const favorites = useQuoteStore((state) => state.favorites);
  const isLoading = useQuoteStore((state) => state.isLoading);
  const setToast = useQuoteStore((state) => state.setToast);

  const quote = activeQuote?.quote;

  const isFavorite = quote ? favorites.some((q) => q.text === quote.text) : false;

  const stopSpeech = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  };

  const startSpeech = () => {
    if (!("speechSynthesis" in window)) {
      setToast("Speech synthesis not supported in this browser");
      return;
    }

    window.speechSynthesis.cancel(); // cancel current speech

    const newUtterance = new SpeechSynthesisUtterance(`"${quote?.text}" by ${quote?.author}`);
    
    // Choose a nice neutral english voice if available
    const voices = window.speechSynthesis.getVoices();
    const premiumVoice = voices.find(v => v.name.includes("Google") && v.lang.startsWith("en")) || 
                         voices.find(v => v.lang.startsWith("en"));
    if (premiumVoice) {
      newUtterance.voice = premiumVoice;
    }

    newUtterance.rate = 0.95; // slightly slower for dramatic elegance
    newUtterance.lang = "en-US";
    
    newUtterance.onend = () => {
      setIsPlaying(false);
    };

    newUtterance.onerror = (e) => {
      console.error("Speech Synthesis error", e);
      setIsPlaying(false);
    };

    setIsPlaying(true);
    window.speechSynthesis.speak(newUtterance);
  };

  const handleSpeechToggle = () => {
    if (isPlaying) {
      stopSpeech();
    } else {
      startSpeech();
    }
  };

  // Cleanup speech on unmount or quote change
  useEffect(() => {
    stopSpeech();
    setShowExplanation(false);
    setCopied(false);
    return () => {
      stopSpeech();
    };
  }, [quote]);

  if (isLoading) {
    return (
      <div className="w-full max-w-2xl bg-white border border-warm-100 rounded-2xl p-8 sm:p-12 shadow-md flex flex-col items-center justify-center min-h-[350px]" id="quote-card-loading">
        <div className="w-12 h-12 border-2 border-warm-900 border-t-transparent rounded-full animate-spin mb-4" />
        <span className="text-xs font-mono uppercase tracking-widest text-warm-500 animate-pulse">
          Selecting wisdom...
        </span>
      </div>
    );
  }

  if (!quote) {
    return (
      <div className="w-full max-w-2xl bg-white border border-warm-100 rounded-2xl p-8 sm:p-12 shadow-md flex flex-col items-center justify-center text-center min-h-[350px]" id="quote-card-empty">
        <p className="font-serif text-warm-500 text-lg mb-6">
          "The blank canvas is the threshold of everything beautiful."
        </p>
        <span className="text-xs font-mono uppercase text-warm-400">
          No Quote Loaded
        </span>
      </div>
    );
  }

  const handleCopy = () => {
    const fullText = `"${quote.text}" — ${quote.author}`;
    navigator.clipboard.writeText(fullText).then(() => {
      setCopied(true);
      setToast("Copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    }).catch(err => {
      console.error("Failed to copy text: ", err);
    });
  };

  return (
    <div className="w-full max-w-2xl bg-white border border-warm-100 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col relative overflow-hidden" id="quote-card-container">
      
      {/* Decorative large quotes mark in background */}
      <span className="absolute -top-12 -left-4 font-serif text-[180px] leading-none text-warm-100 select-none pointer-events-none opacity-40">
        “
      </span>

      {/* Quote Card Header Info */}
      <div className="flex items-center justify-between px-6 sm:px-8 pt-6 z-10">
        {/* Category Pill */}
        <span className="px-3 py-1 bg-warm-100 text-warm-700 text-[10px] font-mono tracking-wider uppercase rounded-full">
          {quote.category}
        </span>
      </div>

      {/* Main Quote Text Body */}
      <div className="px-6 sm:px-12 py-10 flex-grow z-10">
        <blockquote className="space-y-6">
          <p className="font-serif italic leading-relaxed text-2xl sm:text-3xl text-warm-900 tracking-wide select-text">
            "{quote.text}"
          </p>
          <div className="flex justify-end items-center mr-2">
            <cite className="font-sans text-sm sm:text-base font-semibold text-warm-600 not-italic select-text flex items-center gap-2">
              <span className="w-6 h-[1.5px] bg-warm-200 inline-block"></span>
              {quote.author}
            </cite>
          </div>
        </blockquote>
      </div>

      {/* Quote Explanation / Deeper Meaning Section */}
      {quote.explanation && (
        <div className="px-6 sm:px-12 border-t border-warm-100/60 bg-warm-50/20 py-4 transition-all">
          <button
            onClick={() => setShowExplanation(!showExplanation)}
            className="flex items-center gap-2 text-xs font-mono text-warm-500 hover:text-warm-900 transition-colors uppercase tracking-wider cursor-pointer font-medium"
            id="btn-toggle-meaning"
          >
            {showExplanation ? (
              <>
                <EyeOff className="w-3.5 h-3.5 text-warm-400" />
                <span>Hide Content Insight</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 text-warm-400 animate-pulse" />
                <span>Reveal Content Insight</span>
              </>
            )}
          </button>

          {showExplanation && (
            <div className="mt-3 text-sm text-warm-700 leading-relaxed font-sans bg-white border border-warm-100 p-4 rounded-xl flex gap-3 shadow-sm animate-font-fade">
              <CornerDownRight className="w-4 h-4 text-warm-400 flex-shrink-0 mt-1" />
              <p>{quote.explanation}</p>
            </div>
          )}
        </div>
      )}

      {/* Bottom Toolbelt Control Actions */}
      <div className="border-t border-warm-100 flex items-center justify-between px-6 py-4 bg-warm-50/50 z-10 rounded-b-2xl" id="quote-card-footer">
        
        {/* Interaction block (Read, Copy) */}
        <div className="flex items-center gap-2">
          {/* Read aloud toggle */}
          <button
            onClick={handleSpeechToggle}
            className={`p-2.5 rounded-lg border transition-all cursor-pointer ${
              isPlaying 
                ? "bg-warm-900 border-warm-900 text-warm-50 shadow-sm" 
                : "bg-white border-warm-100 text-warm-600 hover:text-warm-900 hover:border-warm-300"
            }`}
            title={isPlaying ? "Mute playback" : "Read quote aloud"}
            id="btn-speak"
          >
            {isPlaying ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Copy to clipboard */}
          <button
            onClick={handleCopy}
            className={`p-2.5 rounded-lg border transition-all cursor-pointer flex items-center justify-center ${
              copied 
                ? "bg-emerald-50 border-emerald-200 text-emerald-700 w-[38px] h-[38px]" 
                : "bg-white border-warm-100 text-warm-600 hover:text-warm-900 hover:border-warm-300"
            }`}
            title="Copy quote and author"
            id="btn-copy"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {/* Favorite bookmark toggle */}
        <button
          onClick={() => toggleFavorite(quote)}
          className={`px-4 py-2 rounded-lg border text-xs font-medium cursor-pointer transition-all flex items-center gap-2 ${
            isFavorite
              ? "bg-warm-900 border-warm-900 text-warm-50 shadow-sm"
              : "bg-white border-warm-100 text-warm-600 hover:text-warm-900 hover:border-warm-300"
          }`}
          title={isFavorite ? "Remove from my collections" : "Save to my collections"}
          id="btn-favorite"
        >
          <Bookmark className={`w-3.5 h-3.5 ${isFavorite ? "fill-warm-50" : ""}`} />
          <span>{isFavorite ? "Collected" : "Bookmark"}</span>
        </button>

      </div>
    </div>
  );
}
