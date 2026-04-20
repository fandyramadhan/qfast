import { useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion, AnimatePresence } from "motion/react";
import svgPaths from "../../imports/svg-k1rdyeabdw";
import imgImage4 from "figma:asset/bd1e4ea9d1f387121dd8f0f0355e75e08dd77dbe.png";
import imgImage5 from "figma:asset/13b7a9c5947347c2e970183e42a30b30b4c273c0.png";
import imgMedicine from "figma:asset/9e3cd1bb748e2a2460bd179550ff20b54614ea19.png";
import imgImageWithFallback from "figma:asset/c2c8dc0ae855546f43f763d30feff8648fd0fd1f.png";
import imgImageWithFallback1 from "figma:asset/cf624f9fc6a65d262cd2ca0a2278be56ff303c4f.png";
import imgImageWithFallback2 from "figma:asset/602c169f6523b3f653cfdec7016c7c4ba4a056bd.png";
import imgImageWithFallback3 from "figma:asset/0fd1f465e1c152b6e68b09029bd5a73fb7c076c8.png";

// Q-FAST Home Screen Component

interface HomeScreenProps {
  onSelectQueue: (queueId: string) => void;
  onNavigateToCart?: () => void;
}

export function HomeScreen({
  onSelectQueue,
  onNavigateToCart,
}: HomeScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showLocationPopup, setShowLocationPopup] = useState(false);
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Show location popup on first load
    const timer = setTimeout(() => {
      setShowLocationPopup(true);
    }, 500);

    // Trigger fade-in animation
    setIsLoaded(true);

    return () => clearTimeout(timer);
  }, []);

  const banners = [
    {
      id: 1,
      image: imgMedicine,
      title: "Health Care Essentials",
      subtitle1: "Skip the pharmacy line,",
      subtitle2: "10% off medicine!",
      boldText: "10% off",
      normalText: "medicine!",
    },
    {
      id: 2,
      image: imgImage5,
      title: "Skip the Wait!",
      subtitle1: "Join queue virtually,",
      subtitle2: "15% off first order!",
      boldText: "15%",
      normalText: "off first order!",
    },
    {
      id: 3,
      image: imgImage4,
      title: "Fast Track Service!",
      subtitle1: "Real-time updates, zero wait,",
      subtitle2: "Save time today!",
      boldText: "Save time",
      normalText: "today!",
    },
  ];

  const merchants = [
    {
      id: "1",
      name: "Starbucks Downtown",
      category: "Coffee",
      image: imgImageWithFallback,
      rating: "4.7",
      time: "5 min",
      distance: "By 1.2 km",
    },
    {
      id: "2",
      name: "The Ivy Restaurant",
      category: "Food",
      image: imgImageWithFallback1,
      rating: "4.8",
      time: "45 min",
      distance: "By 2.5 km",
    },
    {
      id: "3",
      name: "Bubble Bliss Tea House",
      category: "Coffee",
      image: imgImageWithFallback2,
      rating: "4.6",
      time: "8 min",
      distance: "By 0.8 km",
    },
    {
      id: "4",
      name: "City Health Clinic",
      category: "Clinic",
      image: imgImageWithFallback3,
      rating: "4.9",
      time: "25 min",
      distance: "By 3.2 km",
    },
  ];

  const categories = [
    { id: "All", name: "All" },
    { id: "Food", name: "Food" },
    { id: "Coffee", name: "Coffee" },
    { id: "Clinic", name: "Clinic" },
  ];

  const filteredMerchants =
    selectedCategory === "All"
      ? merchants
      : merchants.filter((m) => m.category === selectedCategory);

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-[100px] font-sans relative overflow-x-hidden">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="px-[16px] pt-[48px] flex flex-col gap-[16px]">
        {/* Top Bar */}
        <div className="h-[40px] flex items-center justify-between relative">
          <div className="flex flex-col items-start w-[215px]">
            <span className="text-[14px] text-[#64748B] font-normal leading-[20px]">
              Location
            </span>
            <div className="flex items-center gap-[6px] h-[24px]">
              <div className="w-[16px] h-[16px] shrink-0">
                <svg viewBox="0 0 16 16" fill="none" className="w-full h-full">
                  <path
                    d={svgPaths.p27318ba0}
                    stroke="#0F172A"
                    strokeWidth="1.666"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d={svgPaths.pb444600}
                    stroke="#0F172A"
                    strokeWidth="1.666"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-[16px] font-semibold text-[#0F172A] whitespace-nowrap leading-[24px]">
                Cilodong Depok, Indonesia
              </span>
              <div className="w-[16px] h-[16px] shrink-0">
                <svg viewBox="0 0 16 16" fill="none" className="w-full h-full">
                  <path
                    d={svgPaths.p12ec6200}
                    stroke="#0F172A"
                    strokeWidth="1.333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          <button
            onClick={onNavigateToCart}
            className="relative shrink-0 w-[40px] h-[40px]">
            <div className="w-full h-full bg-white border-[0.54px] border-[#E2E8F0] rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)] flex items-center justify-center">
              <svg
                viewBox="0 0 20 20"
                fill="none"
                className="w-[20px] h-[20px]">
                <path
                  d={svgPaths.p362a8a00}
                  stroke="#0F172A"
                  strokeWidth="1.666"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="absolute top-[-4px] right-[-4px] bg-[#4F46E5] min-w-[20px] h-[20px] rounded-[18px] border-[1.6px] border-white flex items-center justify-center px-[6px]">
              <span className="text-[10px] font-bold text-white leading-[15px]">
                3
              </span>
            </div>
          </button>
        </div>

        {/* Search & Filter */}
        <div className="flex h-[53px] gap-[7px]">
          <div className="flex-1 relative bg-white border-[0.54px] border-[#E2E8F0] rounded-[16px]">
            <div className="absolute left-[16px] top-1/2 -translate-y-1/2 w-[20px] h-[20px] flex items-center justify-center">
              <div className="relative w-[15px] h-[15px]">
                <svg
                  viewBox="0 0 15 15"
                  fill="none"
                  className="absolute top-0 left-0 w-full h-full">
                  <path
                    d={svgPaths.p2a92dd00}
                    stroke="#94A3B8"
                    strokeWidth="1.666"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <svg
                  viewBox="0 0 6 6"
                  fill="none"
                  className="absolute bottom-[-3px] right-[-3px] w-[6px] h-[6px]">
                  <path
                    d={svgPaths.p33115c00}
                    stroke="#94A3B8"
                    strokeWidth="1.666"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
            <input
              type="text"
              placeholder="Search"
              className="w-full h-full bg-transparent pl-[48px] pr-[16px] text-[#0F172A] placeholder-[#94A3B8] text-[16px] font-normal outline-none"
            />
          </div>
          <button
            onClick={() => setShowFilterSheet(true)}
            className="w-[53px] h-[53px] shrink-0 bg-[#4F46E5] rounded-[16px] shadow-[0px_10px_15px_0px_rgba(79,70,229,0.3),0px_4px_6px_0px_rgba(79,70,229,0.3)] flex items-center justify-center">
            <svg viewBox="0 0 20 20" fill="none" className="w-[20px] h-[20px]">
              <path
                d="M17.4938 3.33215H11.6625"
                stroke="white"
                strokeWidth="1.666"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8.33037 3.33215H2.49911"
                stroke="white"
                strokeWidth="1.666"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17.4938 9.99644H9.99644"
                stroke="white"
                strokeWidth="1.666"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6.66429 9.99644H2.49911"
                stroke="white"
                strokeWidth="1.666"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17.4938 16.6607H13.3286"
                stroke="white"
                strokeWidth="1.666"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9.99644 16.6607H2.49911"
                stroke="white"
                strokeWidth="1.666"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M11.6625 1.66607V4.99822"
                stroke="white"
                strokeWidth="1.666"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6.66429 8.33037V11.6625"
                stroke="white"
                strokeWidth="1.666"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M13.3286 14.9947V18.3268"
                stroke="white"
                strokeWidth="1.666"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </motion.div>

      {/* Promotional Banners */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-[24px] relative w-full max-w-[380px] mx-auto h-[183px]">
        <style>{`
          .banner-slider .slick-slide {
            transition: transform 300ms ease;
            opacity: 1;
            padding: 0 8px;
          }
          .banner-slider .slick-slide > div {
            display: flex;
            justify-content: center;
          }
          .banner-slider .slick-center .banner-card {
            transform: scale(1);
          }
          .banner-slider .slick-slide:not(.slick-center) .banner-card {
            transform: scale(0.91);
          }
          .banner-slider .slick-list {
            overflow: visible;
            margin: 0 5px;
          }
          .banner-slider .slick-track {
            display: flex;
            align-items: center;
          }
          .banner-slider .slick-arrow {
            display: none !important;
          }
          .banner-slider .slick-dots {
            bottom: -30px;
          }
          .banner-slider .slick-dots li button:before {
            font-size: 8px;
            color: #4F46E5;
          }
          .banner-slider .slick-dots li.slick-active button:before {
            color: #4F46E5;
            opacity: 1;
          }
        `}</style>

        <Slider
          className="banner-slider"
          centerMode={true}
          centerPadding="25px"
          slidesToShow={1}
          infinite={true}
          speed={300}
          beforeChange={(current, next) => setCurrentSlide(next)}
          focusOnSelect={true}
          swipeToSlide={true}
          touchThreshold={10}>
          {banners.map((banner, index) => (
            <div key={banner.id}>
              <div className="banner-card w-[319px] h-[183px] bg-gradient-to-b from-[#4F46E5] to-[#6366F1] rounded-[21px] overflow-hidden relative shadow-[0px_17px_21.5px_-4.3px_rgba(97,95,255,0.3)] transition-transform duration-300 mx-auto">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <svg
                    viewBox="0 0 128 128"
                    className="absolute top-[-7.5%] left-[-6.75%] w-[127.8px] h-[127.8px]">
                    <path d={svgPaths.p34b95640} fill="white" />
                  </svg>
                  <svg
                    viewBox="0 0 96 96"
                    className="absolute bottom-[2%] left-[45.6%] w-[95.8px] h-[95.8px]">
                    <path d={svgPaths.p27aaf800} fill="white" />
                  </svg>
                </div>

                <div className="relative h-full flex items-center pl-[21px]">
                  <div className="w-[154px] z-10 flex flex-col mt-[-10px]">
                    <h3 className="text-[24px] font-bold text-white leading-[24px] mb-[12px]">
                      {banner.title}
                    </h3>
                    <p className="text-[12px] text-white/90 leading-[17px] mb-[1.5px]">
                      {banner.subtitle1}
                    </p>
                    <p className="text-[12px] font-bold text-white leading-[17px] mb-[13px]">
                      {banner.boldText}{" "}
                      <span className="font-normal text-white/90">
                        {banner.normalText}
                      </span>
                    </p>
                    <div className="bg-white h-[31px] w-[97px] rounded-full flex items-center justify-center shadow-[0px_8.6px_13px_rgba(0,0,0,0.1)]">
                      <span className="text-[#4F46E5] font-semibold text-[12px]">
                        Order Now
                      </span>
                    </div>
                  </div>

                  <div className="absolute right-[-15px] top-[-32px] w-[143px] h-[210px] flex items-center justify-center rotate-180 scale-y-[-1] pointer-events-none">
                    <img
                      src={banner.image}
                      className="w-[145%] h-[123%] max-w-none object-contain ml-[-17%]"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="px-[16px] mt-[24px]">
        <div className="flex items-center justify-between h-[30px] mb-[16px]">
          <h2 className="text-[20px] font-bold text-[#0F172A] leading-[30px]">
            Categories
          </h2>
          <span className="text-[14px] font-semibold text-[#4F46E5] leading-[20px] cursor-pointer">
            See All
          </span>
        </div>

        <div className="flex gap-[16px] items-start overflow-x-auto overflow-y-hidden hide-scrollbar">
          {/* All - Active State */}
          <motion.button
            onClick={() => handleCategoryClick("All")}
            className={`h-[88px] rounded-[100px] shrink-0 relative transition-all duration-300 ${
              selectedCategory === "All" ? "bg-[#4F46E5]" : "bg-white"
            }`}
            style={{
              border: "0.5px solid #E2E8F0",
            }}>
            <div className="flex flex-col items-center justify-between h-full p-[4.5px]">
              {selectedCategory === "All" ? (
                <>
                  {/* Active: Text at top */}
                  <motion.div
                    key="text-top"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="h-[16px] flex items-center justify-center px-[4.5px]">
                    <p className="text-[12px] font-medium leading-[16px] text-white whitespace-nowrap">
                      All
                    </p>
                  </motion.div>
                  {/* Active: Icon at bottom with white bg */}
                  <motion.div
                    key="icon-bottom"
                    initial={{ y: -30, scale: 0.8 }}
                    animate={{ y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="bg-white rounded-full flex items-center justify-center shadow-[0px_1px_3px_0px_rgba(97,95,255,0.3),0px_1px_2px_0px_rgba(97,95,255,0.3)]"
                    style={{ width: "50px", height: "50px" }}>
                    <svg
                      viewBox="0 0 28 28"
                      fill="none"
                      className="w-[28px] h-[28px]">
                      <path
                        d={svgPaths.pe77c680}
                        stroke="#64748B"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M3.49939 6.99878H24.4957"
                        stroke="#64748B"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d={svgPaths.p3e020a00}
                        stroke="#64748B"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                </>
              ) : (
                <>
                  {/* Inactive: Icon at top with purple bg */}
                  <motion.div
                    key="icon-top"
                    initial={{ y: 30, scale: 0.8 }}
                    animate={{ y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="bg-[#4F46E5] rounded-full flex items-center justify-center shadow-[0px_1px_3px_0px_rgba(97,95,255,0.3),0px_1px_2px_0px_rgba(97,95,255,0.3)]"
                    style={{ width: "50px", height: "50px" }}>
                    <svg
                      viewBox="0 0 28 28"
                      fill="none"
                      className="w-[28px] h-[28px]">
                      <path
                        d={svgPaths.pe77c680}
                        stroke="white"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M3.49939 6.99878H24.4957"
                        stroke="white"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d={svgPaths.p3e020a00}
                        stroke="white"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                  {/* Inactive: Text at bottom */}
                  <motion.div
                    key="text-bottom"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="h-[16px] flex items-center justify-center px-[4.5px]">
                    <p className="text-[12px] font-medium leading-[16px] text-[#64748B] whitespace-nowrap">
                      All
                    </p>
                  </motion.div>
                </>
              )}
            </div>
          </motion.button>

          {/* Food */}
          <motion.button
            onClick={() => handleCategoryClick("Food")}
            className={`h-[88px] rounded-[100px] shrink-0 relative transition-all duration-300 ${
              selectedCategory === "Food" ? "bg-[#4F46E5]" : "bg-white"
            }`}
            style={{
              border: "0.5px solid #E2E8F0",
            }}>
            <div className="flex flex-col items-center justify-between h-full p-[4.5px]">
              {selectedCategory === "Food" ? (
                <>
                  <motion.div
                    key="text-top"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="h-[16px] flex items-center justify-center px-[4.5px]">
                    <p className="text-[12px] font-medium leading-[16px] text-white whitespace-nowrap">
                      Food
                    </p>
                  </motion.div>
                  <motion.div
                    key="icon-bottom"
                    initial={{ y: -30, scale: 0.8 }}
                    animate={{ y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="bg-white rounded-full flex items-center justify-center shadow-[0px_1px_3px_0px_rgba(97,95,255,0.3),0px_1px_2px_0px_rgba(97,95,255,0.3)]"
                    style={{ width: "50px", height: "50px" }}>
                    <svg
                      viewBox="0 0 28 28"
                      fill="none"
                      className="w-[28px] h-[28px]">
                      <path
                        d={svgPaths.p1a94fc80}
                        stroke="#64748B"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M8.16524 2.33293V25.6622"
                        stroke="#64748B"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d={svgPaths.p8c56a60}
                        stroke="#64748B"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                </>
              ) : (
                <>
                  <motion.div
                    key="icon-top"
                    initial={{ y: 30, scale: 0.8 }}
                    animate={{ y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="bg-[#4F46E5] rounded-full flex items-center justify-center shadow-[0px_1px_3px_0px_rgba(97,95,255,0.3),0px_1px_2px_0px_rgba(97,95,255,0.3)]"
                    style={{ width: "50px", height: "50px" }}>
                    <svg
                      viewBox="0 0 28 28"
                      fill="none"
                      className="w-[28px] h-[28px]">
                      <path
                        d={svgPaths.p1a94fc80}
                        stroke="white"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M8.16524 2.33293V25.6622"
                        stroke="white"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d={svgPaths.p8c56a60}
                        stroke="white"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                  <motion.div
                    key="text-bottom"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="h-[16px] flex items-center justify-center px-[4.5px]">
                    <p className="text-[12px] font-medium leading-[16px] text-[#64748B] whitespace-nowrap">
                      Food
                    </p>
                  </motion.div>
                </>
              )}
            </div>
          </motion.button>

          {/* Coffee */}
          <motion.button
            onClick={() => handleCategoryClick("Coffee")}
            className={`h-[88px] rounded-[100px] shrink-0 relative transition-all duration-300 ${
              selectedCategory === "Coffee" ? "bg-[#4F46E5]" : "bg-white"
            }`}
            style={{
              border: "0.5px solid #E2E8F0",
            }}>
            <div className="flex flex-col items-center justify-between h-full p-[4.5px]">
              {selectedCategory === "Coffee" ? (
                <>
                  <motion.div
                    key="text-top"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="h-[16px] flex items-center justify-center px-[4.5px]">
                    <p className="text-[12px] font-medium leading-[16px] text-white whitespace-nowrap">
                      Coffee
                    </p>
                  </motion.div>
                  <motion.div
                    key="icon-bottom"
                    initial={{ y: -30, scale: 0.8 }}
                    animate={{ y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="bg-white rounded-full flex items-center justify-center shadow-[0px_1px_3px_0px_rgba(97,95,255,0.3),0px_1px_2px_0px_rgba(97,95,255,0.3)]"
                    style={{ width: "50px", height: "50px" }}>
                    <svg
                      viewBox="0 0 28 28"
                      fill="none"
                      className="w-[28px] h-[28px]">
                      <path
                        d="M11.6646 2.33293V4.66585"
                        stroke="#64748B"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M16.3305 2.33293V4.66585"
                        stroke="#64748B"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d={svgPaths.pebdae0}
                        stroke="#64748B"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M6.99878 2.33293V4.66585"
                        stroke="#64748B"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                </>
              ) : (
                <>
                  <motion.div
                    key="icon-top"
                    initial={{ y: 30, scale: 0.8 }}
                    animate={{ y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="bg-[#4F46E5] rounded-full flex items-center justify-center shadow-[0px_1px_3px_0px_rgba(97,95,255,0.3),0px_1px_2px_0px_rgba(97,95,255,0.3)]"
                    style={{ width: "50px", height: "50px" }}>
                    <svg
                      viewBox="0 0 28 28"
                      fill="none"
                      className="w-[28px] h-[28px]">
                      <path
                        d="M11.6646 2.33293V4.66585"
                        stroke="white"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M16.3305 2.33293V4.66585"
                        stroke="white"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d={svgPaths.pebdae0}
                        stroke="white"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M6.99878 2.33293V4.66585"
                        stroke="white"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                  <motion.div
                    key="text-bottom"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="h-[16px] flex items-center justify-center px-[4.5px]">
                    <p className="text-[12px] font-medium leading-[16px] text-[#64748B] whitespace-nowrap">
                      Coffee
                    </p>
                  </motion.div>
                </>
              )}
            </div>
          </motion.button>

          {/* Clinic */}
          <motion.button
            onClick={() => handleCategoryClick("Clinic")}
            className={`h-[88px] rounded-[100px] shrink-0 relative transition-all duration-300 ${
              selectedCategory === "Clinic" ? "bg-[#4F46E5]" : "bg-white"
            }`}
            style={{
              border: "0.5px solid #E2E8F0",
            }}>
            <div className="flex flex-col items-center justify-between h-full p-[4.5px]">
              {selectedCategory === "Clinic" ? (
                <>
                  <motion.div
                    key="text-top"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="h-[16px] flex items-center justify-center px-[4.5px]">
                    <p className="text-[12px] font-medium leading-[16px] text-white whitespace-nowrap">
                      Clinic
                    </p>
                  </motion.div>
                  <motion.div
                    key="icon-bottom"
                    initial={{ y: -30, scale: 0.8 }}
                    animate={{ y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="bg-white rounded-full flex items-center justify-center shadow-[0px_1px_3px_0px_rgba(97,95,255,0.3),0px_1px_2px_0px_rgba(97,95,255,0.3)]"
                    style={{ width: "50px", height: "50px" }}>
                    <svg
                      viewBox="0 0 28 28"
                      fill="none"
                      className="w-[28px] h-[28px]">
                      <path
                        d={svgPaths.p1c911bd0}
                        stroke="#64748B"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                </>
              ) : (
                <>
                  <motion.div
                    key="icon-top"
                    initial={{ y: 30, scale: 0.8 }}
                    animate={{ y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="bg-[#4F46E5] rounded-full flex items-center justify-center shadow-[0px_1px_3px_0px_rgba(97,95,255,0.3),0px_1px_2px_0px_rgba(97,95,255,0.3)]"
                    style={{ width: "50px", height: "50px" }}>
                    <svg
                      viewBox="0 0 28 28"
                      fill="none"
                      className="w-[28px] h-[28px]">
                      <path
                        d={svgPaths.p1c911bd0}
                        stroke="white"
                        strokeWidth="2.33"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                  <motion.div
                    key="text-bottom"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="h-[16px] flex items-center justify-center px-[4.5px]">
                    <p className="text-[12px] font-medium leading-[16px] text-[#64748B] whitespace-nowrap">
                      Clinic
                    </p>
                  </motion.div>
                </>
              )}
            </div>
          </motion.button>
        </div>
      </motion.div>

      {/* Picks For You */}
      <div className="px-[16px] mt-[24px]">
        <div className="flex items-center justify-between h-[30px] mb-[16px]">
          <h2 className="text-[20px] font-bold text-[#0F172A] leading-[30px]">
            Picks For You
          </h2>
          <span className="text-[14px] font-semibold text-[#4F46E5] leading-[20px] cursor-pointer">
            See All
          </span>
        </div>

        <div className="flex flex-col gap-[16px]">
          <AnimatePresence mode="wait">
            {filteredMerchants.map((merchant, index) => (
              <motion.button
                key={merchant.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                onClick={() => onSelectQueue(merchant.id)}
                className="w-full bg-white rounded-[24px] relative border-[0.54px] border-[rgba(226,232,240,0.5)] flex flex-col items-start overflow-hidden text-left">
                {/* Image Section */}
                <div className="w-full h-[160px] relative shrink-0">
                  <img
                    src={merchant.image}
                    alt={merchant.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  {/* Rating Badge */}
                  <div className="absolute top-[12px] left-[12px] h-[32px] bg-[rgba(255,255,255,0.95)] rounded-[28px] px-[10px] flex items-center gap-[4px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)]">
                    <div className="w-[14px] h-[14px]">
                      <svg
                        viewBox="0 0 14 14"
                        fill="none"
                        className="w-full h-full">
                        <path
                          d={svgPaths.p2f8a4a00}
                          fill="#FFA500"
                          stroke="#FFA500"
                          strokeWidth="1.16"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <span className="text-[14px] font-bold text-[#0F172A] leading-[20px]">
                      {merchant.rating}
                    </span>
                  </div>

                  {/* Heart Button */}
                  <div className="absolute top-[12px] right-[12px] w-[36px] h-[36px] bg-[rgba(255,255,255,0.95)] rounded-[28px] flex items-center justify-center shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)]">
                    <div className="w-[20px] h-[20px]">
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        className="w-full h-full">
                        <path
                          d={svgPaths.p16b92b80}
                          stroke="#EF4444"
                          strokeWidth="1.666"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-[16px] w-full bg-white flex flex-col gap-[8px]">
                  <div className="flex flex-col gap-[4px] min-h-[51px]">
                    <h3 className="text-[18px] font-bold text-[#0F172A] leading-[27px] m-0">
                      {merchant.name}
                    </h3>
                    <p className="text-[14px] text-[#64748B] leading-[20px] m-0">
                      {merchant.category}
                    </p>
                  </div>

                  <div className="flex items-center gap-[8px] h-[20px]">
                    {/* Time */}
                    <div className="flex items-center gap-[6px]">
                      <div className="w-[16px] h-[16px]">
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          className="w-full h-full">
                          <path
                            d={svgPaths.p265433f0}
                            stroke="#64748B"
                            strokeWidth="1.33"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d={svgPaths.p19fde300}
                            stroke="#64748B"
                            strokeWidth="1.33"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <span className="text-[14px] text-[#64748B] leading-[20px]">
                        {merchant.time}
                      </span>
                    </div>

                    {/* Bullet */}
                    <span className="text-[14px] text-[#64748B] leading-[20px] px-[2px]">
                      •
                    </span>

                    {/* Distance */}
                    <div className="flex items-center gap-[6px]">
                      <div className="w-[16px] h-[16px]">
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          className="w-full h-full">
                          <path
                            d={svgPaths.p27318ba0}
                            stroke="#64748B"
                            strokeWidth="1.33"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d={svgPaths.pb444600}
                            stroke="#64748B"
                            strokeWidth="1.33"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <span className="text-[14px] text-[#64748B] leading-[20px]">
                        {merchant.distance}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Location Permission Popup */}
      <AnimatePresence>
        {showLocationPopup && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setShowLocationPopup(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-32px)] max-w-[327px] bg-white rounded-[24px] p-[24px] z-50 shadow-[0px_20px_40px_rgba(0,0,0,0.15)]">
              <div className="flex flex-col items-center text-center">
                <div className="w-[64px] h-[64px] bg-[#4F46E5]/10 rounded-full flex items-center justify-center mb-[16px]">
                  <svg
                    viewBox="0 0 32 32"
                    fill="none"
                    className="w-[32px] h-[32px]">
                    <path
                      d="M16 3C11.0294 3 7 7.02944 7 12C7 18.25 16 29 16 29C16 29 25 18.25 25 12C25 7.02944 20.9706 3 16 3Z"
                      stroke="#4F46E5"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="16"
                      cy="12"
                      r="3"
                      stroke="#4F46E5"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="text-[20px] font-bold text-[#0F172A] mb-[8px]">
                  Enable Location
                </h3>
                <p className="text-[14px] text-[#64748B] leading-[20px] mb-[24px]">
                  We need your location to show nearby queues and provide
                  accurate wait times.
                </p>
                <div className="flex flex-col gap-[12px] w-full">
                  <button
                    onClick={() => setShowLocationPopup(false)}
                    className="w-full h-[48px] bg-[#4F46E5] rounded-[16px] text-white font-semibold text-[16px] shadow-[0px_10px_15px_0px_rgba(79,70,229,0.3)]">
                    Allow Location
                  </button>
                  <button
                    onClick={() => setShowLocationPopup(false)}
                    className="w-full h-[48px] bg-transparent text-[#64748B] font-semibold text-[16px]">
                    Not Now
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Filter Bottom Sheet */}
      <AnimatePresence>
        {showFilterSheet && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setShowFilterSheet(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[24px] z-50 max-h-[70vh] overflow-y-auto">
              <div className="p-[24px]">
                {/* Handle */}
                <div className="w-[40px] h-[4px] bg-[#E2E8F0] rounded-full mx-auto mb-[24px]" />

                <h3 className="text-[20px] font-bold text-[#0F172A] mb-[24px]">
                  Filter & Sort
                </h3>

                {/* Distance */}
                <div className="mb-[24px]">
                  <h4 className="text-[16px] font-semibold text-[#0F172A] mb-[12px]">
                    Distance
                  </h4>
                  <div className="flex gap-[8px]">
                    {["< 1 km", "1-3 km", "3-5 km", "5+ km"].map((dist) => (
                      <button
                        key={dist}
                        className="px-[16px] py-[8px] bg-white border-[0.54px] border-[#E2E8F0] rounded-[12px] text-[14px] font-medium text-[#64748B] hover:bg-[#4F46E5] hover:text-white hover:border-[#4F46E5] transition-all">
                        {dist}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rating */}
                <div className="mb-[24px]">
                  <h4 className="text-[16px] font-semibold text-[#0F172A] mb-[12px]">
                    Rating
                  </h4>
                  <div className="flex gap-[8px]">
                    {["4.5+", "4.0+", "3.5+", "All"].map((rating) => (
                      <button
                        key={rating}
                        className="px-[16px] py-[8px] bg-white border-[0.54px] border-[#E2E8F0] rounded-[12px] text-[14px] font-medium text-[#64748B] hover:bg-[#4F46E5] hover:text-white hover:border-[#4F46E5] transition-all">
                        {rating}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sort By */}
                <div className="mb-[24px]">
                  <h4 className="text-[16px] font-semibold text-[#0F172A] mb-[12px]">
                    Sort By
                  </h4>
                  <div className="flex flex-col gap-[8px]">
                    {[
                      "Nearest",
                      "Highest Rated",
                      "Shortest Wait",
                      "Most Popular",
                    ].map((sort) => (
                      <button
                        key={sort}
                        className="w-full px-[16px] py-[12px] bg-white border-[0.54px] border-[#E2E8F0] rounded-[12px] text-[14px] font-medium text-[#64748B] text-left hover:bg-[#4F46E5]/5 hover:border-[#4F46E5] transition-all">
                        {sort}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-[12px]">
                  <button
                    onClick={() => setShowFilterSheet(false)}
                    className="flex-1 h-[48px] bg-white border-[0.54px] border-[#E2E8F0] rounded-[16px] text-[#64748B] font-semibold text-[16px]">
                    Reset
                  </button>
                  <button
                    onClick={() => setShowFilterSheet(false)}
                    className="flex-1 h-[48px] bg-[#4F46E5] rounded-[16px] text-white font-semibold text-[16px] shadow-[0px_10px_15px_0px_rgba(79,70,229,0.3)]">
                    Apply
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
