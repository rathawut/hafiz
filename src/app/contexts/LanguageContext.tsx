'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'en' | 'th' | 'ar'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  isRTL: boolean
}

const translations = {
  en: {
    title: 'Hafiz: Quran Memorization Tracker',
    description: 'Click the first ayah, then click the last ayah to select a range for memorization.',
    totalAyahs: 'Total Ayahs',
    memorized: 'Memorized',
    progress: 'Progress',
    surah: 'Surah',
    ayahs: 'ayahs',
    firstAyahSelected: 'First ayah selected',
    clickSecondAyah: 'Click second ayah or same ayah for single selection',
    rangeSelected: 'Range selected',
    memorizeButton: 'Memorize',
    unmemorizeButton: 'Unmemorize',
    cancelButton: 'Cancel',
    language: 'Language',
    signInWithGoogle: 'Sign in with Google',
    signingIn: 'Signing in...',
    signOut: 'Sign Out',
    authRequired: 'Sign in required',
    authRequiredDescription: 'Please sign in to save and track your memorization progress',
    signInRequired: 'Sign In Required',
    signInToTrackMemorization: 'Please sign in to track your Quran memorization progress',
    cancel: 'Cancel'
  },
  th: {
    title: 'ฮาฟิซ: เครื่องมือติดตามการท่องจำอัลกุรอาน',
    description: 'คลิกอายะฮ์แรกและอายะฮ์สุดท้ายเพื่อเลือกช่วงที่ต้องการท่องจำ',
    totalAyahs: 'อายะฮ์ทั้งหมด',
    memorized: 'ท่องจำแล้ว',
    progress: 'ความคืบหน้า',
    surah: 'ซูเราะฮ์',
    ayahs: 'อายะฮ์',
    firstAyahSelected: 'เลือกอายะฮ์แรกแล้ว',
    clickSecondAyah: 'คลิกอายะฮ์ที่สองหรืออายะฮ์เดิมเพื่อเลือกเดี่ยว',
    rangeSelected: 'เลือกช่วงแล้ว',
    memorizeButton: 'ท่องจำ',
    unmemorizeButton: 'ยกเลิกการท่องจำ',
    cancelButton: 'ยกเลิก',
    language: 'ภาษา',
    signInWithGoogle: 'เข้าสู่ระบบด้วย Google',
    signingIn: 'กำลังเข้าสู่ระบบ...',
    signOut: 'ออกจากระบบ',
    authRequired: 'ต้องเข้าสู่ระบบ',
    authRequiredDescription: 'กรุณาเข้าสู่ระบบเพื่อบันทึกและติดตามความคืบหน้าการท่องจำของคุณ',
    signInRequired: 'ต้องเข้าสู่ระบบ',
    signInToTrackMemorization: 'กรุณาเข้าสู่ระบบเพื่อติดตามความคืบหน้าการท่องจำอัลกุรออนของคุณ',
    cancel: 'ยกเลิก'
  },
  ar: {
    title: 'حافظ: متتبع حفظ القرآن الكريم',
    description: 'اضغط على الآية الأولى ثم اضغط على الآية الأخيرة لتحديد النطاق للحفظ',
    totalAyahs: 'مجموع الآيات',
    memorized: 'محفوظ',
    progress: 'التقدم',
    surah: 'سورة',
    ayahs: 'آيات',
    firstAyahSelected: 'تم تحديد الآية الأولى',
    clickSecondAyah: 'اضغط على الآية الثانية أو نفس الآية للاختيار آية واحدة',
    rangeSelected: 'تم تحديد النطاق',
    memorizeButton: 'حفظ',
    unmemorizeButton: 'إلغاء الحفظ',
    cancelButton: 'إلغاء',
    language: 'اللغة',
    signInWithGoogle: 'تسجيل الدخول بواسطة Google',
    signingIn: 'جاري تسجيل الدخول...',
    signOut: 'تسجيل الخروج',
    authRequired: 'مطلوب تسجيل الدخول',
    authRequiredDescription: 'يرجى تسجيل الدخول لحفظ وتتبع تقدم الحفظ الخاص بك',
    signInRequired: 'مطلوب تسجيل الدخول',
    signInToTrackMemorization: 'يرجى تسجيل الدخول لتتبع تقدم حفظ القرآن الكريم الخاص بك',
    cancel: 'إلغاء'
  }
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('th')

  useEffect(() => {
    const savedLanguage = localStorage.getItem('quran-language') as Language
    if (savedLanguage && ['en', 'th', 'ar'].includes(savedLanguage)) {
      setLanguageState(savedLanguage)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('quran-language', lang)
  }

  const t = (key: string): string => {
    return translations[language]?.[key as keyof typeof translations[typeof language]] || key
  }

  const isRTL = language === 'ar'

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      <div dir={isRTL ? 'rtl' : 'ltr'}>
        {children}
      </div>
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
