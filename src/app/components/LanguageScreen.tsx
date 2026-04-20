import { ArrowLeft, Check } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';

interface LanguageScreenProps {
  onBack: () => void;
}

export function LanguageScreen({ onBack }: LanguageScreenProps) {
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const languages = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia' },
    { code: 'es', name: 'Spanish', nativeName: 'Español' },
    { code: 'fr', name: 'French', nativeName: 'Français' },
    { code: 'de', name: 'German', nativeName: 'Deutsch' },
    { code: 'ja', name: 'Japanese', nativeName: '日本語' },
    { code: 'ko', name: 'Korean', nativeName: '한국어' },
    { code: 'zh', name: 'Chinese', nativeName: '中文' },
    { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
    { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
  ];

  const handleSelectLanguage = (code: string) => {
    setSelectedLanguage(code);
    // In real app, would save to backend and update UI language
    setTimeout(() => {
      alert(`Language changed to ${languages.find(l => l.code === code)?.name}`);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#4F46E5] to-[#6366F1] px-6 pt-12 pb-8 rounded-b-[2.5rem]">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-xl flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Language</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-2">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-sm border-[0.54px] border-[#E2E8F0] overflow-hidden"
        >
          {languages.map((language, index) => (
            <button
              key={language.code}
              onClick={() => handleSelectLanguage(language.code)}
              className={`w-full p-4 flex items-center justify-between hover:bg-[#F8FAFC] transition-colors ${
                index < languages.length - 1 ? 'border-b border-[#E2E8F0]' : ''
              }`}
            >
              <div className="text-left flex-1">
                <div className="font-semibold text-[#0F172A]">{language.nativeName}</div>
                <div className="text-sm text-[#64748B] mt-0.5">{language.name}</div>
              </div>
              
              {selectedLanguage === language.code && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="w-6 h-6 rounded-full bg-[#4F46E5] flex items-center justify-center ml-3"
                >
                  <Check className="w-4 h-4 text-white" strokeWidth={3} />
                </motion.div>
              )}
            </button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 px-4 py-3 bg-indigo-50 border border-indigo-100 rounded-2xl"
        >
          <p className="text-sm text-[#4F46E5] text-center">
            App will restart after changing language
          </p>
        </motion.div>
      </div>
    </div>
  );
}
