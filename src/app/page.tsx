'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { LanguageProvider, useLanguage } from './contexts/LanguageContext'
import { LanguageSelector } from './components/LanguageSelector'

const TOTAL_AYAHS = 6236
const MOBILE_COLUMNS = 10
const DESKTOP_COLUMNS = 20

interface MemorizedAyahs {
  [key: number]: boolean
}

interface SelectionRange {
  start: number | null
  end: number | null
}

const SURAH_INFO = [
  { name: "Al-Fatihah", ayahs: 7 },
  { name: "Al-Baqarah", ayahs: 286 },
  { name: "Aal-e-Imran", ayahs: 200 },
  { name: "An-Nisa", ayahs: 176 },
  { name: "Al-Ma'idah", ayahs: 120 },
  { name: "Al-An'am", ayahs: 165 },
  { name: "Al-A'raf", ayahs: 206 },
  { name: "Al-Anfal", ayahs: 75 },
  { name: "At-Tawbah", ayahs: 129 },
  { name: "Yunus", ayahs: 109 },
  { name: "Hud", ayahs: 123 },
  { name: "Yusuf", ayahs: 111 },
  { name: "Ar-Ra'd", ayahs: 43 },
  { name: "Ibrahim", ayahs: 52 },
  { name: "Al-Hijr", ayahs: 99 },
  { name: "An-Nahl", ayahs: 128 },
  { name: "Al-Isra", ayahs: 111 },
  { name: "Al-Kahf", ayahs: 110 },
  { name: "Maryam", ayahs: 98 },
  { name: "Ta-Ha", ayahs: 135 },
  { name: "Al-Anbiya", ayahs: 112 },
  { name: "Al-Hajj", ayahs: 78 },
  { name: "Al-Mu'minun", ayahs: 118 },
  { name: "An-Nur", ayahs: 64 },
  { name: "Al-Furqan", ayahs: 77 },
  { name: "Ash-Shu'ara", ayahs: 227 },
  { name: "An-Naml", ayahs: 93 },
  { name: "Al-Qasas", ayahs: 88 },
  { name: "Al-Ankabut", ayahs: 69 },
  { name: "Ar-Rum", ayahs: 60 },
  { name: "Luqman", ayahs: 34 },
  { name: "As-Sajda", ayahs: 30 },
  { name: "Al-Ahzab", ayahs: 73 },
  { name: "Saba", ayahs: 54 },
  { name: "Fatir", ayahs: 45 },
  { name: "Ya-Sin", ayahs: 83 },
  { name: "As-Saffat", ayahs: 182 },
  { name: "Sad", ayahs: 88 },
  { name: "Az-Zumar", ayahs: 75 },
  { name: "Ghafir", ayahs: 85 },
  { name: "Fussilat", ayahs: 54 },
  { name: "Ash-Shura", ayahs: 53 },
  { name: "Az-Zukhruf", ayahs: 89 },
  { name: "Ad-Dukhan", ayahs: 59 },
  { name: "Al-Jathiya", ayahs: 37 },
  { name: "Al-Ahqaf", ayahs: 35 },
  { name: "Muhammad", ayahs: 38 },
  { name: "Al-Fath", ayahs: 29 },
  { name: "Al-Hujurat", ayahs: 18 },
  { name: "Qaf", ayahs: 45 },
  { name: "Adh-Dhariyat", ayahs: 60 },
  { name: "At-Tur", ayahs: 49 },
  { name: "An-Najm", ayahs: 62 },
  { name: "Al-Qamar", ayahs: 55 },
  { name: "Ar-Rahman", ayahs: 78 },
  { name: "Al-Waqi'a", ayahs: 96 },
  { name: "Al-Hadid", ayahs: 29 },
  { name: "Al-Mujadila", ayahs: 22 },
  { name: "Al-Hashr", ayahs: 24 },
  { name: "Al-Mumtahina", ayahs: 13 },
  { name: "As-Saff", ayahs: 14 },
  { name: "Al-Jumu'a", ayahs: 11 },
  { name: "Al-Munafiqun", ayahs: 11 },
  { name: "At-Taghabun", ayahs: 18 },
  { name: "At-Talaq", ayahs: 12 },
  { name: "At-Tahrim", ayahs: 12 },
  { name: "Al-Mulk", ayahs: 30 },
  { name: "Al-Qalam", ayahs: 52 },
  { name: "Al-Haqqah", ayahs: 52 },
  { name: "Al-Ma'arij", ayahs: 44 },
  { name: "Nuh", ayahs: 28 },
  { name: "Al-Jinn", ayahs: 28 },
  { name: "Al-Muzzammil", ayahs: 20 },
  { name: "Al-Muddaththir", ayahs: 56 },
  { name: "Al-Qiyamah", ayahs: 40 },
  { name: "Al-Insan", ayahs: 31 },
  { name: "Al-Mursalat", ayahs: 50 },
  { name: "An-Naba", ayahs: 40 },
  { name: "An-Nazi'at", ayahs: 46 },
  { name: "Abasa", ayahs: 42 },
  { name: "At-Takwir", ayahs: 29 },
  { name: "Al-Infitar", ayahs: 19 },
  { name: "Al-Mutaffifin", ayahs: 36 },
  { name: "Al-Inshiqaq", ayahs: 25 },
  { name: "Al-Buruj", ayahs: 22 },
  { name: "At-Tariq", ayahs: 17 },
  { name: "Al-A'la", ayahs: 19 },
  { name: "Al-Ghashiyah", ayahs: 26 },
  { name: "Al-Fajr", ayahs: 30 },
  { name: "Al-Balad", ayahs: 20 },
  { name: "Ash-Shams", ayahs: 15 },
  { name: "Al-Lail", ayahs: 21 },
  { name: "Ad-Dhuha", ayahs: 11 },
  { name: "Al-Inshirah", ayahs: 8 },
  { name: "At-Tin", ayahs: 8 },
  { name: "Al-Alaq", ayahs: 19 },
  { name: "Al-Qadr", ayahs: 5 },
  { name: "Al-Bayyinah", ayahs: 8 },
  { name: "Az-Zalzalah", ayahs: 8 },
  { name: "Al-Adiyat", ayahs: 11 },
  { name: "Al-Qari'a", ayahs: 11 },
  { name: "At-Takathur", ayahs: 8 },
  { name: "Al-Asr", ayahs: 3 },
  { name: "Al-Humazah", ayahs: 9 },
  { name: "Al-Fil", ayahs: 5 },
  { name: "Quraysh", ayahs: 4 },
  { name: "Al-Ma'un", ayahs: 7 },
  { name: "Al-Kawthar", ayahs: 3 },
  { name: "Al-Kafirun", ayahs: 6 },
  { name: "An-Nasr", ayahs: 3 },
  { name: "Al-Masad", ayahs: 5 },
  { name: "Al-Ikhlas", ayahs: 4 },
  { name: "Al-Falaq", ayahs: 5 },
  { name: "An-Nas", ayahs: 6 }
]

function HomePage() {
  const [memorizedAyahs, setMemorizedAyahs] = useState<MemorizedAyahs>({})
  const [selectionRange, setSelectionRange] = useState<SelectionRange>({ start: null, end: null })
  const [showFloatingConfirm, setShowFloatingConfirm] = useState(false)
  const [columns, setColumns] = useState(MOBILE_COLUMNS)
  const containerRef = useRef<HTMLDivElement>(null)
  const { t } = useLanguage()

  useEffect(() => {
    const updateColumns = () => {
      setColumns(window.innerWidth >= 768 ? DESKTOP_COLUMNS : MOBILE_COLUMNS)
    }

    updateColumns()
    window.addEventListener('resize', updateColumns)
    return () => window.removeEventListener('resize', updateColumns)
  }, [])

  useEffect(() => {
    const stored = localStorage.getItem('memorizedAyahs')
    if (stored) {
      setMemorizedAyahs(JSON.parse(stored))
    }
  }, [])

  const getGlobalAyahNumber = useCallback((surahIndex: number, ayahInSurah: number) => {
    let globalNumber = 0
    for (let i = 0; i < surahIndex; i++) {
      globalNumber += SURAH_INFO[i].ayahs
    }
    return globalNumber + ayahInSurah
  }, [])

  const getSelectedAyahs = useCallback(() => {
    if (!selectionRange.start || !selectionRange.end) return []
    
    const start = Math.min(selectionRange.start, selectionRange.end)
    const end = Math.max(selectionRange.start, selectionRange.end)
    return Array.from({ length: end - start + 1 }, (_, i) => start + i)
  }, [selectionRange])

  const selectAyah = (globalAyahNumber: number) => {
    // Prevent double taps on mobile
    event?.preventDefault()
    
    if (selectionRange.start === null) {
      // First selection
      setSelectionRange({ start: globalAyahNumber, end: null })
      setShowFloatingConfirm(false)
    } else if (selectionRange.end === null) {
      // Second selection - complete the range
      if (globalAyahNumber === selectionRange.start) {
        // Clicked same ayah - clear selection
        setSelectionRange({ start: null, end: null })
        setShowFloatingConfirm(false)
      } else {
        // Complete the range
        setSelectionRange({ ...selectionRange, end: globalAyahNumber })
        setShowFloatingConfirm(true)
      }
    } else {
      // Already have complete range - start new selection
      setSelectionRange({ start: globalAyahNumber, end: null })
      setShowFloatingConfirm(false)
    }
  }

  const applyMemorize = () => {
    const selectedAyahs = getSelectedAyahs()
    if (selectedAyahs.length === 0) return

    const updated = { ...memorizedAyahs }
    selectedAyahs.forEach(ayah => {
      updated[ayah] = true
    })
    
    setMemorizedAyahs(updated)
    localStorage.setItem('memorizedAyahs', JSON.stringify(updated))
    setSelectionRange({ start: null, end: null })
    setShowFloatingConfirm(false)
  }

  const applyUnmemorize = () => {
    const selectedAyahs = getSelectedAyahs()
    if (selectedAyahs.length === 0) return

    const updated = { ...memorizedAyahs }
    selectedAyahs.forEach(ayah => {
      updated[ayah] = false
    })
    
    setMemorizedAyahs(updated)
    localStorage.setItem('memorizedAyahs', JSON.stringify(updated))
    setSelectionRange({ start: null, end: null })
    setShowFloatingConfirm(false)
  }

  const clearSelection = () => {
    setSelectionRange({ start: null, end: null })
    setShowFloatingConfirm(false)
  }

  const isAyahSelected = (globalAyahNumber: number) => {
    if (!selectionRange.start) return false
    
    if (!selectionRange.end) {
      // Only first ayah selected
      return globalAyahNumber === selectionRange.start
    }
    
    // Range selected
    const start = Math.min(selectionRange.start, selectionRange.end)
    const end = Math.max(selectionRange.start, selectionRange.end)
    return globalAyahNumber >= start && globalAyahNumber <= end
  }

  const totalMemorized = Object.keys(memorizedAyahs).filter(k => memorizedAyahs[Number(k)]).length
  const progressPercentage = Math.round((totalMemorized / TOTAL_AYAHS) * 100)

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-white to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="text-center mb-12 animate-fade-in">
          <div className="mb-8">
            <div className="flex justify-center mb-4">
              <LanguageSelector />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600 mb-4">
              {t('title')}
            </h1>
            <p className="text-lg sm:text-xl text-secondary-600 max-w-2xl mx-auto mb-6">
              {t('description')}
            </p>
            
            {selectionRange.start !== null && (
              <div className="text-sm text-secondary-600 mb-4">
                {selectionRange.end === null
                  ? `${t('firstAyahSelected')} (${selectionRange.start}). ${t('clickSecondAyah')}.`
                  : `${t('rangeSelected')}: ${Math.min(selectionRange.start, selectionRange.end)} - ${Math.max(selectionRange.start, selectionRange.end)} (${getSelectedAyahs().length} ${t('ayahs')})`
                }
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-soft p-8 max-w-4xl mx-auto animate-slide-up">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-1">{TOTAL_AYAHS.toLocaleString()}</div>
                <div className="text-sm text-secondary-500">{t('totalAyahs')}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent-600 mb-1">{totalMemorized.toLocaleString()}</div>
                <div className="text-sm text-secondary-500">{t('memorized')}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary-700 mb-1">{progressPercentage}%</div>
                <div className="text-sm text-secondary-500">{t('progress')}</div>
              </div>
            </div>
            
            <div className="w-full bg-secondary-200 rounded-full h-3 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-1000 ease-out animate-scale-in"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        </header>

        <div className="space-y-8" ref={containerRef}>
          {SURAH_INFO.map((surah, surahIndex) => (
            <div 
              key={surahIndex} 
              className="bg-white rounded-xl shadow-soft p-6 hover:shadow-medium transition-shadow duration-300 animate-slide-up"
              style={{ animationDelay: `${surahIndex * 50}ms` }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-secondary-800">
                  <span className="text-primary-600">{t('surah')} {surahIndex + 1}.</span> {surah.name}
                </h2>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-secondary-500">
                    {surah.ayahs} {t('ayahs')}
                  </span>
                  <div className="h-2 w-2 bg-primary-400 rounded-full animate-pulse" />
                </div>
              </div>
              
              <div className="space-y-2">
                {Array.from({ length: Math.ceil(surah.ayahs / columns) }, (_, rowIndex) => (
                  <div key={rowIndex} className="ayah-grid">
                    {Array.from({ length: Math.min(columns, surah.ayahs - rowIndex * columns) }, (_, colIndex) => {
                      const ayahInSurah = rowIndex * columns + colIndex + 1
                      const globalAyahNumber = getGlobalAyahNumber(surahIndex, ayahInSurah)
                      const isMemorized = memorizedAyahs[globalAyahNumber]
                      const isSelected = isAyahSelected(globalAyahNumber)
                      
                      let cellClass = 'ayah-cell cursor-pointer'
                      
                      if (isSelected) {
                        cellClass += ' ring-2 ring-accent-500 ring-offset-2'
                        if (isMemorized) {
                          cellClass += ' bg-accent-600 text-white'
                        } else {
                          cellClass += ' bg-accent-100 text-accent-700'
                        }
                      } else if (isMemorized) {
                        cellClass += ' ayah-cell-memorized'
                      } else {
                        cellClass += ' ayah-cell-unmemorized'
                      }
                      
                      return (
                        <div
                          key={ayahInSurah}
                          className={cellClass}
                          title={`${surahIndex + 1}:${ayahInSurah} - Ayah ${globalAyahNumber}${isSelected ? ' (Selected)' : ''}`}
                          onClick={() => selectAyah(globalAyahNumber)}
                        >
                          {ayahInSurah}
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {showFloatingConfirm && (
          <>
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 z-40 animate-fade-in"
              onClick={clearSelection}
            />
            <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 animate-slide-up">
              <div className="bg-white rounded-2xl shadow-medium p-4 flex items-center gap-3">
                <button
                  onClick={applyUnmemorize}
                  className="px-4 py-3 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white rounded-xl font-medium shadow-soft hover:shadow-medium transition-all duration-200 text-sm"
                >
                  {t('unmemorizeButton')} ({getSelectedAyahs().length})
                </button>
                <button
                  onClick={applyMemorize}
                  className="px-4 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-medium shadow-soft hover:shadow-medium transition-all duration-200 text-sm"
                >
                  {t('memorizeButton')} ({getSelectedAyahs().length})
                </button>
                <button
                  onClick={clearSelection}
                  className="px-4 py-3 bg-white text-secondary-700 border border-secondary-200 rounded-xl font-medium hover:bg-secondary-50 transition-all duration-200 text-sm"
                >
                  {t('cancelButton')}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <LanguageProvider>
      <HomePage />
    </LanguageProvider>
  )
}