import { useState } from 'react';
import { ArrowLeft, Plus, Minus, Gift, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, AnimatePresence } from 'motion/react';

interface CartScreenProps {
  onBack: () => void;
  onCheckout: () => void;
}

interface CartItem {
  id: string;
  name: string;
  supplier: string;
  price: number;
  quantity: number;
  rating: number;
  image: string;
}

export function CartScreen({ onBack, onCheckout }: CartScreenProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: '1',
      name: 'Burger King',
      supplier: "Panda Express",
      price: 15.00,
      quantity: 1,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    },
    {
      id: '2',
      name: 'Taco Bell',
      supplier: "McDonald's",
      price: 7.00,
      quantity: 1,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    },
    {
      id: '3',
      name: 'Strawberry',
      supplier: 'Walmart',
      price: 3.50,
      quantity: 1,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    },
  ]);

  const [voucherCode, setVoucherCode] = useState('');
  const [floatingIcons, setFloatingIcons] = useState<{ id: number; x: number; y: number }[]>([]);
  const [nextId, setNextId] = useState(0);

  const updateQuantity = (id: string, delta: number, event?: React.MouseEvent<HTMLButtonElement>) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );

    // Create floating animation when adding item (+)
    if (delta > 0 && event) {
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
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 2.00;
  const total = subtotal + deliveryFee;

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-32">
      {/* Header */}
      <div className="bg-white border-b border-[#E2E8F0] px-4 pt-12 pb-4 sticky top-0 z-40">
        <div className="flex items-center justify-between">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-2xl bg-[#F8FAFC] flex items-center justify-center hover:bg-[#E2E8F0] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#0F172A]" />
          </button>
          <h1 className="font-bold text-[#0F172A] text-lg">Cart</h1>
          <button className="w-10 h-10 rounded-2xl bg-[#F8FAFC] flex items-center justify-center hover:bg-[#E2E8F0] transition-colors">
            <svg className="w-5 h-5 text-[#0F172A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Cart Items */}
      <div className="px-4 py-4 space-y-3">
        {cartItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-3xl p-4 shadow-sm border border-[#E2E8F0]"
          >
            <div className="flex gap-4">
              {/* Item Image */}
              <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-gray-100">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Item Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <div className="flex-1">
                    <h3 className="font-bold text-[#0F172A] mb-0.5">{item.name}</h3>
                    <p className="text-xs text-[#64748B]">By {item.supplier}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-[#FFF5E6] px-2 py-1 rounded-lg ml-2">
                    <svg className="w-3 h-3 text-[#FFA500] fill-[#FFA500]" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="font-bold text-[#0F172A] text-xs">{item.rating}</span>
                  </div>
                </div>

                <div className="text-lg font-bold text-[#0F172A] mb-3">
                  ${item.price.toFixed(2)}
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-8 h-8 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center hover:bg-[#E2E8F0] transition-colors"
                  >
                    <Minus className="w-4 h-4 text-[#0F172A]" strokeWidth={2.5} />
                  </button>
                  <span className="font-bold text-[#0F172A] min-w-[20px] text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={(e) => updateQuantity(item.id, 1, e)}
                    className="w-8 h-8 rounded-xl bg-[#4F46E5] flex items-center justify-center hover:bg-[#4338CA] transition-colors shadow-lg shadow-indigo-500/30"
                  >
                    <Plus className="w-4 h-4 text-white" strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Icons */}
      <AnimatePresence>
        {floatingIcons.map(icon => {
          // Get target element position (price badge)
          const priceElement = document.querySelector('.fixed.bottom-\\[14px\\] .bg-gradient-to-br');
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

      {/* Voucher Section */}
      <div className="px-4 mb-4">
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-[#E2E8F0]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] flex items-center justify-center flex-shrink-0">
              <Gift className="w-5 h-5 text-[#0F172A]" />
            </div>
            <input
              type="text"
              placeholder="Enter your voucher code"
              value={voucherCode}
              onChange={(e) => setVoucherCode(e.target.value)}
              className="flex-1 bg-transparent text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
            />
            <button className="text-[#4F46E5] font-semibold text-sm hover:text-[#4338CA] transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="px-4 mb-4">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#E2E8F0] space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#64748B]">Subtotal:</span>
            <span className="font-semibold text-[#0F172A]">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#64748B]">Delivery Fee:</span>
            <span className="font-semibold text-[#0F172A]">${deliveryFee.toFixed(2)}</span>
          </div>
          <div className="h-px bg-[#E2E8F0]" />
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#0F172A]">Total Amount:</span>
            <span className="font-bold text-[#0F172A] text-lg">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Checkout */}
      <div className="fixed bottom-[14px] left-[14px] right-[14px] z-40">
        <div className="max-w-md mx-auto bg-white border border-[#E2E8F0] rounded-2xl px-4 py-4 shadow-2xl">
          <div className="flex items-center gap-3">
            {/* Total Price Badge */}
            <div className="bg-gradient-to-br from-[#4F46E5] to-[#6366F1] text-white px-6 py-3 rounded-2xl shadow-lg shadow-indigo-500/30">
              
              <div className="font-bold text-lg">${total.toFixed(2)}</div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={onCheckout}
              className="flex-1 bg-white border-2 border-[#4F46E5] text-[#4F46E5] rounded-2xl py-3.5 px-6 font-semibold hover:bg-[#4F46E5] hover:text-white transition-all shadow-sm"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}