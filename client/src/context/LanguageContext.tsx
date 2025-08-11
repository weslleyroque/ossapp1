import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = 'en' | 'es' | 'pt' | 'fr' | 'de' | 'it' | 'ja' | 'ko' | 'zh' | 'ar' | 'hi';

interface Country {
  code: string;
  name: string;
  flag: string;
  language: Language;
  currency: string;
  locationLabel: string;
}

const countries: Country[] = [
  { code: 'US', name: 'United States', flag: '🇺🇸', language: 'en', currency: '$', locationLabel: 'ZIP Code' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', language: 'en', currency: '£', locationLabel: 'Postcode' },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷', language: 'pt', currency: 'R$', locationLabel: 'CEP' },
  { code: 'ES', name: 'Spain', flag: '🇪🇸', language: 'es', currency: '€', locationLabel: 'Código Postal' },
  { code: 'MX', name: 'Mexico', flag: '🇲🇽', language: 'es', currency: '$', locationLabel: 'Código Postal' },
  { code: 'FR', name: 'France', flag: '🇫🇷', language: 'fr', currency: '€', locationLabel: 'Code Postal' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', language: 'de', currency: '€', locationLabel: 'Postleitzahl' },
  { code: 'IT', name: 'Italy', flag: '🇮🇹', language: 'it', currency: '€', locationLabel: 'Codice Postale' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', language: 'ja', currency: '¥', locationLabel: '郵便番号' },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷', language: 'ko', currency: '₩', locationLabel: '우편번호' },
  { code: 'CN', name: 'China', flag: '🇨🇳', language: 'zh', currency: '¥', locationLabel: '邮政编码' },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', language: 'ar', currency: 'ر.س', locationLabel: 'الرمز البريدي' },
  { code: 'IN', name: 'India', flag: '🇮🇳', language: 'hi', currency: '₹', locationLabel: 'पिन कोड' },
];

interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}

const translations: Translations = {
  'dashboard': {
    en: 'Dashboard',
    es: 'Panel de Control',
    pt: 'Painel',
    fr: 'Tableau de Bord',
    de: 'Dashboard',
    it: 'Cruscotto',
    ja: 'ダッシュボード',
    ko: '대시보드',
    zh: '仪表板',
    ar: 'لوحة التحكم',
    hi: 'डैशबोर्ड',
  },
  'student': {
    en: 'Student',
    es: 'Estudiante',
    pt: 'Estudante',
    fr: 'Étudiant',
    de: 'Student',
    it: 'Studente',
    ja: '学生',
    ko: '학생',
    zh: '学生',
    ar: 'طالب',
    hi: 'छात्र',
  },
  'instructor': {
    en: 'Instructor',
    es: 'Instructor',
    pt: 'Instrutor',
    fr: 'Instructeur',
    de: 'Ausbilder',
    it: 'Istruttore',
    ja: 'インストラクター',
    ko: '강사',
    zh: '教练',
    ar: 'مدرب',
    hi: 'प्रशिक्षक',
  },
  'admin': {
    en: 'Admin',
    es: 'Administrador',
    pt: 'Administrador',
    fr: 'Administrateur',
    de: 'Administrator',
    it: 'Amministratore',
    ja: '管理者',
    ko: '관리자',
    zh: '管理员',
    ar: 'مدير',
    hi: 'व्यवस्थापक',
  },
  'upcoming_lessons': {
    en: 'Upcoming Lessons',
    es: 'Próximas Clases',
    pt: 'Próximas Aulas',
    fr: 'Cours à Venir',
    de: 'Bevorstehende Lektionen',
    it: 'Lezioni Prossime',
    ja: '今後のレッスン',
    ko: '다가오는 수업',
    zh: '即将到来的课程',
    ar: 'الدروس القادمة',
    hi: 'आगामी पाठ',
  },
  'book_lesson': {
    en: 'Book a Lesson',
    es: 'Reservar Clase',
    pt: 'Agendar Aula',
    fr: 'Réserver un Cours',
    de: 'Lektion Buchen',
    it: 'Prenota Lezione',
    ja: 'レッスンを予約',
    ko: '수업 예약',
    zh: '预约课程',
    ar: 'احجز درسًا',
    hi: 'पाठ बुक करें',
  },
  'find_instructors': {
    en: 'Find Instructors',
    es: 'Buscar Instructores',
    pt: 'Encontrar Instrutores',
    fr: 'Trouver des Instructeurs',
    de: 'Ausbilder Finden',
    it: 'Trova Istruttori',
    ja: 'インストラクターを見つける',
    ko: '강사 찾기',
    zh: '寻找教练',
    ar: 'العثور على المدربين',
    hi: 'प्रशिक्षक खोजें',
  },
  'total_spent': {
    en: 'Total Spent',
    es: 'Total Gastado',
    pt: 'Total Gasto',
    fr: 'Total Dépensé',
    de: 'Insgesamt Ausgegeben',
    it: 'Totale Speso',
    ja: '総支出',
    ko: '총 지출',
    zh: '总支出',
    ar: 'إجمالي الإنفاق',
    hi: 'कुल खर्च',
  },
  'lessons_completed': {
    en: 'Lessons Completed',
    es: 'Lecciones Completadas',
    pt: 'Aulas Concluídas',
    fr: 'Cours Terminés',
    de: 'Abgeschlossene Lektionen',
    it: 'Lezioni Completate',
    ja: '完了したレッスン',
    ko: '완료된 수업',
    zh: '已完成课程',
    ar: 'الدروس المكتملة',
    hi: 'पूर्ण किए गए पाठ',
  },
  'user_management': {
    en: 'User Management',
    es: 'Gestión de Usuarios',
    pt: 'Gerenciamento de Usuários',
    fr: 'Gestion des Utilisateurs',
    de: 'Benutzerverwaltung',
    it: 'Gestione Utenti',
    ja: 'ユーザー管理',
    ko: '사용자 관리',
    zh: '用户管理',
    ar: 'إدارة المستخدمين',
    hi: 'उपयोगकर्ता प्रबंधन',
  },
  'ban': {
    en: 'Ban',
    es: 'Prohibir',
    pt: 'Banir',
    fr: 'Bannir',
    de: 'Sperren',
    it: 'Bandire',
    ja: 'ブロック',
    ko: '차단',
    zh: '禁用',
    ar: 'حظر',
    hi: 'प्रतिबंध',
  },
  'suspend': {
    en: 'Suspend',
    es: 'Suspender',
    pt: 'Suspender',
    fr: 'Suspendre',
    de: 'Suspendieren',
    it: 'Sospendere',
    ja: '一時停止',
    ko: '정지',
    zh: '暂停',
    ar: 'تعليق',
    hi: 'निलंबन',
  },
};

interface LanguageContextType {
  language: Language;
  country: Country;
  countries: Country[];
  setCountry: (country: Country) => void;
  t: (key: string) => string;
  formatPrice: (amount: number) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [country, setCountryState] = useState<Country>(countries[0]);

  useEffect(() => {
    // Check for stored country preference
    const storedCountry = localStorage.getItem("selectedCountry");
    if (storedCountry) {
      try {
        const parsed = JSON.parse(storedCountry);
        const foundCountry = countries.find(c => c.code === parsed.code);
        if (foundCountry) {
          setCountryState(foundCountry);
        }
      } catch (error) {
        localStorage.removeItem("selectedCountry");
      }
    }
  }, []);

  const setCountry = (newCountry: Country) => {
    setCountryState(newCountry);
    localStorage.setItem("selectedCountry", JSON.stringify(newCountry));
  };

  const t = (key: string): string => {
    return translations[key]?.[country.language] || key;
  };

  const formatPrice = (amount: number): string => {
    if (country.code === 'SA') {
      return `${amount} ${country.currency}`;
    }
    return `${country.currency}${amount}`;
  };

  return (
    <LanguageContext.Provider value={{
      language: country.language,
      country,
      countries,
      setCountry,
      t,
      formatPrice,
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}