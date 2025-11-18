// Complete translation data for Quran Memorization Tracker App
// Includes Thai, Arabic, and English translations for all UI elements

export type TranslationKey = 
  | 'title'
  | 'description'
  | 'totalAyahs'
  | 'memorized'
  | 'progress'
  | 'surah'
  | 'ayahs'
  | 'firstAyahSelected'
  | 'clickSecondAyah'
  | 'rangeSelected'
  | 'memorizeButton'
  | 'unmemorizeButton'
  | 'cancelButton'
  | 'language'
  | 'selectSurah'
  | 'searchSurah'
  | 'noResults'
  | 'meccan'
  | 'medinan'
  | 'revelationPlace'
  | 'ayah'
  | 'of'
  | 'juz'
  | 'page'
  | ' hizb'
  | 'statistics'
  | 'totalSurahs'
  | 'completedSurahs'
  | 'streakDays'
  | 'lastMemorized'
  | 'settings'
  | 'darkMode'
  | 'lightMode'
  | 'exportData'
  | 'importData'
  | 'resetProgress'
  | 'confirmReset'
  | 'confirmResetMessage'
  | 'yes'
  | 'no'
  | 'loading'
  | 'error'
  | 'success'

export interface Translation {
  [key: string]: string
}

export const translations: Record<'en' | 'th' | 'ar', Translation> = {
  en: {
    // Main UI
    title: 'Quran Memorization Tracker',
    description: 'Click the first ayah, then click the last ayah to select a range for memorization.',
    totalAyahs: 'Total Ayahs',
    memorized: 'Memorized',
    progress: 'Progress',
    surah: 'Surah',
    ayahs: 'ayahs',
    firstAyahSelected: 'First ayah selected',
    clickSecondAyah: 'Click second ayah to complete selection',
    rangeSelected: 'Range selected',
    memorizeButton: 'Memorize',
    unmemorizeButton: 'Unmemorize',
    cancelButton: 'Cancel',
    language: 'Language',
    
    // Selection and Navigation
    selectSurah: 'Select Surah',
    searchSurah: 'Search Surah...',
    noResults: 'No results found',
    
    // Surah Properties
    meccan: 'Meccan',
    medinan: 'Medinan',
    revelationPlace: 'Revelation Place',
    
    // Ayah and Counting
    ayah: 'Ayah',
    of: 'of',
    
    // Quran Divisions
    juz: 'Juz',
    page: 'Page',
    hizb: 'Hizb',
    
    // Statistics
    statistics: 'Statistics',
    totalSurahs: 'Total Surahs',
    completedSurahs: 'Completed Surahs',
    streakDays: 'Day Streak',
    lastMemorized: 'Last Memorized',
    
    // Settings
    settings: 'Settings',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    exportData: 'Export Data',
    importData: 'Import Data',
    resetProgress: 'Reset Progress',
    confirmReset: 'Confirm Reset',
    confirmResetMessage: 'Are you sure you want to reset all your memorization progress? This action cannot be undone.',
    yes: 'Yes',
    no: 'No',
    
    // Status Messages
    loading: 'Loading...',
    error: 'Error',
    success: 'Success'
  },
  
  th: {
    // Main UI - Improved Thai translations
    title: 'เครื่องมือติดตามการท่องจำอัลกุรอาน',
    description: 'คลิกอายะฮ์แรก จากนั้นคลิกอายะฮ์สุดท้ายเพื่อเลือกช่วงสำหรับการท่องจำ',
    totalAyahs: 'อายะฮ์ทั้งหมด',
    memorized: 'ท่องจำแล้ว',
    progress: 'ความคืบหน้า',
    surah: 'ซูเราะฮ์',
    ayahs: 'อายะฮ์',
    firstAyahSelected: 'เลือกอายะฮ์แรกแล้ว',
    clickSecondAyah: 'คลิกอายะฮ์ที่สองเพื่อครบช่วง',
    rangeSelected: 'เลือกช่วงแล้ว',
    memorizeButton: 'ท่องจำ',
    unmemorizeButton: 'ยกเลิกการท่องจำ',
    cancelButton: 'ยกเลิก',
    language: 'ภาษา',
    
    // Selection and Navigation
    selectSurah: 'เลือกซูเราะฮ์',
    searchSurah: 'ค้นหาซูเราะฮ์...',
    noResults: 'ไม่พบผลลัพธ์',
    
    // Surah Properties
    meccan: 'มักกะหฺ',
    medinan: 'มะดีนะฮฺ',
    revelationPlace: 'สถานที่ประทาน',
    
    // Ayah and Counting
    ayah: 'อายะฮ์',
    of: 'จาก',
    
    // Quran Divisions
    juz: 'ญุซ',
    page: 'หน้า',
    hizb: 'หิซบ์',
    
    // Statistics
    statistics: 'สถิติ',
    totalSurahs: 'ซูเราะฮ์ทั้งหมด',
    completedSurahs: 'ซูเราะฮ์ที่ท่องจำแล้ว',
    streakDays: 'จำนวนวันต่อเนื่อง',
    lastMemorized: 'ท่องจำล่าสุด',
    
    // Settings
    settings: 'การตั้งค่า',
    darkMode: 'โหมดมืด',
    lightMode: 'โหมดสว่าง',
    exportData: 'ส่งออกข้อมูล',
    importData: 'นำเข้าข้อมูล',
    resetProgress: 'รีเซ็ตความคืบหน้า',
    confirmReset: 'ยืนยันการรีเซ็ต',
    confirmResetMessage: 'คุณแน่ใจหรือไม่ว่าต้องการรีเซ็ตความคืบหน้าการท่องจำทั้งหมด? การกระทำนี้ไม่สามารถยกเลิกได้',
    yes: 'ใช่',
    no: 'ไม่ใช่',
    
    // Status Messages
    loading: 'กำลังโหลด...',
    error: 'ข้อผิดพลาด',
    success: 'สำเร็จ'
  },
  
  ar: {
    // Main UI - Improved Arabic translations
    title: 'متتبع حفظ القرآن الكريم',
    description: 'اضغط على الآية الأولى ثم اضغط على الآية الأخيرة لتحديد النطاق للحفظ',
    totalAyahs: 'مجموع الآيات',
    memorized: 'محفوظ',
    progress: 'التقدم',
    surah: 'سورة',
    ayahs: 'آيات',
    firstAyahSelected: 'تم تحديد الآية الأولى',
    clickSecondAyah: 'اضغط على الآية الثانية لإكمال التحديد',
    rangeSelected: 'تم تحديد النطاق',
    memorizeButton: 'حفظ',
    unmemorizeButton: 'إلغاء الحفظ',
    cancelButton: 'إلغاء',
    language: 'اللغة',
    
    // Selection and Navigation
    selectSurah: 'اختر سورة',
    searchSurah: 'ابحث عن سورة...',
    noResults: 'لم يتم العثور على نتائج',
    
    // Surah Properties
    meccan: 'مكية',
    medinan: 'مدنية',
    revelationPlace: 'مكان النزول',
    
    // Ayah and Counting
    ayah: 'آية',
    of: 'من',
    
    // Quran Divisions
    juz: 'جزء',
    page: 'صفحة',
    hizb: 'حزب',
    
    // Statistics
    statistics: 'الإحصائيات',
    totalSurahs: 'إجمالي السور',
    completedSurahs: 'السور المحفوظة',
    streakDays: 'أيام متتالية',
    lastMemorized: 'آخر ما تم حفظه',
    
    // Settings
    settings: 'الإعدادات',
    darkMode: 'الوضع الداكن',
    lightMode: 'الوضع الفاتح',
    exportData: 'تصدير البيانات',
    importData: 'استيراد البيانات',
    resetProgress: 'إعادة تعيين التقدم',
    confirmReset: 'تأكيد إعادة التعيين',
    confirmResetMessage: 'هل أنت متأكد من أنك تريد إعادة تعيين كل تقدم الحفظ؟ لا يمكن التراجع عن هذا الإجراء.',
    yes: 'نعم',
    no: 'لا',
    
    // Status Messages
    loading: 'جاري التحميل...',
    error: 'خطأ',
    success: 'نجح'
  }
}

// Helper function to get translation by key and language
export const getTranslation = (language: 'en' | 'th' | 'ar', key: TranslationKey): string => {
  return translations[language]?.[key] || translations.en[key] || key
}

// Function to format numbers with Arabic-Indic digits for Arabic
export const formatNumber = (num: number, language: 'en' | 'th' | 'ar'): string => {
  if (language === 'ar') {
    const arabicDigits = '٠١٢٣٤٥٦٧٨٩'
    return num.toString().replace(/\d/g, (digit) => arabicDigits[parseInt(digit)])
  }
  return num.toString()
}

// Function to get Surah name in the correct language
export const getSurahName = (surah: { nameArabic: string; nameThai: string; nameTransliteration: string }, language: 'en' | 'th' | 'ar'): string => {
  switch (language) {
    case 'ar':
      return surah.nameArabic
    case 'th':
      return surah.nameThai
    case 'en':
    default:
      return surah.nameTransliteration
  }
}

// Thai Islamic terminology alternatives and explanations
export const thaiTerminologyNotes = {
  'โองการ (Ayah)': 'หมายถึง "ข้อความ" หรือ "ประโยค" ในอัลกุรอาน ใช้คำว่า "โองการ" ซึ่งเป็นคำที่นิยมใช้ในวงการมุสลิมไทย',
  'บท (Surah)': 'หมายถึง "ตอน" หรือ "บท" ในอัลกุรอาน คำว่า "บท" ถูกต้องและเข้าใจง่ายกว่า "สุราห์" สำหรับคนไทยทั่วไป',
  'มักกะหฺ (Meccan)': 'หมายถึงสุราห์ที่ลงโองการที่เมืองมักกะหฺ',
  'มะดีนะฮฺ (Medinan)': 'หมายถึงสุราห์ที่ลงโองการที่เมืองมะดีนะฮฺ'
}