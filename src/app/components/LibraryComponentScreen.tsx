import { useState } from 'react';
import { ArrowLeft, Copy, Check, Heart, ShoppingCart, Bell, Search, User, Star, MapPin, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface LibraryComponentScreenProps {
  onBack: () => void;
}

export function LibraryComponentScreen({ onBack }: LibraryComponentScreenProps) {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'colors' | 'typography' | 'components'>('colors');

  const handleCopyColor = (color: string) => {
    navigator.clipboard.writeText(color);
    setCopiedColor(color);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const colors = {
    primary: [
      { name: 'Electric Indigo', hex: '#4F46E5', usage: 'Primary actions, active states' },
      { name: 'Indigo Light', hex: '#6366F1', usage: 'Gradients, hover states' },
      { name: 'Indigo Lighter', hex: '#EEF2FF', usage: 'Backgrounds, subtle highlights' },
    ],
    neutral: [
      { name: 'Off White', hex: '#F8FAFC', usage: 'Main background' },
      { name: 'Slate 100', hex: '#F1F5F9', usage: 'Secondary backgrounds' },
      { name: 'Slate 200', hex: '#E2E8F0', usage: 'Borders, dividers' },
      { name: 'Slate 400', hex: '#94A3B8', usage: 'Disabled text, placeholders' },
      { name: 'Slate 500', hex: '#64748B', usage: 'Secondary text' },
      { name: 'Slate 900', hex: '#0F172A', usage: 'Primary text, headings' },
    ],
    semantic: [
      { name: 'Success', hex: '#10B981', usage: 'Success messages, confirmations' },
      { name: 'Warning', hex: '#FFA500', usage: 'Warnings, ratings' },
      { name: 'Error', hex: '#EF4444', usage: 'Error messages, destructive actions' },
      { name: 'Info', hex: '#3B82F6', usage: 'Informational messages' },
    ],
  };

  const typography = [
    { name: 'Display Large', class: 'text-4xl font-bold', sample: 'Q-FAST Design System', size: '36px' },
    { name: 'Heading 1', class: 'text-3xl font-bold', sample: 'Welcome to Q-FAST', size: '30px' },
    { name: 'Heading 2', class: 'text-2xl font-bold', sample: 'Section Heading', size: '24px' },
    { name: 'Heading 3', class: 'text-xl font-semibold', sample: 'Subsection Title', size: '20px' },
    { name: 'Heading 4', class: 'text-lg font-semibold', sample: 'Card Title', size: '18px' },
    { name: 'Body Large', class: 'text-base', sample: 'This is a large body text for important paragraphs and descriptions.', size: '16px' },
    { name: 'Body Regular', class: 'text-sm', sample: 'This is regular body text used for most content in the application.', size: '14px' },
    { name: 'Body Small', class: 'text-xs', sample: 'Small text for captions, labels, and secondary information.', size: '12px' },
    { name: 'Button Text', class: 'text-sm font-semibold', sample: 'Join Queue', size: '14px' },
    { name: 'Caption', class: 'text-xs text-[#64748B]', sample: 'Caption or helper text', size: '12px' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Desktop Layout */}
      <div className="w-full">
        {/* Header */}
        <div className="bg-white border-b border-[#E2E8F0] sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-8 py-6">
            <div className="flex items-center gap-6">
              <button
                onClick={onBack}
                className="w-12 h-12 rounded-2xl bg-[#F1F5F9] flex items-center justify-center hover:bg-[#E2E8F0] transition-colors"
              >
                <ArrowLeft className="w-6 h-6 text-[#0F172A]" />
              </button>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-[#0F172A]">Q-FAST Design System</h1>
                <p className="text-sm text-[#64748B] mt-1">Premium Clean SaaS UI Library v1.0.0</p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mt-6">
              <button
                onClick={() => setActiveTab('colors')}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === 'colors'
                    ? 'bg-[#4F46E5] text-white shadow-lg shadow-indigo-500/30'
                    : 'bg-white border border-[#E2E8F0] text-[#64748B] hover:border-[#4F46E5]/50'
                }`}
              >
                Colors
              </button>
              <button
                onClick={() => setActiveTab('typography')}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === 'typography'
                    ? 'bg-[#4F46E5] text-white shadow-lg shadow-indigo-500/30'
                    : 'bg-white border border-[#E2E8F0] text-[#64748B] hover:border-[#4F46E5]/50'
                }`}
              >
                Typography
              </button>
              <button
                onClick={() => setActiveTab('components')}
                className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === 'components'
                    ? 'bg-[#4F46E5] text-white shadow-lg shadow-indigo-500/30'
                    : 'bg-white border border-[#E2E8F0] text-[#64748B] hover:border-[#4F46E5]/50'
                }`}
              >
                Components
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-8 py-8">
          {activeTab === 'colors' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              {/* Primary Colors */}
              <section>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Primary Colors</h2>
                <p className="text-[#64748B] mb-6">Main brand colors used for primary actions and key UI elements.</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {colors.primary.map((color) => (
                    <div
                      key={color.hex}
                      className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all"
                    >
                      <div
                        className="w-full h-32 rounded-xl mb-4 shadow-md"
                        style={{ backgroundColor: color.hex }}
                      />
                      <h3 className="font-semibold text-[#0F172A] mb-2">{color.name}</h3>
                      <button
                        onClick={() => handleCopyColor(color.hex)}
                        className="flex items-center gap-2 text-sm text-[#64748B] hover:text-[#4F46E5] transition-colors mb-2"
                      >
                        {copiedColor === color.hex ? (
                          <>
                            <Check className="w-4 h-4 text-[#10B981]" />
                            <span className="text-[#10B981]">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>{color.hex}</span>
                          </>
                        )}
                      </button>
                      <p className="text-xs text-[#64748B]">{color.usage}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Neutral Colors */}
              <section>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Neutral Colors</h2>
                <p className="text-[#64748B] mb-6">Grayscale palette for backgrounds, borders, and text.</p>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {colors.neutral.map((color) => (
                    <div
                      key={color.hex}
                      className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all"
                    >
                      <div
                        className="w-full h-20 rounded-xl mb-3 shadow-sm border border-[#E2E8F0]"
                        style={{ backgroundColor: color.hex }}
                      />
                      <h3 className="font-semibold text-[#0F172A] text-sm mb-2">{color.name}</h3>
                      <button
                        onClick={() => handleCopyColor(color.hex)}
                        className="flex items-center gap-1 text-xs text-[#64748B] hover:text-[#4F46E5] transition-colors mb-1"
                      >
                        {copiedColor === color.hex ? (
                          <>
                            <Check className="w-3 h-3 text-[#10B981]" />
                            <span className="text-[#10B981]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>{color.hex}</span>
                          </>
                        )}
                      </button>
                      <p className="text-xs text-[#64748B] leading-snug">{color.usage}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Semantic Colors */}
              <section>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Semantic Colors</h2>
                <p className="text-[#64748B] mb-6">Colors with specific meanings for feedback and status.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {colors.semantic.map((color) => (
                    <div
                      key={color.hex}
                      className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all"
                    >
                      <div
                        className="w-full h-24 rounded-xl mb-4 shadow-md"
                        style={{ backgroundColor: color.hex }}
                      />
                      <h3 className="font-semibold text-[#0F172A] mb-2">{color.name}</h3>
                      <button
                        onClick={() => handleCopyColor(color.hex)}
                        className="flex items-center gap-2 text-sm text-[#64748B] hover:text-[#4F46E5] transition-colors mb-2"
                      >
                        {copiedColor === color.hex ? (
                          <>
                            <Check className="w-4 h-4 text-[#10B981]" />
                            <span className="text-[#10B981]">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>{color.hex}</span>
                          </>
                        )}
                      </button>
                      <p className="text-xs text-[#64748B]">{color.usage}</p>
                    </div>
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'typography' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <section>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Typography Scale</h2>
                <p className="text-[#64748B] mb-6">Consistent text styles used throughout the application.</p>
                <div className="space-y-6">
                  {typography.map((type, index) => (
                    <div
                      key={index}
                      className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm"
                    >
                      <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#E2E8F0]">
                        <div>
                          <h3 className="font-semibold text-[#0F172A]">{type.name}</h3>
                          <code className="text-xs text-[#64748B] bg-[#F1F5F9] px-2 py-1 rounded mt-1 inline-block">
                            {type.class}
                          </code>
                        </div>
                        <p className="text-xs text-[#64748B]">{type.size}</p>
                      </div>
                      <p className={`${type.class} text-[#0F172A]`}>{type.sample}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Font Weights */}
              <section>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Font Weights</h2>
                <p className="text-[#64748B] mb-6">Available font weight variations.</p>
                <div className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm space-y-4">
                  <div>
                    <code className="text-xs text-[#64748B] bg-[#F1F5F9] px-2 py-1 rounded">font-normal</code>
                    <p className="text-lg font-normal mt-2">The quick brown fox jumps over the lazy dog</p>
                  </div>
                  <div className="border-t border-[#E2E8F0] pt-4">
                    <code className="text-xs text-[#64748B] bg-[#F1F5F9] px-2 py-1 rounded">font-medium</code>
                    <p className="text-lg font-medium mt-2">The quick brown fox jumps over the lazy dog</p>
                  </div>
                  <div className="border-t border-[#E2E8F0] pt-4">
                    <code className="text-xs text-[#64748B] bg-[#F1F5F9] px-2 py-1 rounded">font-semibold</code>
                    <p className="text-lg font-semibold mt-2">The quick brown fox jumps over the lazy dog</p>
                  </div>
                  <div className="border-t border-[#E2E8F0] pt-4">
                    <code className="text-xs text-[#64748B] bg-[#F1F5F9] px-2 py-1 rounded">font-bold</code>
                    <p className="text-lg font-bold mt-2">The quick brown fox jumps over the lazy dog</p>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'components' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              {/* Buttons */}
              <section>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Buttons</h2>
                <p className="text-[#64748B] mb-6">Various button styles and states.</p>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Primary Buttons */}
                  <div className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm">
                    <h3 className="font-semibold text-[#0F172A] mb-4">Primary Buttons</h3>
                    <div className="space-y-4">
                      <button className="w-full bg-[#4F46E5] text-white rounded-2xl py-3 px-6 font-semibold hover:bg-[#6366F1] transition-all shadow-lg shadow-indigo-500/30">
                        Primary Button
                      </button>
                      <button className="w-full bg-[#4F46E5] text-white rounded-2xl py-3 px-6 font-semibold flex items-center justify-center gap-2 hover:bg-[#6366F1] transition-all shadow-lg shadow-indigo-500/30">
                        <ShoppingCart className="w-5 h-5" />
                        With Icon
                      </button>
                      <button className="w-full bg-[#94A3B8] text-white rounded-2xl py-3 px-6 font-semibold cursor-not-allowed" disabled>
                        Disabled State
                      </button>
                    </div>
                  </div>

                  {/* Secondary Buttons */}
                  <div className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm">
                    <h3 className="font-semibold text-[#0F172A] mb-4">Secondary Buttons</h3>
                    <div className="space-y-4">
                      <button className="w-full bg-white border-2 border-[#4F46E5] text-[#4F46E5] rounded-2xl py-3 px-6 font-semibold hover:bg-[#4F46E5] hover:text-white transition-all">
                        Secondary Button
                      </button>
                      <button className="w-full bg-white border border-[#E2E8F0] text-[#0F172A] rounded-2xl py-3 px-6 font-semibold hover:bg-[#F8FAFC] transition-all">
                        Outline Button
                      </button>
                      <button className="w-full bg-white border border-[#E2E8F0] text-[#EF4444] rounded-2xl py-3 px-6 font-semibold hover:bg-red-50 transition-all">
                        Destructive Action
                      </button>
                    </div>
                  </div>

                  {/* Icon Buttons */}
                  <div className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm">
                    <h3 className="font-semibold text-[#0F172A] mb-4">Icon Buttons</h3>
                    <div className="flex gap-4 flex-wrap">
                      <button className="w-12 h-12 bg-[#4F46E5] rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30 hover:bg-[#6366F1] transition-all">
                        <Heart className="w-5 h-5 text-white" />
                      </button>
                      <button className="w-12 h-12 bg-white border border-[#E2E8F0] rounded-2xl flex items-center justify-center hover:bg-[#F8FAFC] transition-all">
                        <Bell className="w-5 h-5 text-[#0F172A]" />
                      </button>
                      <button className="w-12 h-12 bg-[#F1F5F9] rounded-2xl flex items-center justify-center hover:bg-[#E2E8F0] transition-all">
                        <Search className="w-5 h-5 text-[#0F172A]" />
                      </button>
                      <button className="w-12 h-12 bg-gradient-to-br from-[#4F46E5] to-[#6366F1] rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                        <User className="w-5 h-5 text-white" />
                      </button>
                    </div>
                  </div>

                  {/* Small Buttons */}
                  <div className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm">
                    <h3 className="font-semibold text-[#0F172A] mb-4">Small Buttons</h3>
                    <div className="space-y-3">
                      <button className="bg-[#4F46E5] text-white rounded-xl py-2 px-4 text-sm font-semibold hover:bg-[#6366F1] transition-all shadow-md shadow-indigo-500/20">
                        Small Primary
                      </button>
                      <button className="bg-white border border-[#E2E8F0] text-[#0F172A] rounded-xl py-2 px-4 text-sm font-semibold hover:bg-[#F8FAFC] transition-all">
                        Small Outline
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Form Elements */}
              <section>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Form Elements</h2>
                <p className="text-[#64748B] mb-6">Input fields and form components.</p>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Text Inputs */}
                  <div className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm">
                    <h3 className="font-semibold text-[#0F172A] mb-4">Text Inputs</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-[#0F172A] mb-2">Default Input</label>
                        <input
                          type="text"
                          placeholder="Enter your text"
                          className="w-full px-4 py-3 border border-[#E2E8F0] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#0F172A] mb-2">With Icon</label>
                        <div className="relative">
                          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3B8]" />
                          <input
                            type="text"
                            placeholder="Search..."
                            className="w-full pl-12 pr-4 py-3 border border-[#E2E8F0] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent transition-all"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#0F172A] mb-2">Disabled Input</label>
                        <input
                          type="text"
                          placeholder="Disabled"
                          disabled
                          className="w-full px-4 py-3 border border-[#E2E8F0] rounded-2xl bg-[#F8FAFC] text-[#94A3B8] cursor-not-allowed"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Textarea */}
                  <div className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm">
                    <h3 className="font-semibold text-[#0F172A] mb-4">Textarea</h3>
                    <div>
                      <label className="block text-sm font-medium text-[#0F172A] mb-2">Message</label>
                      <textarea
                        placeholder="Enter your message..."
                        rows={5}
                        className="w-full px-4 py-3 border border-[#E2E8F0] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Cards */}
              <section>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Cards</h2>
                <p className="text-[#64748B] mb-6">Different card layouts and styles.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Basic Card */}
                  <div className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all">
                    <h3 className="font-semibold text-[#0F172A] mb-2">Basic Card</h3>
                    <p className="text-sm text-[#64748B]">
                      A simple card with border and shadow. Perfect for content containers.
                    </p>
                  </div>

                  {/* Icon Card */}
                  <div className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all">
                    <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
                      <Star className="w-6 h-6 text-[#4F46E5]" />
                    </div>
                    <h3 className="font-semibold text-[#0F172A] mb-2">Icon Card</h3>
                    <p className="text-sm text-[#64748B]">
                      Card with icon and content.
                    </p>
                  </div>

                  {/* Gradient Card */}
                  <div className="bg-gradient-to-br from-[#4F46E5] to-[#6366F1] rounded-2xl p-6 shadow-lg shadow-indigo-500/30">
                    <h3 className="font-semibold text-white mb-2">Gradient Card</h3>
                    <p className="text-sm text-indigo-100">
                      Card with gradient background for highlighted content.
                    </p>
                  </div>

                  {/* Info Card with Stats */}
                  <div className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-[#0F172A]">Merchant Name</h3>
                      <div className="flex items-center gap-1 bg-[#FFF5E6] px-2 py-1 rounded-lg">
                        <Star className="w-3 h-3 text-[#FFA500] fill-[#FFA500]" />
                        <span className="text-xs font-semibold text-[#0F172A]">4.8</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#64748B] mb-2">
                      <MapPin className="w-4 h-4" />
                      <span>123 Main Street</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#64748B]">
                      <Clock className="w-4 h-4" />
                      <span>15 min wait</span>
                    </div>
                  </div>

                  {/* Glassmorphism Card */}
                  <div className="bg-white/60 backdrop-blur-xl border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm" style={{ backdropFilter: 'blur(20px)' }}>
                    <h3 className="font-semibold text-[#0F172A] mb-2">Glassmorphism</h3>
                    <p className="text-sm text-[#64748B]">
                      Card with glass effect and backdrop blur.
                    </p>
                  </div>

                  {/* Elevated Card */}
                  <div className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-2xl">
                    <h3 className="font-semibold text-[#0F172A] mb-2">Elevated Card</h3>
                    <p className="text-sm text-[#64748B]">
                      Card with larger shadow for emphasis.
                    </p>
                  </div>
                </div>
              </section>

              {/* Badges & Pills */}
              <section>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Badges & Pills</h2>
                <p className="text-[#64748B] mb-6">Status indicators and labels.</p>
                
                <div className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm">
                  <div className="flex flex-wrap gap-3">
                    <span className="bg-[#EEF2FF] text-[#4F46E5] px-4 py-2 rounded-full text-sm font-semibold">
                      Primary Badge
                    </span>
                    <span className="bg-emerald-100 text-[#10B981] px-4 py-2 rounded-full text-sm font-semibold">
                      Success
                    </span>
                    <span className="bg-[#FFF5E6] text-[#FFA500] px-4 py-2 rounded-full text-sm font-semibold">
                      Warning
                    </span>
                    <span className="bg-red-100 text-[#EF4444] px-4 py-2 rounded-full text-sm font-semibold">
                      Error
                    </span>
                    <span className="bg-[#F1F5F9] text-[#64748B] px-4 py-2 rounded-full text-sm font-semibold">
                      Neutral
                    </span>
                    <span className="bg-white border border-[#E2E8F0] text-[#0F172A] px-4 py-2 rounded-full text-sm font-semibold">
                      Outline
                    </span>
                  </div>
                </div>
              </section>

              {/* Spacing & Border Radius */}
              <section>
                <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Design Tokens</h2>
                <p className="text-[#64748B] mb-6">Border radius and spacing values.</p>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Border Radius */}
                  <div className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm">
                    <h3 className="font-semibold text-[#0F172A] mb-4">Border Radius</h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-[#4F46E5] rounded-xl"></div>
                        <div>
                          <code className="text-sm text-[#64748B]">rounded-xl</code>
                          <p className="text-xs text-[#64748B]">12px - Small elements</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-[#4F46E5] rounded-2xl"></div>
                        <div>
                          <code className="text-sm text-[#64748B]">rounded-2xl</code>
                          <p className="text-xs text-[#64748B]">16px - Buttons, cards</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-[#4F46E5] rounded-3xl"></div>
                        <div>
                          <code className="text-sm text-[#64748B]">rounded-3xl</code>
                          <p className="text-xs text-[#64748B]">24px - Large cards</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-[#4F46E5] rounded-[2rem]"></div>
                        <div>
                          <code className="text-sm text-[#64748B]">rounded-[2rem]</code>
                          <p className="text-xs text-[#64748B]">32px - Extra large</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Shadows */}
                  <div className="bg-white border-[0.54px] border-[#E2E8F0] rounded-2xl p-6 shadow-sm">
                    <h3 className="font-semibold text-[#0F172A] mb-4">Shadows</h3>
                    <div className="space-y-4">
                      <div className="w-full h-16 bg-white border border-[#E2E8F0] rounded-2xl shadow-sm flex items-center px-4">
                        <code className="text-sm text-[#64748B]">shadow-sm</code>
                      </div>
                      <div className="w-full h-16 bg-white rounded-2xl shadow-lg flex items-center px-4">
                        <code className="text-sm text-[#64748B]">shadow-lg</code>
                      </div>
                      <div className="w-full h-16 bg-white rounded-2xl shadow-xl flex items-center px-4">
                        <code className="text-sm text-[#64748B]">shadow-xl</code>
                      </div>
                      <div className="w-full h-16 bg-[#4F46E5] rounded-2xl shadow-lg shadow-indigo-500/30 flex items-center px-4">
                        <code className="text-sm text-white">shadow-lg shadow-indigo-500/30</code>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-white border-t border-[#E2E8F0] mt-16">
          <div className="max-w-7xl mx-auto px-8 py-8">
            <div className="text-center text-sm text-[#64748B]">
              <p className="mb-2">Q-FAST Design System • Premium Clean SaaS UI Library</p>
              <p className="text-xs">Built with React, Tailwind CSS v4, and Motion</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}