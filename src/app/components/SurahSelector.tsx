'use client'

import { useLanguage } from '../contexts/LanguageContext'
import { SURAH_DATA, getSurahName } from '@/data/surahs'

interface SurahSelectorProps {
  onSelect: (surahNumber: number) => void
}

export function SurahSelector({ onSelect }: SurahSelectorProps) {
  const { t, language } = useLanguage()

  const handleSelection = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const surahNumber = parseInt(event.target.value, 10)
    if (!isNaN(surahNumber)) {
      onSelect(surahNumber)
    }
  }

  return (
    <div className="w-full max-w-xs mx-auto">
      <label htmlFor="surah-selector" className="sr-only">
        {t('selectSurah')}
      </label>
      <select
        id="surah-selector"
        onChange={handleSelection}
        className="block w-full pl-3 pr-10 py-2 text-base border-secondary-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md shadow-sm"
        defaultValue=""
      >
        <option value="" disabled>
          {t('selectSurah')}
        </option>
        {SURAH_DATA.map(surah => (
          <option key={surah.number} value={surah.number}>
            {surah.number}. {getSurahName(surah.number, language)}
          </option>
        ))}
      </select>
    </div>
  )
}
