import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface OnboardingScreenProps {
  onComplete: () => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1659276513036-aafb5d5a114b?q=80&w=2338&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Skip the Queue",
      subtitle: "Your Ultimate App for Every Service",
      description: "No more waiting in crowded lines. Join virtual queues from anywhere.",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1762769189106-cc314711e4ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBub3RpZmljYXRpb24lMjBzbWFydHBob25lJTIwYXBwfGVufDF8fHx8MTc3MzQ3ODYwMXww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Real-Time Updates",
      subtitle: "Get live notifications about your queue",
      description: "Stay informed with instant updates. Anytime, Anywhere.",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1764874299289-f07dd3015169?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXN0JTIwc2VydmljZSUyMHJlc3RhdXJhbnQlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MzQ3ODYwMnww&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Smart & Fast Service",
      subtitle: "Book your spot with Just One Click!",
      description: "Browse nearby places and check queue status instantly.",
    },
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const currentSlideData = slides[currentSlide];

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Full Screen Image Background with Overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <ImageWithFallback
            src={currentSlideData.image}
            alt={currentSlideData.title}
            className="w-full h-full object-cover"
          />
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/80" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-screen">
        {/* Skip Button */}
        <div className="absolute top-12 right-6 z-20">
          <button
            onClick={handleSkip}
            className="text-white/80 text-sm font-semibold hover:text-white transition-colors px-4 py-2"
          >
            Skip
          </button>
        </div>

        {/* Main Content - Centered and at Bottom */}
        <div className="flex-1 flex flex-col justify-end px-6 pb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-center mb-8"
            >
              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl font-bold text-white mb-3 leading-tight"
              >
                {currentSlideData.title}
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-lg text-white/90 mb-2 font-medium"
              >
                {currentSlideData.subtitle}
              </motion.p>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-base text-white/70 max-w-md mx-auto"
              >
                {currentSlideData.description}
              </motion.p>
            </motion.div>
          </AnimatePresence>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                onClick={() => setCurrentSlide(index)}
                className="transition-all"
              >
                <div
                  className={`rounded-full transition-all ${
                    index === currentSlide
                      ? 'w-6 h-1.5 bg-[#4F46E5]'
                      : 'w-1.5 h-1.5 bg-white/40'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Get Started Button */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleNext}
            className="w-full bg-gradient-to-r from-[#4F46E5] to-[#6366F1] text-white rounded-full py-4 px-6 font-bold text-lg shadow-2xl shadow-indigo-500/40 hover:shadow-indigo-500/50 transition-all"
          >
            {currentSlide === slides.length - 1 ? "Get Started" : "Next"}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
