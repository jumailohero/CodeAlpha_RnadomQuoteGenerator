import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// List of curated high-quality quotes
const CURATED_QUOTES = [
  // MOTIVATION
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    category: "Motivation",
    explanation: "True passion drives exceptional performance and deep commitment, transforming everyday efforts into masterpieces."
  },
  {
    text: "Action is the foundational key to all success.",
    author: "Pablo Picasso",
    category: "Motivation",
    explanation: "Ambition and vision have no weight without the actual physical step of starting and maintaining focused practice."
  },
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela",
    category: "Motivation",
    explanation: "The largest hurdles in our minds exist only up to the point of execution, after which they become historic facts."
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
    category: "Motivation",
    explanation: "Having a conviction of success creates the alignment and energy needed to push through difficulties."
  },
  {
    text: "You miss 100% of the shots you don't take.",
    author: "Wayne Gretzky",
    category: "Motivation",
    explanation: "Inaction guarantees a zero percent probability of achievement, while attempting leaves the door open to beautiful outcomes."
  },
  {
    text: "The hard days are what make you stronger.",
    author: "Aly Raisman",
    category: "Motivation",
    explanation: "Character and resilience are forged not in easy moments, but when overcoming the heaviest obstacles."
  },
  {
    text: "Do not wait to strike till the iron is hot; but make it hot by striking.",
    author: "William Butler Yeats",
    category: "Motivation",
    explanation: "Create your own opportunities through active intent and immediate exertion, rather than waiting for perfect conditions."
  },

  // WISDOM
  {
    text: "In the middle of difficulty lies opportunity. The dark sky is what makes the brilliant stars visible.",
    author: "Albert Einstein",
    category: "Wisdom",
    explanation: "Obstacles are not dead ends, but the precise crucible through which new perspectives and pathways are discovered."
  },
  {
    text: "The only true wisdom is in knowing you know nothing.",
    author: "Socrates",
    category: "Wisdom",
    explanation: "True intellect starts with humility and the awareness that the universe is infinitely larger than any single understanding."
  },
  {
    text: "Knowing yourself is the beginning of all wisdom.",
    author: "Aristotle",
    category: "Wisdom",
    explanation: "External mastery is short-lived if you remain blind to your inner motivations, biases, and character flaws."
  },
  {
    text: "We do not receive wisdom; we must discover it for ourselves after a journey.",
    author: "Marcel Proust",
    category: "Wisdom",
    explanation: "Wisdom cannot be inherited or taught directly; it is earned through life's actual trials and reflections."
  },
  {
    text: "The simple things are also the most extraordinary things.",
    author: "Paulo Coelho",
    category: "Wisdom",
    explanation: "We look for complex answers, but the highest truths are usually hidden in straightforward realities we take for granted."
  },
  {
    text: "The journey of a thousand miles begins with one step.",
    author: "Lao Tzu",
    category: "Wisdom",
    explanation: "Great achievements are built incrementally. Focus on taking just the next small, correct action."
  },
  {
    text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
    author: "Aristotle",
    category: "Wisdom",
    explanation: "Consistency and routines define our character far more than occasional grand gestures."
  },

  // HUMOR
  {
    text: "I told the doctor I broke my leg in two places. He told me to stop going to those places.",
    author: "Henny Youngman",
    category: "Humor",
    explanation: "Sometimes the simplest solution to our self-inflicted struggles is to avoid the habits that cause them."
  },
  {
    text: "I am so clever that sometimes I don't understand a single word of what I am saying.",
    author: "Oscar Wilde",
    category: "Humor",
    explanation: "Intellect can twist itself into such convoluted shapes that it loses any real, human communicative value."
  },
  {
    text: "If you think you are too small to make a difference, try sleeping with a mosquito.",
    author: "Dalai Lama",
    category: "Humor",
    explanation: "Impact does not depend purely on size or authority; persistence and focused action are incredibly loud."
  },
  {
    text: "Do not take life too seriously. You will never get out of it alive.",
    author: "Elbert Hubbard",
    category: "Humor",
    explanation: "A reminder that our anxieties are temporary, so we might as well enjoy our short time with grace and humor."
  },
  {
    text: "Common sense is like deodorant. The people who need it most never use it.",
    author: "Unknown",
    category: "Humor",
    explanation: "Wisdom and sensibility are universally beneficial, yet those who lack them often fail to recognize their absence."
  },
  {
    text: "My doctor told me that jogging could add years to my life. I think he was right. I feel ten years older already.",
    author: "Milton Berle",
    category: "Humor",
    explanation: "While physical fitness is healthy, the strain and energy of adaptation can make us acutely aware of time."
  },

  // LOVE
  {
    text: "To love and be loved is to feel the sun from both sides.",
    author: "David Viscott",
    category: "Love",
    explanation: "Genuine connection is reciprocal, radiating warmth that doubles when shared and returned."
  },
  {
    text: "We love because it's the only true adventure.",
    author: "William Shakespeare",
    category: "Love",
    explanation: "Love throws us into vulnerability and unpredictable paths, making it the highest form of human courage."
  },
  {
    text: "There is only one happiness in this life, to love and be loved.",
    author: "George Sand",
    category: "Love",
    explanation: "Beyond all material pursuits, human affection remains the single most meaningful and stabilizing anchor."
  },
  {
    text: "Love does not consist in gazing at each other, but in looking outward together in the same direction.",
    author: "Antoine de Saint-Exupéry",
    category: "Love",
    explanation: "Deep partnership isn't just mutual fascination, but shared values, goals, and parallel support."
  },
  {
    text: "Where there is love there is life.",
    author: "Mahatma Gandhi",
    category: "Love",
    explanation: "An environment of compassion and care is vital for the growth and survival of any human endeavor."
  },
  {
    text: "If I know what love is, it is because of you.",
    author: "Hermann Hesse",
    category: "Love",
    explanation: "Intellectual definitions of affection fade completely compared to the experiential reality of a single true relationship."
  },

  // TECH
  {
    text: "Simplicity is the ultimate sophistication. When you remove everything that is unnecessary, what remains is pure truth.",
    author: "Leonardo da Vinci",
    category: "Tech",
    explanation: "True elegance and impact come from distilling complex problems to their core, elegant essentials."
  },
  {
    text: "The shift from monolithic tools to lightweight modular micro-states is the renaissance of engineering.",
    author: "Unknown Architect",
    category: "Tech",
    explanation: "Complex structures survive by breaking into simpler, independent components that function harmoniously."
  },
  {
    text: "The web is more than a platform. It is a canvas for human consciousness, bound only by our shared curiosity.",
    author: "Tim Berners-Lee (Reflected)",
    category: "Tech",
    explanation: "Technology goes beyond utility; it is a direct extension of our creative spirit and desire to connect."
  },
  {
    text: "Any sufficiently advanced technology is indistinguishable from magic.",
    author: "Arthur C. Clarke",
    category: "Tech",
    explanation: "True innovation expands the boundary of what we consider natural, appearing miraculous to the uninitiated."
  },
  {
    text: "Programs must be written for people to read, and only incidentally for machines to execute.",
    author: "Harold Abelson",
    category: "Tech",
    explanation: "Code is human craftsmanship; clarity and mental models are far more precious than clever machine optimizations."
  },
  {
    text: "The best error message is the one that never shows up because the system works flawlessly.",
    author: "Software Veteran",
    category: "Tech",
    explanation: "Anticipatory design eliminates friction, building deep trust before a failure ever has a chance to happen."
  },

  // INSPIRATIONAL
  {
    text: "The blank canvas is the threshold of everything beautiful.",
    author: "Unknown",
    category: "Inspirational",
    explanation: "The starting point of any creation might feel empty or quiet, but it contains infinite possibilities."
  },
  {
    text: "The beautiful thing about learning is that no one can take it away from you.",
    author: "B.B. King",
    category: "Inspirational",
    explanation: "Knowledge and wisdom acquired in life reside permanently within, forming a secure anchor against any storm."
  },
  {
    text: "The only limit to our realization of tomorrow will be our doubts of today.",
    author: "Franklin D. Roosevelt",
    category: "Inspirational",
    explanation: "The potential of the future is limitless; our own psychological constraints are often the only things holding us back."
  },
  {
    text: "Make each day your masterpiece.",
    author: "John Wooden",
    category: "Inspirational",
    explanation: "Excellence is not a monumental event, but the habit of dedicating yourself fully to the work right in front of you."
  },
  {
    text: "What you do makes a difference, and you have to decide what kind of difference you want to make.",
    author: "Jane Goodall",
    category: "Inspirational",
    explanation: "Every action of ours sends a ripple through the world; we must be intentional about our impact."
  },
  {
    text: "The only person you are destined to become is the person you decide to be.",
    author: "Ralph Waldo Emerson",
    category: "Inspirational",
    explanation: "Destiny is not a pre-drawn line; it is a cumulative reflection of your daily choices and values."
  }
];

// Query quote based on category
app.post("/api/quote", (req, res) => {
  const { category } = req.body;
  
  const filtered = category && category.toLowerCase() !== "any"
    ? CURATED_QUOTES.filter(q => q.category.toLowerCase() === category.toLowerCase())
    : CURATED_QUOTES;
  
  const pool = filtered.length > 0 ? filtered : CURATED_QUOTES;
  const quote = pool[Math.floor(Math.random() * pool.length)];
  
  return res.json({
    quote,
    source: "curated"
  });
});

// Configure Vite or Static Assets
async function setupViteOrStatic() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on virtual host port ${PORT}`);
  });
}

setupViteOrStatic();
