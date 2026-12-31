export interface DocumentInfo {
  id: string;
  title: string;
  purpose: string;
  usedFor: string[];
  requirements: string[];
  estimatedTime: string;
  tip: string;
}

const INFO_MAP: Record<string, DocumentInfo> = {
  'birth-certificate': {
    id: 'birth-certificate',
    title: 'Birth Certificate',
    purpose:
      'An official record issued by the government that proves when and where you were born, along with your parents’ names.',
    usedFor: ['Visa Applications', 'Passport & ID', 'Residency', 'School Admission'],
    requirements: [
      'Use a clear copy of the full original certificate (front and back).',
      'Translate every word, including stamps, seals, and handwritten notes.',
      'Keep name spellings exactly the same as in your passport.',
      'Attach a signed Certificate of Accuracy from the translator.',
    ],
    estimatedTime: '1–2 business days',
    tip: 'Write dates in full words (like “14 August 2004”) so day and month are never confused.',
  },
  'marriage-certificate': {
    id: 'marriage-certificate',
    title: 'Marriage Certificate',
    purpose:
      'A legal document proving two people are officially married, issued by a civil registry or government office.',
    usedFor: ['Spousal Visa', 'Name Change', 'Joint Bank Account', 'Tax Filing'],
    requirements: [
      'Provide a clear scan of the certified marriage registration page.',
      'Translate both spouses’ full names, witness names, and official stamps.',
      'Include the registration number, date, and place of marriage.',
      'Add a signed accuracy statement from a certified or sworn translator.',
    ],
    estimatedTime: '1–2 business days',
    tip: 'Check whether the receiving office also needs an apostille on the original before translating.',
  },
  'academic-transcript': {
    id: 'academic-transcript',
    title: 'Educational Certificates',
    purpose:
      'Official records from a school or university showing your degree, subjects studied, grades, and graduation date.',
    usedFor: ['University Admission', 'Work Permits', 'Job Applications', 'Scholarships'],
    requirements: [
      'Translate all pages, including the degree, mark sheets, and grading key.',
      'Keep original grades and marks as they are — do not convert them.',
      'Translate university names, course titles, and registrar stamps clearly.',
      'Include a signed Certificate of Accuracy listing the total page count.',
    ],
    estimatedTime: '2–4 business days',
    tip: 'Submit the translation together with a clear copy of the original mark sheets as one PDF.',
  },
  'passport-id': {
    id: 'passport-id',
    title: 'Passport & National ID',
    purpose:
      'Government-issued identity documents that confirm your legal name, photo, nationality, and date of birth.',
    usedFor: ['Banking', 'Immigration', 'Property & Legal', 'Travel Checks'],
    requirements: [
      'Scan the full bio-data page clearly, including the bottom code lines.',
      'Double-check every letter and number (avoid mixing up O and 0).',
      'Translate issuing authority, place of birth, and any required stamps.',
      'Attach a signed translator accuracy statement.',
    ],
    estimatedTime: '1 business day',
    tip: 'Some offices prefer color copies of photo ID pages even when translations are black and white.',
  },
  'police-clearance': {
    id: 'police-clearance',
    title: 'Police Clearance Certificate',
    purpose:
      'An official background check from the police confirming whether you have any criminal record.',
    usedFor: ['Work Visa', 'Immigration', 'Adoption', 'Government Jobs'],
    requirements: [
      'Make sure the certificate is still recent (usually issued within 3–6 months).',
      'Translate the full clearance wording, reference number, and official seal.',
      'Keep QR codes or verification links clear and readable.',
      'Include a signed certification from a qualified translator.',
    ],
    estimatedTime: '1–2 business days',
    tip: 'Start the translation early so the certificate does not expire before your submission date.',
  },
  'medical-record': {
    id: 'medical-record',
    title: 'Medical & Vaccination Record',
    purpose:
      'A doctor-signed summary of your health history, prescriptions, or immunizations needed for travel or care.',
    usedFor: ['Travel Requirements', 'Insurance Claims', 'Overseas Treatment', 'University Entry'],
    requirements: [
      'Use a signed copy showing the hospital stamp and doctor’s name.',
      'Keep medicine names, dosages, units, and vaccine dates exact.',
      'Choose a translator familiar with simple medical terms.',
      'Attach a signed accuracy statement and handle files privately.',
    ],
    estimatedTime: '1–3 business days',
    tip: 'Always double-check numbers, allergy details, and batch/lot numbers after translation.',
  },
  'custom-document': {
    id: 'custom-document',
    title: 'Public Document',
    purpose:
      'A general official record issued by a government office, court, or public institution for formal verification.',
    usedFor: ['Government Filing', 'Legal Use', 'Embassy Submission', 'Personal Records'],
    requirements: [
      'Start with a clear, complete copy showing all pages and seals.',
      'Translate every heading, body text, stamp, and handwritten note.',
      'Keep names, dates, and reference numbers accurate and consistent.',
      'Attach a signed Certificate of Accuracy with translator details.',
    ],
    estimatedTime: 'Varies by length',
    tip: 'Ask the receiving office beforehand if they need sworn or notarized certification.',
  },
};

export function getDocumentInfoByTemplateId(templateId: string): DocumentInfo {
  return INFO_MAP[templateId] || INFO_MAP['custom-document'];
}

export function getDocumentInfoByCategory(
  category: string,
  title: string
): DocumentInfo {
  const t = title.toLowerCase();
  if (t.includes('birth')) return INFO_MAP['birth-certificate'];
  if (t.includes('marriage')) return INFO_MAP['marriage-certificate'];
  if (t.includes('passport') || t.includes('national id')) return INFO_MAP['passport-id'];
  if (t.includes('police') || t.includes('clearance')) return INFO_MAP['police-clearance'];
  if (t.includes('medical') || t.includes('vaccin')) return INFO_MAP['medical-record'];
  if (category === 'Education' || t.includes('degree') || t.includes('transcript')) {
    return INFO_MAP['academic-transcript'];
  }
  return INFO_MAP['custom-document'];
}
