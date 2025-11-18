export interface SurahInfo {
  number: number
  name: string
  thaiName: string
  arabicName: string
  ayahs: number
  revelationPlace: 'Meccan' | 'Medinan'
}

export const SURAH_DATA: SurahInfo[] = [
  { number: 1, name: "Al-Fatihah", thaiName: "อัลฟาติฮะฮ์", arabicName: "الفاتحة", ayahs: 7, revelationPlace: "Meccan" },
  { number: 2, name: "Al-Baqarah", thaiName: "อัลบะเกาะเราะฮ์", arabicName: "البقرة", ayahs: 286, revelationPlace: "Medinan" },
  { number: 3, name: "Aal-e-Imran", thaiName: "อาลิอิมรอน", arabicName: "آل عمران", ayahs: 200, revelationPlace: "Medinan" },
  { number: 4, name: "An-Nisa", thaiName: "อันนิซาอ์", arabicName: "النساء", ayahs: 176, revelationPlace: "Medinan" },
  { number: 5, name: "Al-Ma'idah", thaiName: "อัลมาอิดะฮ์", arabicName: "المائدة", ayahs: 120, revelationPlace: "Medinan" },
  { number: 6, name: "Al-An'am", thaiName: "อัลอันอาม", arabicName: "الأنعام", ayahs: 165, revelationPlace: "Meccan" },
  { number: 7, name: "Al-A'raf", thaiName: "อัลอะอ์รอฟ", arabicName: "الأعراف", ayahs: 206, revelationPlace: "Meccan" },
  { number: 8, name: "Al-Anfal", thaiName: "อัลอันฟาล", arabicName: "الأنفال", ayahs: 75, revelationPlace: "Medinan" },
  { number: 9, name: "At-Tawbah", thaiName: "อัตเตาบะฮ์", arabicName: "التوبة", ayahs: 129, revelationPlace: "Medinan" },
  { number: 10, name: "Yunus", thaiName: "ยูนุส", arabicName: "يونس", ayahs: 109, revelationPlace: "Meccan" },
  { number: 11, name: "Hud", thaiName: "ฮูด", arabicName: "هود", ayahs: 123, revelationPlace: "Meccan" },
  { number: 12, name: "Yusuf", thaiName: "ยูซุฟ", arabicName: "يوسف", ayahs: 111, revelationPlace: "Meccan" },
  { number: 13, name: "Ar-Ra'd", thaiName: "อัรเราะอ์ด", arabicName: "الرعد", ayahs: 43, revelationPlace: "Medinan" },
  { number: 14, name: "Ibrahim", thaiName: "อิบรอฮีม", arabicName: "إبراهيم", ayahs: 52, revelationPlace: "Meccan" },
  { number: 15, name: "Al-Hijr", thaiName: "อัลฮิจญ์ร", arabicName: "الحجر", ayahs: 99, revelationPlace: "Meccan" },
  { number: 16, name: "An-Nahl", thaiName: "อันนะห์ล", arabicName: "النحل", ayahs: 128, revelationPlace: "Meccan" },
  { number: 17, name: "Al-Isra", thaiName: "อัลอิสรออ์", arabicName: "الإسراء", ayahs: 111, revelationPlace: "Meccan" },
  { number: 18, name: "Al-Kahf", thaiName: "อัลกะฮ์ฟ", arabicName: "الكهف", ayahs: 110, revelationPlace: "Meccan" },
  { number: 19, name: "Maryam", thaiName: "มัรยัม", arabicName: "مريم", ayahs: 98, revelationPlace: "Meccan" },
  { number: 20, name: "Ta-Ha", thaiName: "ฏอฮา", arabicName: "طه", ayahs: 135, revelationPlace: "Meccan" },
  { number: 21, name: "Al-Anbiya", thaiName: "อัลอันบิยาอ์", arabicName: "الأنبياء", ayahs: 112, revelationPlace: "Meccan" },
  { number: 22, name: "Al-Hajj", thaiName: "อัลฮัจญ์", arabicName: "الحج", ayahs: 78, revelationPlace: "Medinan" },
  { number: 23, name: "Al-Mu'minun", thaiName: "อัลมุอ์มินูน", arabicName: "المؤمنون", ayahs: 118, revelationPlace: "Meccan" },
  { number: 24, name: "An-Nur", thaiName: "อันนูร", arabicName: "النور", ayahs: 64, revelationPlace: "Medinan" },
  { number: 25, name: "Al-Furqan", thaiName: "อัลฟุรกอน", arabicName: "الفرقان", ayahs: 77, revelationPlace: "Meccan" },
  { number: 26, name: "Ash-Shu'ara", thaiName: "อัชชุอะรออ์", arabicName: "الشعراء", ayahs: 227, revelationPlace: "Meccan" },
  { number: 27, name: "An-Naml", thaiName: "อันนัมล์", arabicName: "النمل", ayahs: 93, revelationPlace: "Meccan" },
  { number: 28, name: "Al-Qasas", thaiName: "อัลเกาะศ็อศ", arabicName: "القصص", ayahs: 88, revelationPlace: "Meccan" },
  { number: 29, name: "Al-Ankabut", thaiName: "อัลอังกะบูต", arabicName: "العنكبوت", ayahs: 69, revelationPlace: "Meccan" },
  { number: 30, name: "Ar-Rum", thaiName: "อัรรูม", arabicName: "الروم", ayahs: 60, revelationPlace: "Meccan" },
  { number: 31, name: "Luqman", thaiName: "ลุกมาน", arabicName: "لقمان", ayahs: 34, revelationPlace: "Meccan" },
  { number: 32, name: "As-Sajda", thaiName: "อัสซัจญ์ดะฮ์", arabicName: "السجدة", ayahs: 30, revelationPlace: "Meccan" },
  { number: 33, name: "Al-Ahzab", thaiName: "อัลอะห์ซาบ", arabicName: "الأحزاب", ayahs: 73, revelationPlace: "Medinan" },
  { number: 34, name: "Saba", thaiName: "ซะบะอ์", arabicName: "سبإ", ayahs: 54, revelationPlace: "Meccan" },
  { number: 35, name: "Fatir", thaiName: "ฟาฏิร", arabicName: "فاطر", ayahs: 45, revelationPlace: "Meccan" },
  { number: 36, name: "Ya-Sin", thaiName: "ยาซีน", arabicName: "يس", ayahs: 83, revelationPlace: "Meccan" },
  { number: 37, name: "As-Saffat", thaiName: "อัศศ็อฟฟาต", arabicName: "الصافات", ayahs: 182, revelationPlace: "Meccan" },
  { number: 38, name: "Sad", thaiName: "ศอด", arabicName: "ص", ayahs: 88, revelationPlace: "Meccan" },
  { number: 39, name: "Az-Zumar", thaiName: "อัซซุมัร", arabicName: "الزمر", ayahs: 75, revelationPlace: "Meccan" },
  { number: 40, name: "Ghafir", thaiName: "ฆอฟิร", arabicName: "غافر", ayahs: 85, revelationPlace: "Meccan" },
  { number: 41, name: "Fussilat", thaiName: "ฟุศศิลัต", arabicName: "فصلت", ayahs: 54, revelationPlace: "Meccan" },
  { number: 42, name: "Ash-Shura", thaiName: "อัชชูรอ", arabicName: "الشورى", ayahs: 53, revelationPlace: "Meccan" },
  { number: 43, name: "Az-Zukhruf", thaiName: "อัซซุครุฟ", arabicName: "الزخرف", ayahs: 89, revelationPlace: "Meccan" },
  { number: 44, name: "Ad-Dukhan", thaiName: "อัดดุคอน", arabicName: "الدخان", ayahs: 59, revelationPlace: "Meccan" },
  { number: 45, name: "Al-Jathiya", thaiName: "อัลญาษิยะฮ์", arabicName: "الجاثية", ayahs: 37, revelationPlace: "Meccan" },
  { number: 46, name: "Al-Ahqaf", thaiName: "อัลอะห์กอฟ", arabicName: "الأحقاف", ayahs: 35, revelationPlace: "Meccan" },
  { number: 47, name: "Muhammad", thaiName: "มุฮัมมัด", arabicName: "محمد", ayahs: 38, revelationPlace: "Medinan" },
  { number: 48, name: "Al-Fath", thaiName: "อัลฟัตห์", arabicName: "الفتح", ayahs: 29, revelationPlace: "Medinan" },
  { number: 49, name: "Al-Hujurat", thaiName: "อัลฮุญุรอต", arabicName: "الحجرات", ayahs: 18, revelationPlace: "Medinan" },
  { number: 50, name: "Qaf", thaiName: "กอฟ", arabicName: "ق", ayahs: 45, revelationPlace: "Meccan" },
  { number: 51, name: "Adh-Dhariyat", thaiName: "อัซซาริยาต", arabicName: "الذاريات", ayahs: 60, revelationPlace: "Meccan" },
  { number: 52, name: "At-Tur", thaiName: "อัฏฏูร", arabicName: "الطور", ayahs: 49, revelationPlace: "Meccan" },
  { number: 53, name: "An-Najm", thaiName: "อันนัจญ์ม", arabicName: "النجم", ayahs: 62, revelationPlace: "Meccan" },
  { number: 54, name: "Al-Qamar", thaiName: "อัลเกาะมัร", arabicName: "القمر", ayahs: 55, revelationPlace: "Meccan" },
  { number: 55, name: "Ar-Rahman", thaiName: "อัรเราะห์มาน", arabicName: "الرحمن", ayahs: 78, revelationPlace: "Medinan" },
  { number: 56, name: "Al-Waqi'a", thaiName: "อัลวากิอะฮ์", arabicName: "الواقعة", ayahs: 96, revelationPlace: "Meccan" },
  { number: 57, name: "Al-Hadid", thaiName: "อัลฮะดีด", arabicName: "الحديد", ayahs: 29, revelationPlace: "Medinan" },
  { number: 58, name: "Al-Mujadila", thaiName: "อัลมุญาดะละฮ์", arabicName: "المجادلة", ayahs: 22, revelationPlace: "Medinan" },
  { number: 59, name: "Al-Hashr", thaiName: "อัลฮัชร์", arabicName: "الحشر", ayahs: 24, revelationPlace: "Medinan" },
  { number: 60, name: "Al-Mumtahina", thaiName: "อัลมุมตะฮะนะฮ์", arabicName: "الممتحنة", ayahs: 13, revelationPlace: "Medinan" },
  { number: 61, name: "As-Saff", thaiName: "อัศศ็อฟฟ์", arabicName: "الصف", ayahs: 14, revelationPlace: "Medinan" },
  { number: 62, name: "Al-Jumu'a", thaiName: "อัลญุมุอะฮ์", arabicName: "الجمعة", ayahs: 11, revelationPlace: "Medinan" },
  { number: 63, name: "Al-Munafiqun", thaiName: "อัลมุนาฟิกูน", arabicName: "المنافقون", ayahs: 11, revelationPlace: "Medinan" },
  { number: 64, name: "At-Taghabun", thaiName: "อัตตะฆอบุน", arabicName: "التغابن", ayahs: 18, revelationPlace: "Medinan" },
  { number: 65, name: "At-Talaq", thaiName: "อัฏเฏาะลาก", arabicName: "الطلاق", ayahs: 12, revelationPlace: "Medinan" },
  { number: 66, name: "At-Tahrim", thaiName: "อัตตะห์รีม", arabicName: "التحريم", ayahs: 12, revelationPlace: "Medinan" },
  { number: 67, name: "Al-Mulk", thaiName: "อัลมุลก์", arabicName: "الملك", ayahs: 30, revelationPlace: "Meccan" },
  { number: 68, name: "Al-Qalam", thaiName: "อัลเกาะลัม", arabicName: "القلم", ayahs: 52, revelationPlace: "Meccan" },
  { number: 69, name: "Al-Haqqah", thaiName: "อัลฮากเกาะฮ์", arabicName: "الحاقة", ayahs: 52, revelationPlace: "Meccan" },
  { number: 70, name: "Al-Ma'arij", thaiName: "อัลมะอาริจญ์", arabicName: "المعارج", ayahs: 44, revelationPlace: "Meccan" },
  { number: 71, name: "Nuh", thaiName: "นูห์", arabicName: "نوح", ayahs: 28, revelationPlace: "Meccan" },
  { number: 72, name: "Al-Jinn", thaiName: "อัลญินน์", arabicName: "الجن", ayahs: 28, revelationPlace: "Meccan" },
  { number: 73, name: "Al-Muzzammil", thaiName: "อัลมุซซัมมิล", arabicName: "المزمل", ayahs: 20, revelationPlace: "Meccan" },
  { number: 74, name: "Al-Muddaththir", thaiName: "อัลมุดดัษษิร", arabicName: "المدثر", ayahs: 56, revelationPlace: "Meccan" },
  { number: 75, name: "Al-Qiyamah", thaiName: "อัลกิยามะฮ์", arabicName: "القيامة", ayahs: 40, revelationPlace: "Meccan" },
  { number: 76, name: "Al-Insan", thaiName: "อัลอินซาน", arabicName: "الإنسان", ayahs: 31, revelationPlace: "Medinan" },
  { number: 77, name: "Al-Mursalat", thaiName: "อัลมุรซะลาต", arabicName: "المرسلات", ayahs: 50, revelationPlace: "Meccan" },
  { number: 78, name: "An-Naba", thaiName: "อันนะบะอ์", arabicName: "النبأ", ayahs: 40, revelationPlace: "Meccan" },
  { number: 79, name: "An-Nazi'at", thaiName: "อันนาซิอาต", arabicName: "النازعات", ayahs: 46, revelationPlace: "Meccan" },
  { number: 80, name: "Abasa", thaiName: "อะบะซะ", arabicName: "عبس", ayahs: 42, revelationPlace: "Meccan" },
  { number: 81, name: "At-Takwir", thaiName: "อัตตักวีร", arabicName: "التكوير", ayahs: 29, revelationPlace: "Meccan" },
  { number: 82, name: "Al-Infitar", thaiName: "อัลอินฟิฏอร", arabicName: "الانفطار", ayahs: 19, revelationPlace: "Meccan" },
  { number: 83, name: "Al-Mutaffifin", thaiName: "อัลมุฏ็อฟฟิฟีน", arabicName: "المطففين", ayahs: 36, revelationPlace: "Meccan" },
  { number: 84, name: "Al-Inshiqaq", thaiName: "อัลอินชิกอก", arabicName: "الانشقاق", ayahs: 25, revelationPlace: "Meccan" },
  { number: 85, name: "Al-Buruj", thaiName: "อัลบุรูจญ์", arabicName: "البروج", ayahs: 22, revelationPlace: "Meccan" },
  { number: 86, name: "At-Tariq", thaiName: "อัฏฏอริก", arabicName: "الطارق", ayahs: 17, revelationPlace: "Meccan" },
  { number: 87, name: "Al-A'la", thaiName: "อัลอะอ์ลา", arabicName: "الأعلى", ayahs: 19, revelationPlace: "Meccan" },
  { number: 88, name: "Al-Ghashiyah", thaiName: "อัลฆอชิยะฮ์", arabicName: "الغاشية", ayahs: 26, revelationPlace: "Meccan" },
  { number: 89, name: "Al-Fajr", thaiName: "อัลฟัจญ์ร", arabicName: "الفجر", ayahs: 30, revelationPlace: "Meccan" },
  { number: 90, name: "Al-Balad", thaiName: "อัลบะลัด", arabicName: "البلد", ayahs: 20, revelationPlace: "Meccan" },
  { number: 91, name: "Ash-Shams", thaiName: "อัชชัมส์", arabicName: "الشمس", ayahs: 15, revelationPlace: "Meccan" },
  { number: 92, name: "Al-Lail", thaiName: "อัลลัยล์", arabicName: "الليل", ayahs: 21, revelationPlace: "Meccan" },
  { number: 93, name: "Ad-Dhuha", thaiName: "อัฎฎุฮา", arabicName: "الضحى", ayahs: 11, revelationPlace: "Meccan" },
  { number: 94, name: "Ash-Sharh", thaiName: "อัชชัรห์", arabicName: "الشرح", ayahs: 8, revelationPlace: "Meccan" },
  { number: 95, name: "At-Tin", thaiName: "อัตตีน", arabicName: "التين", ayahs: 8, revelationPlace: "Meccan" },
  { number: 96, name: "Al-Alaq", thaiName: "อัลอะลัก", arabicName: "العلق", ayahs: 19, revelationPlace: "Meccan" },
  { number: 97, name: "Al-Qadr", thaiName: "อัลก็อดร์", arabicName: "القدر", ayahs: 5, revelationPlace: "Meccan" },
  { number: 98, name: "Al-Bayyinah", thaiName: "อัลบัยยินะฮ์", arabicName: "البينة", ayahs: 8, revelationPlace: "Medinan" },
  { number: 99, name: "Az-Zalzalah", thaiName: "อัซซัลซะละฮ์", arabicName: "الزلزلة", ayahs: 8, revelationPlace: "Medinan" },
  { number: 100, name: "Al-Adiyat", thaiName: "อัลอาดิยาต", arabicName: "العاديات", ayahs: 11, revelationPlace: "Meccan" },
  { number: 101, name: "Al-Qari'a", thaiName: "อัลกอริอะฮ์", arabicName: "القارعة", ayahs: 11, revelationPlace: "Meccan" },
  { number: 102, name: "At-Takathur", thaiName: "อัตตะกาษุร", arabicName: "التكاثر", ayahs: 8, revelationPlace: "Meccan" },
  { number: 103, name: "Al-Asr", thaiName: "อัลอัศร์", arabicName: "العصر", ayahs: 3, revelationPlace: "Meccan" },
  { number: 104, name: "Al-Humazah", thaiName: "อัลฮุมะซะฮ์", arabicName: "الهمزة", ayahs: 9, revelationPlace: "Meccan" },
  { number: 105, name: "Al-Fil", thaiName: "อัลฟีล", arabicName: "الفيل", ayahs: 5, revelationPlace: "Meccan" },
  { number: 106, name: "Quraysh", thaiName: "กุเรช", arabicName: "قريش", ayahs: 4, revelationPlace: "Meccan" },
  { number: 107, name: "Al-Ma'un", thaiName: "อัลมาอูน", arabicName: "الماعون", ayahs: 7, revelationPlace: "Meccan" },
  { number: 108, name: "Al-Kawthar", thaiName: "อัลเกาษัร", arabicName: "الكوثر", ayahs: 3, revelationPlace: "Meccan" },
  { number: 109, name: "Al-Kafirun", thaiName: "อัลกาฟิรูน", arabicName: "الكافرون", ayahs: 6, revelationPlace: "Meccan" },
  { number: 110, name: "An-Nasr", thaiName: "อันนัศร์", arabicName: "النصر", ayahs: 3, revelationPlace: "Medinan" },
  { number: 111, name: "Al-Masad", thaiName: "อัลมะซัด", arabicName: "المسد", ayahs: 5, revelationPlace: "Meccan" },
  { number: 112, name: "Al-Ikhlas", thaiName: "อัลอิคลาศ", arabicName: "الإخلاص", ayahs: 4, revelationPlace: "Meccan" },
  { number: 113, name: "Al-Falaq", thaiName: "อัลฟะลัก", arabicName: "الفلق", ayahs: 5, revelationPlace: "Meccan" },
  { number: 114, name: "An-Nas", thaiName: "อันนาส", arabicName: "الناس", ayahs: 6, revelationPlace: "Meccan" }
]

export const getSurahByNumber = (number: number): SurahInfo | undefined => {
  return SURAH_DATA.find(surah => surah.number === number)
}

export const getSurahName = (number: number, language: 'en' | 'th' | 'ar' = 'en'): string => {
  const surah = getSurahByNumber(number)
  if (!surah) return ''
  
  switch (language) {
    case 'th':
      return surah.thaiName
    case 'ar':
      return surah.arabicName
    default:
      return surah.name
  }
}