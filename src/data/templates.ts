import { DocumentChecklist, DocumentTemplate } from '../types';

export const PHASES = [
  'Preparation',
  'Translation',
  'Certification',
  'Submission',
] as const;

export const LANGUAGES = [
  'English',
  'Tamil',
  'Hindi',
  'Spanish',
  'French',
  'German',
  'Arabic',
  'Mandarin Chinese',
  'Japanese',
  'Korean',
  'Portuguese',
  'Italian',
  'Russian',
  'Malayalam',
  'Telugu',
  'Kannada',
  'Other',
];

export const DOCUMENT_TEMPLATES: DocumentTemplate[] = [
  {
    id: 'birth-certificate',
    title: 'Birth Certificate',
    category: 'Civil Records',
    subtitle: 'Full-form vital record for visas, residency, or passports',
    authorityHint: 'Immigration / Embassy / Civil Registry',
    items: [
      {
        phase: 'Preparation',
        title: 'Obtain certified long-form original',
        description: 'Ensure both parents’ names, registrar signature, and official seal are visible.',
        required: true,
      },
      {
        phase: 'Preparation',
        title: 'Confirm legibility of stamps & reverse side',
        description: 'Scan front and back at 300 DPI or higher with no cropped margins.',
        required: true,
      },
      {
        phase: 'Preparation',
        title: 'Verify apostille or legalization need',
        description: 'Check whether the receiving country requires a Hague Apostille before translation.',
        required: false,
      },
      {
        phase: 'Translation',
        title: 'Match exact spelling with passport',
        description: 'Verify transliteration of applicant and parent names matches official travel ID.',
        required: true,
      },
      {
        phase: 'Translation',
        title: 'Translate seals, stamps & handwritten notes',
        description: 'Include bracketed descriptions such as [Official Circular Seal: ...].',
        required: true,
      },
      {
        phase: 'Translation',
        title: 'Standardize date format clearly',
        description: 'Use unambiguous format (e.g., 14 August 2004) to avoid DD/MM confusion.',
        required: true,
      },
      {
        phase: 'Certification',
        title: 'Attach signed Certificate of Accuracy',
        description: 'Include translator full name, credentials, contact details, date, and signature.',
        required: true,
      },
      {
        phase: 'Certification',
        title: 'Notarize translator affidavit (if required)',
        description: 'Some courts and embassies request notarized signatures on the certificate.',
        required: false,
      },
      {
        phase: 'Submission',
        title: 'Pair translation with copy of original',
        description: 'Staple or bind in order: Certificate, Translation, Source Copy.',
        required: true,
      },
      {
        phase: 'Submission',
        title: 'Save digital PDF backup',
        description: 'Keep an archival PDF copy named with document type, language, and date.',
        required: true,
      },
    ],
  },
  {
    id: 'marriage-certificate',
    title: 'Marriage Certificate',
    category: 'Civil Records',
    subtitle: 'Official union record for spousal visa, name change, or tax filing',
    authorityHint: 'Consulate / Family Court / Civil Office',
    items: [
      {
        phase: 'Preparation',
        title: 'Gather certified marriage registration copy',
        description: 'Include both front registration page and any back endorsements.',
        required: true,
      },
      {
        phase: 'Preparation',
        title: 'Check witness & officiant signatures',
        description: 'Make sure faded ink or embossed seals are clearly photographed.',
        required: true,
      },
      {
        phase: 'Translation',
        title: 'Verify both spouses’ legal names & IDs',
        description: 'Cross-check pre-marriage and post-marriage surnames with passports.',
        required: true,
      },
      {
        phase: 'Translation',
        title: 'Translate marginal amendments & serial numbers',
        description: 'Retain exact registration number, book/page index, and issue date.',
        required: true,
      },
      {
        phase: 'Translation',
        title: 'Mirror original document layout',
        description: 'Keep headings and fields aligned with the source for fast officer review.',
        required: false,
      },
      {
        phase: 'Certification',
        title: 'Obtain sworn or certified translator stamp',
        description: 'Confirm translator accreditation is accepted by the receiving authority.',
        required: true,
      },
      {
        phase: 'Certification',
        title: 'Confirm apostille translation requirement',
        description: 'Translate the attached apostille page as well if required by destination rules.',
        required: false,
      },
      {
        phase: 'Submission',
        title: 'Prepare wet-ink original & duplicate copy',
        description: 'Bring one extra certified copy for personal records.',
        required: true,
      },
    ],
  },
  {
    id: 'academic-transcript',
    title: 'Academic Transcript & Diploma',
    category: 'Education',
    subtitle: 'Degrees, mark sheets, and course credits for university or licensing',
    authorityHint: 'University Admissions / Credential Evaluator',
    items: [
      {
        phase: 'Preparation',
        title: 'Collect complete semester mark sheets',
        description: 'Include degree certificate, all yearly transcripts, and grading legend.',
        required: true,
      },
      {
        phase: 'Preparation',
        title: 'Check sealed envelope requirements',
        description: 'Do not break university registrar seals if direct verification is needed.',
        required: false,
      },
      {
        phase: 'Translation',
        title: 'Translate course titles verbatim',
        description: 'Do not interpret or drop optional subjects or credit hours.',
        required: true,
      },
      {
        phase: 'Translation',
        title: 'Preserve original grading scale (no conversion)',
        description: 'Translate labels like First Class or GPA wording without recalculating grades.',
        required: true,
      },
      {
        phase: 'Translation',
        title: 'Include institution crest, seals & registrar note',
        description: 'Transcribe stamp text on front and back of every page.',
        required: true,
      },
      {
        phase: 'Certification',
        title: 'Attach translator accuracy statement',
        description: 'List every translated page count inside the certification letter.',
        required: true,
      },
      {
        phase: 'Submission',
        title: 'Verify accepted file format & size limit',
        description: 'Check admissions portal requirements (usually single combined PDF).',
        required: true,
      },
    ],
  },
  {
    id: 'passport-id',
    title: 'Passport & National ID',
    category: 'Identity & Travel',
    subtitle: 'Bio-data page, stamps, or national identity card translation',
    authorityHint: 'Bank / Notary / Border Agency',
    items: [
      {
        phase: 'Preparation',
        title: 'Scan full bio-data & signature pages',
        description: 'Include the two-line machine-readable zone (MRZ) clearly.',
        required: true,
      },
      {
        phase: 'Preparation',
        title: 'Include relevant visa or entry stamps',
        description: 'Confirm which passport pages the authority requires translated.',
        required: false,
      },
      {
        phase: 'Translation',
        title: 'Check exact passport number & expiry date',
        description: 'Zero tolerance for character swaps (O vs 0, I vs 1).',
        required: true,
      },
      {
        phase: 'Translation',
        title: 'Translate place of birth & issuing office',
        description: 'Use standard romanization matching other civil records.',
        required: true,
      },
      {
        phase: 'Certification',
        title: 'Signed certification with source page count',
        description: 'Reference document number in the certificate without exposing unnecessary data.',
        required: true,
      },
      {
        phase: 'Submission',
        title: 'Confirm color vs grayscale submission rule',
        description: 'Some agencies require color copies of photo ID pages.',
        required: true,
      },
    ],
  },
  {
    id: 'police-clearance',
    title: 'Police Clearance Certificate',
    category: 'Legal & Police',
    subtitle: 'Background check or criminal record extract for work or immigration',
    authorityHint: 'Immigration Authority / Employer',
    items: [
      {
        phase: 'Preparation',
        title: 'Verify certificate validity window',
        description: 'Most agencies require police checks issued within the last 3–6 months.',
        required: true,
      },
      {
        phase: 'Preparation',
        title: 'Check QR code / verification URL legibility',
        description: 'Ensure online authenticity codes remain scannable after scanning.',
        required: true,
      },
      {
        phase: 'Translation',
        title: 'Translate legal status wording precisely',
        description: 'Double-check phrases like “No adverse records found” and reference IDs.',
        required: true,
      },
      {
        phase: 'Translation',
        title: 'Translate issuing authority letterhead & seal',
        description: 'Include official station/department name and signatory rank.',
        required: true,
      },
      {
        phase: 'Certification',
        title: 'Certified/sworn translator signature & seal',
        description: 'Ensure translator qualifies under destination country guidelines.',
        required: true,
      },
      {
        phase: 'Submission',
        title: 'Submit before expiration deadline',
        description: 'Log submission date and keep courier/portal tracking receipt.',
        required: true,
      },
    ],
  },
  {
    id: 'medical-record',
    title: 'Medical & Vaccination Record',
    category: 'Medical',
    subtitle: 'Clinical summary, prescriptions, or immunization certificate',
    authorityHint: 'Hospital / Insurer / Travel Authority',
    items: [
      {
        phase: 'Preparation',
        title: 'Request signed physician summary',
        description: 'Ensure hospital stamp, doctor license number, and patient DOB are visible.',
        required: true,
      },
      {
        phase: 'Translation',
        title: 'Use a translator familiar with medical terms',
        description: 'Check accurate translation of diagnoses, dosages, and vaccine names.',
        required: true,
      },
      {
        phase: 'Translation',
        title: 'Preserve metric units & lot numbers',
        description: 'Do not round dosages or alter batch numbers or administration dates.',
        required: true,
      },
      {
        phase: 'Certification',
        title: 'Attach accuracy certificate & confidentiality note',
        description: 'Confirm translator handles sensitive health data securely.',
        required: true,
      },
      {
        phase: 'Submission',
        title: 'Double-check recipient privacy channel',
        description: 'Use encrypted portal or sealed physical delivery.',
        required: true,
      },
    ],
  },
  {
    id: 'custom-document',
    title: 'Blank Custom Checklist',
    category: 'Custom',
    subtitle: 'Start with a clean 4-phase template for any public document',
    authorityHint: 'Specify receiving office or agency',
    items: [
      {
        phase: 'Preparation',
        title: 'Verify original or certified source copy',
        description: 'Confirm all pages, stamps, and signatures are complete.',
        required: true,
      },
      {
        phase: 'Translation',
        title: 'Complete full word-for-word translation',
        description: 'Include headers, seals, stamps, and footnotes.',
        required: true,
      },
      {
        phase: 'Certification',
        title: 'Sign and attach Certificate of Accuracy',
        description: 'Include translator credentials and contact information.',
        required: true,
      },
      {
        phase: 'Submission',
        title: 'Bundle and archive final submission packet',
        description: 'Keep one digital and one printed copy for records.',
        required: true,
      },
    ],
  },
];

export function createChecklistFromTemplate(
  template: DocumentTemplate,
  overrides: {
    title?: string;
    sourceLanguage: string;
    targetLanguage: string;
    authority: string;
    dueDate?: string;
  }
): DocumentChecklist {
  const now = new Date().toISOString();
  const baseId = `chk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  return {
    id: baseId,
    title: overrides.title?.trim() || template.title,
    category: template.category,
    sourceLanguage: overrides.sourceLanguage,
    targetLanguage: overrides.targetLanguage,
    authority: overrides.authority.trim() || template.authorityHint,
    dueDate: overrides.dueDate || undefined,
    createdAt: now,
    updatedAt: now,
    items: template.items.map((item, idx) => ({
      ...item,
      id: `${baseId}_item_${idx + 1}`,
      completed: false,
    })),
  };
}

export function getSeedChecklists(): DocumentChecklist[] {
  const birth = DOCUMENT_TEMPLATES[0];
  const transcript = DOCUMENT_TEMPLATES[2];
  const passport = DOCUMENT_TEMPLATES[3];

  const c1 = createChecklistFromTemplate(birth, {
    title: 'Birth Certificate — Visa Packet',
    sourceLanguage: 'Tamil',
    targetLanguage: 'English',
    authority: 'Consulate General',
    dueDate: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
  });
  c1.items[0].completed = true;
  c1.items[1].completed = true;
  c1.items[2].completed = true;
  c1.items[3].completed = true;
  c1.items[4].completed = true;

  const c2 = createChecklistFromTemplate(transcript, {
    title: 'B.Sc. Degree & Transcripts',
    sourceLanguage: 'English',
    targetLanguage: 'German',
    authority: 'University Admissions Portal',
    dueDate: new Date(Date.now() + 18 * 86400000).toISOString().slice(0, 10),
  });
  c2.items[0].completed = true;
  c2.items[2].completed = true;

  const c3 = createChecklistFromTemplate(passport, {
    title: 'Passport Bio-Data Page',
    sourceLanguage: 'English',
    targetLanguage: 'French',
    authority: 'Civil Registry Office',
    dueDate: new Date(Date.now() - 2 * 86400000).toISOString().slice(0, 10),
  });
  c3.items.forEach((item) => {
    item.completed = true;
  });

  return [c1, c2, c3];
}
