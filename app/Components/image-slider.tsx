"use client";
 
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Shuffle } from "lucide-react";
 
const dishes = [
  {
    url: "/dish_images/IMG_0027.webp",
    title: "Savory Delight",
    description: "A delicious homemade dish bursting with flavor and carefully prepared with fresh ingredients.",
  },
  {
    url: "/dish_images/IMG_0243.webp",
    title: "Garden Fresh",
    description: "Fresh and vibrant meal featuring seasonal ingredients that capture the essence of home cooking.",
  },
  {
    url: "/dish_images/IMG_0258.webp",
    title: "Comfort Classic",
    description: "A hearty and satisfying dish that brings warmth and comfort to your dining table.",
  },
  {
    url: "/dish_images/IMG_0269.webp",
    title: "Gourmet Creation",
    description: "An expertly crafted meal that combines traditional techniques with modern presentation.",
  },
  {
    url: "/dish_images/IMG_0295.webp",
    title: "Rustic Charm",
    description: "Simple yet elegant dish that celebrates the beauty of rustic, homestyle cooking.",
  },
  {
    url: "/dish_images/IMG_0340.webp",
    title: "Fusion Feast",
    description: "A creative blend of flavors that brings together the best of different culinary traditions.",
  },
  {
    url: "/dish_images/IMG_0349.webp",
    title: "Healthy Harmony",
    description: "Nutritious and delicious meal that proves healthy eating can be incredibly satisfying.",
  },
  {
    url: "/dish_images/IMG_0392.webp",
    title: "Seasonal Special",
    description: "A dish that celebrates the finest seasonal ingredients at their peak freshness.",
  },
  {
    url: "/dish_images/IMG_0393.webp",
    title: "Family Favorite",
    description: "A beloved recipe passed down through generations, perfect for bringing family together.",
  },
  {
    url: "/dish_images/IMG_0427.webp",
    title: "Artisan Plate",
    description: "Carefully crafted dish that showcases attention to detail and culinary artistry.",
  },
  {
    url: "/dish_images/IMG_0483.webp",
    title: "Bold & Spicy",
    description: "A flavorful adventure that brings heat and excitement to your taste buds.",
  },
  {
    url: "/dish_images/IMG_0485.webp",
    title: "Ocean's Bounty",
    description: "Fresh seafood preparation that captures the essence of coastal dining.",
  },
  {
    url: "/dish_images/IMG_0490.webp",
    title: "Mediterranean Magic",
    description: "Sun-kissed flavors that transport you to the beautiful shores of the Mediterranean.",
  },
  {
    url: "/dish_images/IMG_0538.webp",
    title: "Sweet Indulgence",
    description: "A delightful treat that satisfies your sweet tooth with every perfect bite.",
  },
  {
    url: "/dish_images/IMG_0586.webp",
    title: "Breakfast Bliss",
    description: "The perfect way to start your day with this energizing and delicious morning meal.",
  },
  {
    url: "/dish_images/IMG_0592.webp",
    title: "Exotic Adventure",
    description: "An exciting culinary journey featuring unique spices and international flavors.",
  },
  {
    url: "/dish_images/IMG_0594.webp",
    title: "Comfort Bowl",
    description: "A warming, nourishing bowl that provides comfort and satisfaction in every spoonful.",
  },
  {
    url: "/dish_images/IMG_0625.webp",
    title: "Garden Party",
    description: "Fresh, light, and colorful dish perfect for outdoor dining and summer gatherings.",
  },
  {
    url: "/dish_images/IMG_0626.webp",
    title: "Protein Power",
    description: "A hearty, protein-rich meal that fuels your body and satisfies your hunger.",
  },
  {
    url: "/dish_images/IMG_0646.webp",
    title: "Elegant Evening",
    description: "A sophisticated dish perfect for special occasions and intimate dinner parties.",
  },
  {
    url: "/dish_images/IMG_0648.webp",
    title: "Quick & Easy",
    description: "Simple yet delicious meal that proves you don't need hours to create something amazing.",
  },
  {
    url: "/dish_images/IMG_0654.webp",
    title: "Colorful Creation",
    description: "A vibrant dish that's as beautiful to look at as it is delicious to eat.",
  },
  {
    url: "/dish_images/IMG_0662.webp",
    title: "Hearty Harvest",
    description: "A substantial meal featuring the best of what the season has to offer.",
  },
  {
    url: "/dish_images/IMG_0664.webp",
    title: "Crispy Perfection",
    description: "Perfectly textured dish with a delightful contrast of crispy and tender elements.",
  },
  {
    url: "/dish_images/IMG_0870.webp",
    title: "Weekend Treat",
    description: "A special dish that makes weekends feel extra indulgent and memorable.",
  },
  {
    url: "/dish_images/IMG_0892.webp",
    title: "Smoky Sensation",
    description: "Rich, smoky flavors that add depth and complexity to this satisfying meal.",
  },
  {
    url: "/dish_images/IMG_0908.webp",
    title: "Light & Fresh",
    description: "A refreshing dish that's perfect for when you want something clean and energizing.",
  },
  {
    url: "/dish_images/IMG_0910.webp",
    title: "Creamy Dream",
    description: "Luxuriously creamy dish that provides ultimate comfort and satisfaction.",
  },
  {
    url: "/dish_images/IMG_0916.webp",
    title: "Zesty Zing",
    description: "Bright, citrusy flavors that awaken your palate and energize your senses.",
  },
  {
    url: "/dish_images/IMG_0917.webp",
    title: "Golden Glory",
    description: "Beautifully golden dish that's as visually appealing as it is delicious.",
  },
  {
    url: "/dish_images/IMG_1176.webp",
    title: "Midnight Snack",
    description: "Perfect late-night comfort food that hits all the right spots when cravings strike.",
  },
  {
    url: "/dish_images/IMG_1259.webp",
    title: "Sunday Special",
    description: "A leisurely meal perfect for relaxed Sunday afternoons with loved ones.",
  },
  {
    url: "/dish_images/IMG_1266.webp",
    title: "Festive Flavor",
    description: "A celebratory dish that brings joy and festivity to any special occasion.",
  },
  {
    url: "/dish_images/IMG_1315.webp",
    title: "Homestyle Heaven",
    description: "Classic comfort food that reminds you of the warmth and love of home cooking.",
  },
  {
    url: "/dish_images/IMG_1325.webp",
    title: "Chef's Choice",
    description: "A signature creation that showcases culinary expertise and creative flair.",
  },
  {
    url: "/dish_images/IMG_1334.webp",
    title: "Texture Trio",
    description: "An exciting play on textures that creates a delightful eating experience.",
  },
  {
    url: "/dish_images/IMG_1421.webp",
    title: "Warming Wonder",
    description: "A soul-warming dish that provides comfort during cold days and cozy nights.",
  },
  {
    url: "/dish_images/IMG_1430.webp",
    title: "Fresh & Bright",
    description: "Light, fresh flavors that celebrate the natural taste of quality ingredients.",
  },
  {
    url: "/dish_images/IMG_1446.webp",
    title: "Perfect Portion",
    description: "Ideally portioned meal that satisfies without overwhelming, perfect for any time of day.",
  },
];

// Function to create and play a pleasant button click sound
const playButtonClickSound = () => {
  try {
    // Properly type the webkit audio context
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const audioContext = new AudioContextClass();
    
    // Create a pleasant "pop" sound with multiple tones
    const createTone = (frequency: number, startTime: number, duration: number, volume: number) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(frequency, startTime);
      oscillator.type = 'sine';
      
      // Create a smooth envelope
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(volume, startTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
      
      oscillator.start(startTime);
      oscillator.stop(startTime + duration);
    };
    
    const now = audioContext.currentTime;
    
    // Create a pleasant multi-tone click sound
    createTone(800, now, 0.1, 0.1); // High tone
    createTone(400, now + 0.02, 0.08, 0.15); // Mid tone
    createTone(200, now + 0.04, 0.06, 0.1); // Low tone
    
  } catch (error) {
    // Fallback for browsers that don't support Web Audio API
    console.log('Web Audio API not supported');
  }
};

export default function ImageSlider() {
  const sliderRef = useRef<HTMLUListElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentDishIndex, setCurrentDishIndex] = useState(0);
 
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;
 
    function activate(e: MouseEvent) {
      if (!slider) return;
      const target = e.target as HTMLElement;
      const items = slider.querySelectorAll(".item");
      if (target.closest(".next")) {
        slider.append(items[0]);
        setCurrentDishIndex((prev) => (prev + 1) % dishes.length);
      } else if (target.closest(".prev")) {
        slider.prepend(items[items.length - 1]);
        setCurrentDishIndex((prev) => (prev - 1 + dishes.length) % dishes.length);
      }
    }
 
    document.addEventListener("click", activate);
    return () => document.removeEventListener("click", activate);
  }, []);

  const selectRandomDish = () => {
    if (isAnimating || !sliderRef.current) return;
    
    // Play the button click sound
    playButtonClickSound();
    
    setIsAnimating(true);
    const slider = sliderRef.current;
    const items = Array.from(slider.querySelectorAll(".item")) as HTMLElement[];
    
    // Create a shuffled version of the dishes array
    const shuffledDishes = [...dishes];
    for (let i = shuffledDishes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledDishes[i], shuffledDishes[j]] = [shuffledDishes[j], shuffledDishes[i]];
    }
    
    // Add shuffle animation class to trigger CSS animation
    items.forEach((item, index) => {
      // Skip the first two items (main preview items) - only animate the smaller slider items
      if (index >= 2) {
        item.classList.add('shuffling');
      }
      
      // Update background image to match new shuffled order
      setTimeout(() => {
        item.style.backgroundImage = `url('${shuffledDishes[index].url}')`;
        
        // Update content only for the main preview items (first two)
        if (index < 2) {
          const content = item.querySelector('.content');
          if (content) {
            const title = content.querySelector('.title');
            const description = content.querySelector('.description');
            if (title) title.textContent = shuffledDishes[index].title;
            if (description) description.textContent = shuffledDishes[index].description;
          }
        }
      }, index >= 2 ? 300 : 0); // Immediate update for main preview, delayed for slider items
    });
    
    // Remove shuffle animation and complete
    setTimeout(() => {
      items.forEach((item, index) => {
        if (index >= 2) {
          item.classList.remove('shuffling');
        }
      });
      
      // Update current dish index to the new first item
      setCurrentDishIndex(dishes.findIndex(dish => dish.url === shuffledDishes[0].url));
      
      // After shuffle, advance to the next item to show it in preview
      setTimeout(() => {
        const currentItems = slider.querySelectorAll(".item");
        slider.append(currentItems[0]);
        setCurrentDishIndex((prev) => (prev + 1) % dishes.length);
        
        setTimeout(() => {
          setIsAnimating(false);
        }, 750); // Wait for the advance animation to complete
      }, 300);
    }, 1000);
  };
 
  return (
    <>
      <div className="h-screen grid place-items-center overflow-hidden">
        <main className="relative w-full h-full shadow-[0_3px_10px_rgba(0,0,0,0.3)]">
          <ul ref={sliderRef} className="slider">
            {dishes.map((dish, index) => (
              <li
                key={index}
                className="item"
                style={{ backgroundImage: `url('${dish.url}')` }}
              >
                <div className="content">
                  <h2 className="title">{dish.title}</h2>
                  <p className="description">{dish.description}</p>
                  <button 
                    onClick={selectRandomDish}
                    disabled={isAnimating}
                    className={`whats-for-dinner-btn ${isAnimating ? 'animating' : ''}`}
                  >
                    <Shuffle className={`h-4 w-4 mr-2 ${isAnimating ? 'spinning' : ''}`} />
                    {isAnimating ? 'Choosing...' : "What's for Dinner?"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <nav className="nav">
            <button className="btn prev" aria-label="Previous image">
              <ArrowLeft className="h-5 w-5 lg:h-6 lg:w-6" />
            </button>
            <button className="btn next" aria-label="Next image">
              <ArrowRight className="h-5 w-5 lg:h-6 lg:w-6" />
            </button>
          </nav>
        </main>
      </div>
      <style jsx global>{`
        .slider {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .item {
          width: 200px;
          height: 300px;
          list-style-type: none;
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 1;
          background-position: center;
          background-size: cover;
          border-radius: 20px;
          box-shadow: 0 20px 30px rgba(255, 255, 255, 0.3) inset;
          transition: transform 0.1s, left 0.75s, top 0.75s, width 0.75s,
            height 0.75s;
        }
 
        .item:nth-child(1),
        .item:nth-child(2) {
          left: 0;
          top: 0;
          width: 100%;
          height: 100%;
          transform: none;
          border-radius: 0;
          box-shadow: none;
          opacity: 1;
        }
 
        .item:nth-child(3) {
          left: 50%;
        }
        .item:nth-child(4) {
          left: calc(50% + 220px);
        }
        .item:nth-child(5) {
          left: calc(50% + 440px);
        }
        .item:nth-child(6) {
          left: calc(50% + 660px);
          opacity: 0;
        }

        .item:nth-child(n+7) {
          display: none;
        }
 
        .content {
          width: min(30vw, 400px);
          position: absolute;
          top: 50%;
          left: 3rem;
          transform: translateY(-50%);
          font: 400 0.85rem helvetica, sans-serif;
          color: white;
          text-shadow: 0 3px 8px rgba(0, 0, 0, 0.5);
          opacity: 0;
          display: none;
        }
 
        .title {
          font-family: "arial-black";
          text-transform: uppercase;
          font-size: 1.8rem;
          color: white;
        }
 
        .btn:hover {
          background-color: rgba(255, 255, 255, 0.3);
        }
 
        .content button:hover {
          background-color: white;
          color: black;
        }
 
        .description {
          line-height: 1.7;
          margin: 1rem 0 1.5rem;
          font-size: 0.8rem;
          width: 80%;
        }
 
        .content button {
          width: fit-content;
          background-color: rgba(0, 0, 0, 0.1);
          color: white;
          border: 2px solid white;
          border-radius: 0.75rem;
          padding: 0.75rem;
          cursor: pointer;
        }

        .whats-for-dinner-btn {
          display: flex !important;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #ff6b6b, #ff8e53) !important;
          border: 2px solid #fff !important;
          font-weight: 600;
          font-size: 0.9rem !important;
          padding: 0.875rem 1.25rem !important;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
        }

        .whats-for-dinner-btn:hover {
          background: linear-gradient(135deg, #ff5252, #ff7043) !important;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(255, 107, 107, 0.4);
        }

        .whats-for-dinner-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none !important;
        }

        .whats-for-dinner-btn.animating {
          animation: pulse 1.5s ease-in-out infinite;
          background: linear-gradient(135deg, #4CAF50, #45a049) !important;
        }

        .spinning {
          animation: spin 0.5s linear infinite;
        }

        @keyframes pulse {
          0%, 100% {
            box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
          }
          50% {
            box-shadow: 0 6px 25px rgba(76, 175, 80, 0.6);
            transform: scale(1.02);
          }
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .item.shuffling {
          animation: shuffle 1s ease-in-out;
        }

        @keyframes shuffle {
          0% {
            transform: translateY(-50%) scale(1) rotateY(0deg);
            filter: blur(0px);
          }
          25% {
            transform: translateY(-50%) scale(0.8) rotateY(90deg);
            filter: blur(5px);
          }
          50% {
            transform: translateY(-50%) scale(0.6) rotateY(180deg);
            filter: blur(8px);
          }
          75% {
            transform: translateY(-50%) scale(0.8) rotateY(270deg);
            filter: blur(5px);
          }
          100% {
            transform: translateY(-50%) scale(1) rotateY(360deg);
            filter: blur(0px);
          }
        }
 
        .item:nth-of-type(2) .content {
          display: block;
          animation: show 0.75s ease-in-out 0.3s forwards;
        }
 
        @keyframes show {
          0% {
            filter: blur(5px);
            transform: translateY(calc(-50% + 75px));
          }
          100% {
            opacity: 1;
            filter: blur(0);
          }
        }
 
        .nav {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          z-index: 5;
          user-select: none;
        }
 
        .btn {
          background-color: rgba(255, 255, 255, 0.5);
          color: rgba(0, 0, 0, 0.7);
          border: 2px solid rgba(0, 0, 0, 0.6);
          margin: 0 0.25rem;
          padding: 0.75rem;
          border-radius: 50%;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
 
        .btn:hover {
          background-color: rgba(255, 255, 255, 0.3);
        }
 
        @media (max-width: 900px) and (min-width: 651px) {
          .content .title {
            font-size: 1rem;
          }
          .content .description {
            font-size: 0.7rem;
          }
          .content button {
            font-size: 0.7rem;
          }
          .item {
            width: 160px;
            height: 270px;
          }
          .item:nth-child(3) {
            left: 50%;
          }
          .item:nth-child(4) {
            left: calc(50% + 170px);
          }
          .item:nth-child(5) {
            left: calc(50% + 340px);
          }
          .item:nth-child(6) {
            left: calc(50% + 510px);
            opacity: 0;
          }
        }
 
        @media (max-width: 650px) {
          .content .title {
            font-size: 0.9rem;
          }
          .content .description {
            font-size: 0.65rem;
          }
          .content button {
            font-size: 0.7rem;
          }
          .item {
            width: 130px;
            height: 220px;
          }
          .item:nth-child(3) {
            left: 50%;
          }
          .item:nth-child(4) {
            left: calc(50% + 140px);
          }
          .item:nth-child(5) {
            left: calc(50% + 280px);
          }
          .item:nth-child(6) {
            left: calc(50% + 420px);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}