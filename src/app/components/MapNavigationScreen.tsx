import { ArrowLeft, Clock, MapPin, Navigation, Car } from 'lucide-react';
import { motion } from 'motion/react';

interface MapNavigationScreenProps {
  merchantName: string;
  address: string;
  travelTime: number;
  distance: string;
  queueEta: number;
  onBack: () => void;
  onOpenMaps: () => void;
}

export function MapNavigationScreen({
  merchantName,
  address,
  travelTime,
  distance,
  queueEta,
  onBack,
  onOpenMaps
}: MapNavigationScreenProps) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] relative overflow-hidden">
      {/* Map Background */}
      <div className="absolute inset-0">
        {/* Simplified Map Background - Light Apple Maps Style */}
        <svg className="w-full h-full" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
          {/* Base map color */}
          <rect width="400" height="800" fill="#F5F5F0" />
          
          {/* Parks/Green spaces */}
          <path d="M 50 150 Q 80 130 110 150 L 120 180 Q 90 200 60 180 Z" fill="#E1F4E8" />
          <path d="M 280 400 Q 320 380 350 410 L 355 450 Q 315 470 285 440 Z" fill="#E1F4E8" />
          <circle cx="100" cy="600" r="40" fill="#E1F4E8" />
          
          {/* Roads - light gray */}
          <path d="M 0 100 L 400 120" stroke="#E0E0DB" strokeWidth="8" fill="none" />
          <path d="M 0 250 L 400 230" stroke="#E0E0DB" strokeWidth="10" fill="none" />
          <path d="M 0 400 L 400 420" stroke="#E0E0DB" strokeWidth="8" fill="none" />
          <path d="M 0 550 L 400 570" stroke="#E0E0DB" strokeWidth="8" fill="none" />
          
          <path d="M 120 0 L 100 800" stroke="#E0E0DB" strokeWidth="10" fill="none" />
          <path d="M 280 0 L 300 800" stroke="#E0E0DB" strokeWidth="8" fill="none" />
          
          {/* Route Path - Electric Indigo */}
          <motion.path
            d="M 200 100 Q 220 200 200 300 Q 180 400 200 500 Q 210 550 200 600"
            stroke="#4F46E5"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="1000"
            initial={{ strokeDashoffset: 1000 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
          />
          
          {/* Route dots for animation */}
          <motion.circle
            cx="200"
            cy="100"
            r="8"
            fill="#4F46E5"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 }}
          />
          
          {/* Buildings - subtle */}
          <rect x="30" y="200" width="30" height="40" fill="#DCDCD5" opacity="0.4" />
          <rect x="70" y="190" width="25" height="50" fill="#DCDCD5" opacity="0.4" />
          <rect x="310" y="280" width="35" height="45" fill="#DCDCD5" opacity="0.4" />
          <rect x="350" y="270" width="30" height="55" fill="#DCDCD5" opacity="0.4" />
          
          <rect x="140" y="450" width="30" height="40" fill="#DCDCD5" opacity="0.4" />
          <rect x="180" y="440" width="25" height="50" fill="#DCDCD5" opacity="0.4" />
        </svg>

        {/* Destination Pin - Electric Indigo */}
        <motion.div
          initial={{ y: -100, opacity: 0, scale: 0 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ 
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.8
          }}
          className="absolute"
          style={{ top: '68%', left: '50%', transform: 'translateX(-50%)' }}
        >
          {/* Pin Shadow */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-12 h-3 bg-black/10 rounded-full blur-sm" />
          
          {/* Pin */}
          <div className="relative">
            {/* Pulsing rings */}
            <motion.div
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.6, 0, 0.6],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 -m-4 rounded-full bg-[#4F46E5]"
            />
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.8, 0, 0.8],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.4
              }}
              className="absolute inset-0 -m-2 rounded-full bg-[#4F46E5]"
            />
            
            {/* Pin body */}
            <svg width="56" height="72" viewBox="0 0 56 72" fill="none">
              <g filter="url(#pin-shadow)">
                <path
                  d="M28 0C12.536 0 0 12.536 0 28C0 43.464 28 72 28 72C28 72 56 43.464 56 28C56 12.536 43.464 0 28 0Z"
                  fill="#4F46E5"
                />
                <circle cx="28" cy="26" r="10" fill="white" />
              </g>
              <defs>
                <filter id="pin-shadow" x="-4" y="0" width="64" height="80" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                  <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                  <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                  <feOffset dy="4"/>
                  <feGaussianBlur stdDeviation="2"/>
                  <feComposite in2="hardAlpha" operator="out"/>
                  <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"/>
                  <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow"/>
                  <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape"/>
                </filter>
              </defs>
            </svg>
          </div>
        </motion.div>

        {/* Starting Point */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute"
          style={{ top: '10%', left: '50%', transform: 'translateX(-50%)' }}
        >
          <div className="w-4 h-4 rounded-full bg-[#4F46E5] border-4 border-white shadow-lg" />
        </motion.div>
      </div>

      {/* Top Bar - Floating Back Button */}
      <div className="absolute top-0 left-0 right-0 z-30 pt-12 px-4">
        <motion.button
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          onClick={onBack}
          className="w-12 h-12 rounded-full bg-white shadow-xl hover:shadow-2xl transition-all flex items-center justify-center"
        >
          <ArrowLeft className="w-6 h-6 text-[#0F172A]" strokeWidth={2.5} />
        </motion.button>
      </div>

      {/* Bottom Floating Card */}
      <motion.div
        initial={{ y: 400 }}
        animate={{ y: 0 }}
        transition={{ 
          type: "spring",
          stiffness: 150,
          damping: 25,
          delay: 0.3
        }}
        className="absolute bottom-0 left-0 right-0 z-20"
      >
        <div className="max-w-md mx-auto">
          <div 
            className="bg-white rounded-t-[3rem] shadow-2xl px-6 pt-8 pb-8"
            style={{ 
              boxShadow: '0 -10px 40px -10px rgba(0, 0, 0, 0.1), 0 -2px 10px -2px rgba(0, 0, 0, 0.05)'
            }}
          >
            {/* Drag Handle */}
            <div className="flex justify-center mb-6">
              <div className="w-12 h-1.5 bg-[#E2E8F0] rounded-full" />
            </div>

            {/* Merchant Info */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-[#0F172A] mb-2">
                {merchantName}
              </h1>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#4F46E5] mt-0.5 flex-shrink-0" />
                <p className="text-sm text-[#64748B] leading-relaxed">
                  {address}
                </p>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* Travel Time */}
              <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-4 border border-indigo-100">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center">
                    <Car className="w-5 h-5 text-[#4F46E5]" />
                  </div>
                  <span className="text-xs text-[#64748B]">Travel Time</span>
                </div>
                <div className="text-2xl font-bold text-[#0F172A]">{travelTime}</div>
                <div className="text-sm text-[#64748B]">Minutes</div>
              </div>

              {/* Distance */}
              <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-4 border border-indigo-100">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center">
                    <Navigation className="w-5 h-5 text-[#4F46E5]" />
                  </div>
                  <span className="text-xs text-[#64748B]">Distance</span>
                </div>
                <div className="text-2xl font-bold text-[#0F172A]">{distance}</div>
                <div className="text-sm text-[#64748B]">Kilometers</div>
              </div>
            </div>

            {/* Queue ETA Reminder */}
            <div className="mb-6">
              <div 
                className="bg-gradient-to-r from-[#4F46E5]/10 via-indigo-50 to-[#4F46E5]/10 border-2 border-[#4F46E5]/20 rounded-2xl p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#4F46E5] shadow-lg shadow-indigo-500/30 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-[#64748B] mb-0.5">Your Queue ETA</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-bold text-[#0F172A]">{queueEta} Mins</span>
                      <span className="text-xs text-[#4F46E5] font-semibold">Active</span>
                    </div>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-[#4F46E5] animate-pulse" />
                </div>
              </div>
            </div>

            {/* Start Navigation Button */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={onOpenMaps}
              className="w-full bg-gradient-to-r from-[#4F46E5] to-[#6366F1] text-white rounded-[1.75rem] py-5 px-6 font-bold text-lg shadow-2xl shadow-indigo-500/40 hover:shadow-indigo-500/60 transition-all flex items-center justify-center gap-3"
            >
              <Navigation className="w-6 h-6" />
              Start Navigation
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </motion.button>

            {/* Alternative Actions */}
            <div className="mt-4 flex items-center justify-center gap-6">
              <button className="text-sm text-[#64748B] hover:text-[#4F46E5] font-medium transition-colors flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Merchant
              </button>
              <div className="w-px h-4 bg-[#E2E8F0]" />
              <button className="text-sm text-[#64748B] hover:text-[#4F46E5] font-medium transition-colors flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Share Location
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}