'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { FixedSizeList } from 'react-window'
import { LanguageProvider, useLanguage } from './contexts/LanguageContext'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { MemorizationProvider, useMemorization } from './contexts/MemorizationContext'
import { LanguageSelector } from './components/LanguageSelector'
import { AuthButton } from './components/AuthButton'
import { LoginDialog } from './components/LoginDialog'
import { SurahSelector } from './components/SurahSelector'
import { SURAH_DATA, getSurahName } from '../data/surahs'

const TOTAL_AYAHS = 6236
const MOBILE_COLUMNS = 10
const DESKTOP_COLUMNS = 20

interface SelectionRange {
  start: number | null
  end: number | null
}

const getGlobalAyahNumber = (surahIndex: number, ayahInSurah: number) => {
  let globalNumber = 0
  for (let i = 0; i < surahIndex; i++) {
    globalNumber += SURAH_DATA[i].ayahs
  }
  return globalNumber + ayahInSurah
}

function HomePage() {
  const [selectionRange, setSelectionRange] = useState<SelectionRange>({ start: null, end: null })
  const [showFloatingConfirm, setShowFloatingConfirm] = useState(false)
  const [showLoginDialog, setShowLoginDialog] = useState(false)
  const [columns, setColumns] = useState(DESKTOP_COLUMNS)
  const [windowWidth, setWindowWidth] = useState(0)
  const listRef = useRef<FixedSizeList>(null)
  const { t, language } = useLanguage()
  const { user } = useAuth()
  const { memorizedAyahs, toggleMemorized } = useMemorization()

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth)
      setColumns(window.innerWidth >= 768 ? DESKTOP_COLUMNS : MOBILE_COLUMNS)
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const FIXED_ITEM_HEIGHT = 300

  const handleSurahSelect = (surahNumber: number) => {
    const surahIndex = SURAH_DATA.findIndex(s => s.number === surahNumber)
    if (listRef.current && surahIndex !== -1) {
      listRef.current.scrollToItem(surahIndex, 'start')
    }
  }

  const getSelectedAyahs = useCallback(() => {
    if (!selectionRange.start || !selectionRange.end) return []
    const start = Math.min(selectionRange.start, selectionRange.end)
    const end = Math.max(selectionRange.start, selectionRange.end)
    return Array.from({ length: end - start + 1 }, (_, i) => start + i)
  }, [selectionRange])

  const selectAyah = (globalAyahNumber: number) => {
    if (!user) {
      setShowLoginDialog(true)
      return
    }
    event?.preventDefault()
    if (selectionRange.start === null) {
      setSelectionRange({ start: globalAyahNumber, end: null })
      setShowFloatingConfirm(false)
    } else if (selectionRange.end === null) {
      if (globalAyahNumber === selectionRange.start) {
        setSelectionRange({ start: globalAyahNumber, end: globalAyahNumber })
        setShowFloatingConfirm(true)
      } else {
        setSelectionRange({ ...selectionRange, end: globalAyahNumber })
        setShowFloatingConfirm(true)
      }
    } else {
      if (globalAyahNumber === selectionRange.start || globalAyahNumber === selectionRange.end) {
        setSelectionRange({ start: null, end: null })
        setShowFloatingConfirm(false)
      } else {
        setSelectionRange({ start: globalAyahNumber, end: null })
        setShowFloatingConfirm(false)
      }
    }
  }

  const applyMemorize = async () => {
    const selectedAyahs = getSelectedAyahs()
    if (selectedAyahs.length === 0) return
    await toggleMemorized(selectedAyahs, true)
    setSelectionRange({ start: null, end: null })
    setShowFloatingConfirm(false)
  }

  const applyUnmemorize = async () => {
    const selectedAyahs = getSelectedAyahs()
    if (selectedAyahs.length === 0) return
    await toggleMemorized(selectedAyahs, false)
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
      return globalAyahNumber === selectionRange.start
    }
    const start = Math.min(selectionRange.start, selectionRange.end)
    const end = Math.max(selectionRange.start, selectionRange.end)
    return globalAyahNumber >= start && globalAyahNumber <= end
  }

  const totalMemorized = Object.keys(memorizedAyahs).filter(k => memorizedAyahs[Number(k)]).length
  const progressPercentage = Math.round((totalMemorized / TOTAL_AYAHS) * 100)

  const SurahRow = ({ index, style }: { index: number; style: React.CSSProperties }) => {
    const surah = SURAH_DATA[index]
    const surahIndex = index

    return (
      <div style={style}>
        <div
          className="bg-white rounded-xl shadow-soft p-6 hover:shadow-medium transition-shadow duration-300 animate-slide-up"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-secondary-800">
              <span className="text-primary-600">{t('surah')} {surah.number}.</span> {getSurahName(surah.number, language)}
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
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-white to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="text-center mb-12 animate-fade-in">
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <div className="flex justify-center flex-1">
                <LanguageSelector />
              </div>
              <AuthButton />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-600 mb-4" style={{ lineHeight: 1.5 }}>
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
            <div className="mb-6">
              <SurahSelector onSelect={handleSurahSelect} />
            </div>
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

        <main>
          {windowWidth > 0 && (
            <FixedSizeList
              ref={listRef}
              height={window.innerHeight}
              itemCount={SURAH_DATA.length}
              itemSize={FIXED_ITEM_HEIGHT}
              width="100%"
            >
              {SurahRow}
            </FixedSizeList>
          )}
        </main>

        {showFloatingConfirm && (
          <>
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-40 animate-fade-in"
              onClick={clearSelection}
            />
            <div className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up sm:bottom-8 sm:left-1/2 sm:transform sm:-translate-x-1/2 sm:max-w-md">
              <div className="bg-white rounded-t-2xl sm:rounded-2xl shadow-medium p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 sm:max-w-md mx-auto sm:flex-nowrap">
                <button
                  onClick={applyUnmemorize}
                  className="w-full sm:w-auto px-3 py-4 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white rounded-xl font-medium shadow-soft hover:shadow-medium transition-all duration-200 text-sm sm:text-base min-w-[100px]"
                >
                  {t('unmemorizeButton')} ({getSelectedAyahs().length})
                </button>
                <button
                  onClick={applyMemorize}
                  className="w-full sm:w-auto px-3 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-medium shadow-soft hover:shadow-medium transition-all duration-200 text-sm sm:text-base min-w-[100px]"
                >
                  {t('memorizeButton')} ({getSelectedAyahs().length})
                </button>
                <button
                  onClick={clearSelection}
                  className="w-full sm:w-auto px-4 py-4 bg-white text-secondary-700 border border-secondary-200 rounded-xl font-medium hover:bg-secondary-50 transition-all duration-200 text-sm sm:text-base min-w-[80px]"
                >
                  {t('cancelButton')}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
      <LoginDialog 
        isOpen={showLoginDialog}
        onClose={() => setShowLoginDialog(false)}
      />
    </div>
  )
}

export default function Home() {
  return (
    <AuthProvider>
      <MemorizationProvider>
        <LanguageProvider>
          <HomePage />
        </LanguageProvider>
      </MemorizationProvider>
    </AuthProvider>
  )
}
