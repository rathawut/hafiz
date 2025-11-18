'use client'

import { useState, useEffect } from 'react'

const TOTAL_AYAHS = 6236
const COLUMNS = 25

interface MemorizedAyahs {
  [key: number]: boolean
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

export default function Home() {
  const [memorizedAyahs, setMemorizedAyahs] = useState<MemorizedAyahs>({})

  useEffect(() => {
    const stored = localStorage.getItem('memorizedAyahs')
    if (stored) {
      setMemorizedAyahs(JSON.parse(stored))
    }
  }, [])

  const toggleAyah = (globalAyahNumber: number) => {
    const updated = { ...memorizedAyahs, [globalAyahNumber]: !memorizedAyahs[globalAyahNumber] }
    setMemorizedAyahs(updated)
    localStorage.setItem('memorizedAyahs', JSON.stringify(updated))
  }

  const getGlobalAyahNumber = (surahIndex: number, ayahInSurah: number) => {
    let globalNumber = 0
    for (let i = 0; i < surahIndex; i++) {
      globalNumber += SURAH_INFO[i].ayahs
    }
    return globalNumber + ayahInSurah
  }

  const totalMemorized = Object.keys(memorizedAyahs).filter(k => memorizedAyahs[Number(k)]).length

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb', padding: '32px 0' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px' }}>
        <h1 style={{ fontSize: '30px', fontWeight: 'bold', textAlign: 'center', marginBottom: '32px' }}>
          Quran Memorization Tracker
        </h1>
        <p style={{ textAlign: 'center', marginBottom: '32px', color: '#6b7280' }}>
          Click on any ayah to mark it as memorized
        </p>
        
        <div style={{ marginBottom: '32px', textAlign: 'center', color: '#6b7280' }}>
          <p>Total Ayahs: {TOTAL_AYAHS}</p>
          <p>Memorized: {totalMemorized}</p>
        </div>

        {SURAH_INFO.map((surah, surahIndex) => (
          <div key={surahIndex} style={{ marginBottom: '48px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px', color: '#1f2937' }}>
              Surah {surahIndex + 1}. {surah.name} ({surah.ayahs} ayahs)
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {Array.from({ length: Math.ceil(surah.ayahs / COLUMNS) }, (_, rowIndex) => (
                <div key={rowIndex} style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                  {Array.from({ length: Math.min(COLUMNS, surah.ayahs - rowIndex * COLUMNS) }, (_, colIndex) => {
                    const ayahInSurah = rowIndex * COLUMNS + colIndex + 1
                    const globalAyahNumber = getGlobalAyahNumber(surahIndex, ayahInSurah)
                    const isMemorized = memorizedAyahs[globalAyahNumber]
                    
                    return (
                      <div
                        key={ayahInSurah}
                        style={{
                          width: '40px',
                          height: '40px',
                          border: '1px solid #d1d5db',
                          cursor: 'pointer',
                          backgroundColor: isMemorized ? '#10b981' : '#e5e7eb',
                          transition: 'all 0.2s',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '12px',
                          fontWeight: 'bold',
                          color: isMemorized ? 'white' : '#6b7280'
                        }}
                        title={`${surahIndex + 1}:${ayahInSurah} - Ayah ${globalAyahNumber}`}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = isMemorized ? '#059669' : '#d1d5db'
                          e.currentTarget.style.transform = 'scale(1.1)'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = isMemorized ? '#10b981' : '#e5e7eb'
                          e.currentTarget.style.transform = 'scale(1)'
                        }}
                        onClick={() => toggleAyah(globalAyahNumber)}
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
    </div>
  )
}