import { useState } from 'react';
import { ArrowLeft, Heart, Share2, Users, Clock, Star, MapPin, Phone, ChevronDown, Plus, Minus, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, AnimatePresence } from 'motion/react';
import { BottomSheetConfirm } from './BottomSheetConfirm';

interface MerchantDetailScreenProps {
  onBack: () => void;
  onJoinQueue: () => void;
  onGetDirections?: () => void;
}

interface MenuItemQuantity {
  [key: string]: number;
}

export function MerchantDetailScreen({ onBack, onJoinQueue, onGetDirections }: MerchantDetailScreenProps) {
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);
  const [floatingIcons, setFloatingIcons] = useState<{ id: number; x: number; y: number }[]>([]);
  const [nextId, setNextId] = useState(0);
  const [isLoved, setIsLoved] = useState(false);
  const [menuQuantities, setMenuQuantities] = useState<MenuItemQuantity>({});

  const handleJoinQueueClick = () => {
    setIsBottomSheetOpen(true);
  };

  const handleConfirmBooking = (partySize: number) => {
    setIsBottomSheetOpen(false);
    // Navigate to digital ticket screen after a brief delay
    setTimeout(() => {
      onJoinQueue();
    }, 300);
  };

  const handleLoveToggle = () => {
    setIsLoved(!isLoved);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Taco Bell',
          text: 'Check out this amazing restaurant!',
          url: window.location.href,
        });
      } catch (error) {
        console.log('Share cancelled or failed');
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleGetDirections = () => {
    if (onGetDirections) {
      onGetDirections();
    }
  };

  const handleCallMerchant = () => {
    window.location.href = 'tel:+1234567890';
  };

  const handleAddItem = (event: React.MouseEvent<HTMLButtonElement>) => {
    // Get button position
    const rect = event.currentTarget.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;

    // Create floating icon
    const newIcon = {
      id: nextId,
      x: startX,
      y: startY,
    };

    setFloatingIcons(prev => [...prev, newIcon]);
    setNextId(prev => prev + 1);

    // Remove after animation completes
    setTimeout(() => {
      setFloatingIcons(prev => prev.filter(icon => icon.id !== newIcon.id));
    }, 1000);
  };

  const handleIncrementQuantity = (itemId: string, event: React.MouseEvent<HTMLButtonElement>) => {
    setMenuQuantities(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));

    // Create floating animation
    const rect = event.currentTarget.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;

    const newIcon = {
      id: nextId,
      x: startX,
      y: startY,
    };

    setFloatingIcons(prev => [...prev, newIcon]);
    setNextId(prev => prev + 1);

    setTimeout(() => {
      setFloatingIcons(prev => prev.filter(icon => icon.id !== newIcon.id));
    }, 1000);
  };

  const handleDecrementQuantity = (itemId: string) => {
    setMenuQuantities(prev => ({
      ...prev,
      [itemId]: Math.max((prev[itemId] || 0) - 1, 0),
    }));
  };

  const menuItems = [
    {
      id: '1',
      name: 'Caramel Latte',
      price: 5.50,
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBsYXR0ZSUyMGFydHxlbnwxfHx8fDE3NzMzMTI4ODl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      stock: 'available',
    },
    {
      id: '2',
      name: 'Butter Croissant',
      price: 4.25,
      image: 'https://images.unsplash.com/photo-1712723247648-64a03ba7c333?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9pc3NhbnQlMjBwYXN0cnklMjBmb29kfGVufDF8fHx8MTc3MzM0OTExN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      stock: 'low',
      stockCount: 5,
    },
    {
      id: '3',
      name: 'Avocado Toast',
      price: 9.00,
      image: 'https://images.unsplash.com/photo-1609158087148-3bae840bcfda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdm9jYWRvJTIwdG9hc3QlMjBicmVha2Zhc3R8ZW58MXx8fHwxNzczMzQ2MDczfDA&ixlib=rb-4.1.0&q=80&w=1080',
      stock: 'available',
    },
    {
      id: '4',
      name: 'Everything Bagel',
      price: 6.75,
      image: 'https://images.unsplash.com/photo-1572982270458-ad80e5fcc49a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGJhZ2VsJTIwc2FuZHdpY2h8ZW58MXx8fHwxNzczMzQ5MTE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      stock: 'sold-out',
    },
  ];

  // Calculate total
  const total = menuItems.reduce((sum, item) => {
    const quantity = menuQuantities[item.id] || 0;
    return sum + (item.price * quantity);
  }, 0);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Hero Image Section */}
      <div className="relative h-72">
        {/* Hero Image */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1544457070-4cd773b4d71e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYWZlJTIwaW50ZXJpb3IlMjBhZXN0aGV0aWN8ZW58MXx8fHwxNzczMzQ5MTE2fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Cafe Interior"
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-transparent" />
        </div>

        {/* Top Navigation Bar */}
        <div className="absolute top-0 left-0 right-0 z-20">
          <div className="flex items-center justify-between px-4 pt-12">
            <button 
              onClick={onBack}
              className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-[#0F172A]" />
            </button>
            <div className="flex items-center gap-2">
              <button className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all" onClick={handleLoveToggle}>
                <Heart className="w-5 h-5 text-[#4F46E5]" fill={isLoved ? '#4F46E5' : 'none'} strokeWidth={2} />
              </button>
              <button className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all" onClick={handleShare}>
                <Share2 className="w-5 h-5 text-[#0F172A]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Card - Overlapping Hero */}
      <div className="relative -mt-8 p-[0px]">
        <div className="bg-white rounded-t-[2rem] shadow-xl border-[0.54px] border-[#E2E8F0]">
          {/* Header Section */}
          <div className="p-6 border-b border-[#E2E8F0]">
            {/* Live Info Card */}
            

            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-[#0F172A] mb-2">Taco Bell</h1>
                <p className="text-sm text-[#64748B]">By McDonald's</p>
              </div>
              <div className="flex items-center gap-1 bg-[#FFF5E6] px-3 py-1.5 rounded-xl">
                <Star className="w-4 h-4 text-[#FFA500] fill-[#FFA500]" />
                <span className="font-bold text-[#0F172A]">4.7</span>
              </div>
            </div>

            {/* Merchant ID */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#F1F5F9] flex items-center justify-center">
                <Users className="w-5 h-5 text-[#4F46E5]" />
              </div>
              <div className="text-sm text-[#64748B]">
                <span className="font-semibold">ID: </span>13256426
              </div>
              <button className="ml-auto w-9 h-9 rounded-xl bg-[#F1F5F9] flex items-center justify-center hover:bg-[#E2E8F0] transition-colors" onClick={handleCallMerchant}>
                <Phone className="w-4 h-4 text-[#4F46E5]" />
              </button>
              <button className="w-9 h-9 rounded-xl bg-[#F1F5F9] flex items-center justify-center hover:bg-[#E2E8F0] transition-colors" onClick={handleGetDirections}>
                <MapPin className="w-4 h-4 text-[#4F46E5]" />
              </button>
            </div>

            {/* Description */}
            <div className="mb-4">
              <h3 className="font-semibold text-[#0F172A] mb-2">Description</h3>
              <p className="text-sm text-[#64748B] leading-relaxed mb-2">
                From fresh bread to dairy, we've got all your groceries. Shop now, and we'll deliver them fast! Shop now, and we'll deliver t...
              </p>
              <button className="text-[#4F46E5] text-sm font-semibold">Read more</button>
            </div>

            {/* Delivery Info */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-[#F1F5F9] flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#4F46E5]" />
                </div>
                <div>
                  <div className="text-xs text-[#64748B]">Queue Status</div>
                  <div className="font-semibold text-[#0F172A] text-[14px]">12 People in line</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-[#F1F5F9] flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#4F46E5]" />
                </div>
                <div>
                  <div className="text-xs text-[#64748B]">Wait Time</div>
                  <div className="font-semibold text-[#4F46E5] text-[14px]">~25 Mins ETA</div>
                </div>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="p-[24px]">
            {/* Section Header */}
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-[#4F46E5]" />
              <h2 className="font-bold text-[#0F172A]">Popular Menu</h2>
            </div>

            <div className="space-y-4 px-[0px] pt-[0px] pb-[88px]">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-4"
                >
                  {/* Menu Item Image */}
                  <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-gray-100">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Menu Item Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-[#0F172A] mb-0.5">{item.name}</h3>
                    <p className="text-xs text-[#64748B] mb-2">By McDonald's</p>
                    <div className="text-lg font-bold text-[#0F172A]">${item.price.toFixed(2)}</div>
                  </div>

                  {/* Stock Badge & Add Button Column */}
                  <div className="flex flex-col items-end gap-2">
                    {/* Stock Status Badge */}
                    {item.stock === 'available' && (
                      <span className="text-[10px] font-bold text-[#10B981] bg-[#10B981]/10 px-2 py-1 rounded-lg whitespace-nowrap">
                        Available
                      </span>
                    )}
                    {item.stock === 'low' && (
                      <span className="text-[10px] font-bold text-[#F59E0B] bg-[#F59E0B]/10 px-2 py-1 rounded-lg whitespace-nowrap">
                        Only {item.stockCount} Left!
                      </span>
                    )}
                    {item.stock === 'sold-out' && (
                      <span className="text-[10px] font-bold text-[#EF4444] bg-[#EF4444]/10 px-2 py-1 rounded-lg whitespace-nowrap">
                        Sold Out
                      </span>
                    )}

                    {/* Add Button or Quantity Counter */}
                    {(menuQuantities[item.id] || 0) === 0 ? (
                      <button
                        onClick={(event) => handleIncrementQuantity(item.id, event)}
                        disabled={item.stock === 'sold-out'}
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg transition-all flex-shrink-0 ${
                          item.stock === 'sold-out'
                            ? 'bg-[#94A3B8] cursor-not-allowed opacity-50'
                            : 'bg-[#4F46E5] shadow-indigo-500/30 hover:shadow-xl'
                        }`}
                      >
                        <Plus className="w-5 h-5 text-white" strokeWidth={2.5} />
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleDecrementQuantity(item.id)}
                          className="w-8 h-8 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center hover:bg-[#E2E8F0] transition-colors"
                        >
                          <Minus className="w-4 h-4 text-[#0F172A]" strokeWidth={2.5} />
                        </button>
                        <span className="font-bold text-[#0F172A] min-w-[20px] text-center">
                          {menuQuantities[item.id]}
                        </span>
                        <button
                          onClick={(event) => handleIncrementQuantity(item.id, event)}
                          className="w-8 h-8 rounded-xl bg-[#4F46E5] flex items-center justify-center hover:bg-[#4338CA] transition-colors shadow-lg shadow-indigo-500/30"
                        >
                          <Plus className="w-4 h-4 text-white" strokeWidth={2.5} />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Bar */}
      <div className="fixed bottom-[14px] left-[14px] right-[14px] z-30 p-[0px]">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl border border-[#E2E8F0] p-4">
            <div className="flex items-center justify-between gap-4">
              {/* Price */}
              <div id="total-price" className="bg-gradient-to-br from-[#4F46E5] to-[#6366F1] text-white px-6 py-3 rounded-2xl shadow-lg shadow-indigo-500/30 font-bold text-lg">
                ${total.toFixed(2)}
              </div>
              
              {/* Add to Cart Button */}
              <button 
                onClick={handleJoinQueueClick}
                className="flex-1 bg-white border-2 border-[#4F46E5] text-[#4F46E5] rounded-2xl py-3 px-6 font-semibold hover:bg-[#4F46E5] hover:text-white transition-all"
              >
                Join Virtual Queue
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sheet for Confirming Booking */}
      <BottomSheetConfirm
        isOpen={isBottomSheetOpen}
        onClose={() => setIsBottomSheetOpen(false)}
        onConfirm={handleConfirmBooking}
      />

      {/* Floating Icons */}
      <AnimatePresence>
        {floatingIcons.map(icon => {
          // Get target element position (price badge)
          const priceElement = document.getElementById('total-price');
          const targetRect = priceElement?.getBoundingClientRect();
          
          return (
            <motion.div
              key={icon.id}
              initial={{ 
                position: 'fixed',
                left: icon.x - 10,
                top: icon.y - 10,
                opacity: 1,
                scale: 1
              }}
              animate={{ 
                left: targetRect ? targetRect.left + targetRect.width / 2 - 10 : icon.x,
                top: targetRect ? targetRect.top + targetRect.height / 2 - 10 : icon.y,
                opacity: 0,
                scale: 0.5
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="pointer-events-none z-50"
            >
              <div className="w-[20px] h-[20px] bg-[#4F46E5] rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                </svg>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}