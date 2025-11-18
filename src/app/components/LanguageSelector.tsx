'use client'

import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'

const languages = [
  { code: 'en' as const, name: 'English', flag: '🇺🇸' },
  { code: 'th' as const, name: 'ไทย', flag: '🇹🇭' },
  { code: 'ar' as const, name: 'العربية', flag: '🇸🇦' }
]

export function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  const currentLang = languages.find(lang => lang.code === language)

  const handleLanguageSelect = (langCode: typeof language) => {
    setLanguage(langCode)
    setIsOpen(false)
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-secondary-600">{t('language')}:</span>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="px-4 py-2 bg-white border border-secondary-200 rounded-lg text-sm font-medium text-secondary-700 hover:bg-secondary-50 transition-all duration-200 shadow-soft flex items-center gap-2"
        >
          <span className="text-base">{currentLang?.flag}</span>
          <span>{currentLang?.name}</span>
          <svg 
            className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setIsOpen(false)}
            />
            <div className="absolute top-full mt-2 bg-white border border-secondary-200 rounded-lg shadow-medium z-20 min-w-[150px]">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageSelect(lang.code)}
                  className={`w-full px-4 py-2 text-left text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                    language === lang.code
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-secondary-700 hover:bg-secondary-50'
                  }`}
                >
                  <span className="text-base">{lang.flag}</span>
                  <span>{lang.name}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}