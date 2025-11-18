'use client'

import { useLanguage } from '../contexts/LanguageContext'

const languages = [
  { code: 'en' as const, name: 'English', flag: '🇺🇸' },
  { code: 'th' as const, name: 'ไทย', flag: '🇹🇭' },
  { code: 'ar' as const, name: 'العربية', flag: '🇸🇦' }
]

export function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-secondary-600">{t('language')}:</span>
      <div className="flex gap-1">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              language === lang.code
                ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-soft'
                : 'bg-white text-secondary-700 border border-secondary-200 hover:bg-secondary-50'
            }`}
            title={lang.name}
          >
            <span className="text-base">{lang.flag}</span>
          </button>
        ))}
      </div>
    </div>
  )
}