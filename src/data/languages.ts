export type LanguageGroup = 'Indian' | 'International';

export interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
  group: LanguageGroup;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  // Commonly used Indian languages
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', group: 'Indian' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', group: 'Indian' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', group: 'Indian' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', group: 'Indian' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', group: 'Indian' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', group: 'Indian' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', group: 'Indian' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', group: 'Indian' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', group: 'Indian' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', group: 'Indian' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', group: 'Indian' },

  // Commonly used International languages
  { code: 'en', name: 'English', nativeName: 'English', group: 'International' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', group: 'International' },
  { code: 'fr', name: 'French', nativeName: 'Français', group: 'International' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', group: 'International' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', group: 'International' },
  { code: 'zh', name: 'Mandarin Chinese', nativeName: '中文', group: 'International' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', group: 'International' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', group: 'International' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', group: 'International' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', group: 'International' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', group: 'International' },
];
