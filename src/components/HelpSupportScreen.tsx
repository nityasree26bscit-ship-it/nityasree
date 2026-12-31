import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  HelpCircle,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';

interface HelpSupportScreenProps {
  onNotify: (message: string) => void;
}

const FAQS = [
  {
    q: 'What is Transcheck used for?',
    a: 'Transcheck helps you organize, verify, and track checklists for public document translations such as birth, marriage, and educational certificates.',
  },
  {
    q: 'What is the difference between certified and notarized translation?',
    a: 'A certified translation includes a signed Certificate of Accuracy from the translator. A notarized translation adds a notary stamp confirming the translator’s signature.',
  },
  {
    q: 'Which file formats are supported for upload?',
    a: 'You can select PDF, JPG, JPEG, and PNG files on the Upload Documents page to keep track of your scanned files.',
  },
  {
    q: 'How do I download my checklist as a PDF?',
    a: 'Open any live checklist (or a saved snapshot) and tap "Download Checklist as PDF". Choose "Save as PDF" in the print dialog.',
  },
  {
    q: 'Where is my data stored?',
    a: 'All checklists, uploaded file names, saved snapshots, and preferences are stored locally on your device for privacy and offline access.',
  },
  {
    q: 'Can I mark documents as Missing instead of Pending?',
    a: 'Yes. Inside any checklist, tap the "Missing" pill button on an item to flag it. It will automatically appear at the top of Missing Actions and Priority Checklist.',
  },
];

export function HelpSupportScreen({ onNotify }: HelpSupportScreenProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    setSent(true);
    setSubject('');
    setMessage('');
    onNotify('Support request recorded');
  };

  return (
    <>
      <section className="hero-card" aria-label="Help and support overview">
        <div className="hero-top">
          <div>
            <p className="hero-label">We’re Here to Help</p>
            <h2 className="hero-value" style={{ fontSize: 22 }}>
              Help &amp; Support
            </h2>
          </div>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: 'rgba(255,255,255,0.16)',
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
            }}
          >
            <HelpCircle size={20} />
          </div>
        </div>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, opacity: 0.9 }}>
          Find quick answers to common questions or reach out to our support
          team for help with your translation checklists.
        </p>
      </section>

      <section className="phase-block" aria-label="Frequently asked questions">
        <div className="section-header">
          <h3 className="section-title">Frequently Asked Questions</h3>
          <span className="phase-count">{FAQS.length}</span>
        </div>

        <div className="list-stack">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.q} className="faq-card">
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp size={17} color="var(--primary)" style={{ flexShrink: 0 }} />
                  ) : (
                    <ChevronDown size={17} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                  )}
                </button>
                {isOpen && <p className="faq-answer">{faq.a}</p>}
              </div>
            );
          })}
        </div>
      </section>

      <section className="card form-stack" aria-label="Contact support">
        <div className="guide-head">
          <div className="template-icon" style={{ width: 34, height: 34 }}>
            <MessageCircle size={18} />
          </div>
          <div>
            <h3 className="card-title">Contact Support</h3>
            <p className="card-meta" style={{ marginTop: 2 }}>
              <Mail size={11} />
              <span>support@transcheck.app</span>
              <span>·</span>
              <Clock size={11} />
              <span>Mon–Sat, 9 AM – 6 PM</span>
            </p>
          </div>
        </div>

        {sent ? (
          <div className="elig-status-card eligible">
            <div className="elig-status-top">
              <CheckCircle2 size={20} />
              <div>
                <h4 className="elig-status-title">Message Saved</h4>
                <p className="elig-status-sub">
                  Thanks for reaching out! Your support message has been recorded in this offline demo.
                </p>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ height: 38 }}
              onClick={() => setSent(false)}
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form className="form-stack" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="support-subject">Subject</label>
              <input
                id="support-subject"
                className="input"
                type="text"
                placeholder="e.g., Question about certified translation"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="support-message">Message</label>
              <textarea
                id="support-message"
                className="textarea"
                placeholder="Describe how we can help you..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <Send size={16} />
              Send Support Request
            </button>
          </form>
        )}
      </section>
    </>
  );
}
