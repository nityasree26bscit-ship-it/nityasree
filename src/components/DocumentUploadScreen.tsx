import { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileImage,
  FileText,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { UploadedDocument } from '../types';
import { formatFileSize } from '../utils/storage';

interface DocumentUploadScreenProps {
  uploadedDocs: UploadedDocument[];
  onAddDocs: (docs: UploadedDocument[]) => void;
  onRemoveDoc: (id: string) => void;
  onClearDocs: () => void;
  onNotify: (message: string) => void;
}

const UPLOAD_CATEGORIES = [
  'Birth Certificate',
  'Marriage Certificate',
  'Educational Certificate',
  'Passport / National ID',
  'Police Clearance',
  'Medical Record',
  'Other Public Document',
];

function getValidExtension(file: File): 'PDF' | 'JPG' | 'PNG' | null {
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();

  if (type === 'application/pdf' || name.endsWith('.pdf')) return 'PDF';
  if (
    type === 'image/jpeg' ||
    name.endsWith('.jpg') ||
    name.endsWith('.jpeg')
  ) {
    return 'JPG';
  }
  if (type === 'image/png' || name.endsWith('.png')) return 'PNG';
  return null;
}

export function DocumentUploadScreen({
  uploadedDocs,
  onAddDocs,
  onRemoveDoc,
  onClearDocs,
  onNotify,
}: DocumentUploadScreenProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [category, setCategory] = useState(UPLOAD_CATEGORIES[0]);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError(null);

    const accepted: UploadedDocument[] = [];
    const rejected: string[] = [];

    Array.from(fileList).forEach((file) => {
      const ext = getValidExtension(file);
      if (!ext) {
        rejected.push(file.name);
        return;
      }
      accepted.push({
        id: `doc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        size: file.size,
        mimeType: file.type || ext,
        extension: ext,
        category,
        uploadedAt: new Date().toLocaleString([], {
          day: '2-digit',
          month: 'short',
          hour: '2-digit',
          minute: '2-digit',
        }),
      });
    });

    if (rejected.length > 0) {
      setError(
        `Unsupported file${rejected.length > 1 ? 's' : ''}: ${rejected.join(
          ', '
        )}. Please upload PDF, JPG, or PNG files only.`
      );
    }

    if (accepted.length > 0) {
      onAddDocs(accepted);
      onNotify(
        accepted.length === 1
          ? `Uploaded "${accepted[0].name}"`
          : `Uploaded ${accepted.length} files`
      );
    }

    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    processFiles(e.dataTransfer.files);
  };

  return (
    <>
      <section className="card form-stack">
        <div className="doc-info-header">
          <div className="doc-info-icon">
            <UploadCloud size={20} />
          </div>
          <div>
            <h2 className="doc-info-title" style={{ fontSize: 16 }}>
              Upload Public Documents
            </h2>
            <p className="doc-info-sub">
              Supported formats: PDF, JPG, and PNG
            </p>
          </div>
        </div>

        <div className="field">
          <label htmlFor="upload-category">Document category</label>
          <select
            id="upload-category"
            className="select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {UPLOAD_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div
          className={`upload-dropzone ${isDragging ? 'dragging' : ''}`}
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          aria-label="Select PDF, JPG, or PNG files to upload"
        >
          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
            style={{ display: 'none' }}
            onChange={(e) => processFiles(e.target.files)}
          />
          <div className="upload-zone-icon">
            <UploadCloud size={28} />
          </div>
          <p className="upload-zone-title">Tap to select files</p>
          <p className="upload-zone-sub">or drag and drop here</p>
          <div className="upload-format-row">
            <span className="pill pill-progress">PDF</span>
            <span className="pill pill-progress">JPG</span>
            <span className="pill pill-progress">PNG</span>
          </div>
        </div>

        {error && (
          <div className="auth-error" role="alert" style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{error}</span>
          </div>
        )}
      </section>

      <section className="phase-block" aria-label="Uploaded files">
        <div className="section-header">
          <h3 className="section-title">
            Uploaded Files ({uploadedDocs.length})
          </h3>
          {uploadedDocs.length > 0 && (
            <button type="button" className="text-link" onClick={onClearDocs}>
              Clear All
            </button>
          )}
        </div>

        {uploadedDocs.length === 0 ? (
          <div className="card empty-state">
            <FileText size={28} />
            <h3>No files uploaded yet</h3>
            <p>
              Select a PDF, JPG, or PNG document above to see its file name listed here.
            </p>
          </div>
        ) : (
          <div className="list-stack">
            {uploadedDocs.map((doc) => (
              <div key={doc.id} className="uploaded-file-card">
                <div
                  className={`upload-ext-badge ${
                    doc.extension === 'PDF' ? 'ext-pdf' : 'ext-img'
                  }`}
                >
                  {doc.extension === 'PDF' ? (
                    <FileText size={18} />
                  ) : (
                    <FileImage size={18} />
                  )}
                </div>

                <div className="uploaded-file-body">
                  <p className="uploaded-file-name" title={doc.name}>
                    {doc.name}
                  </p>
                  <p className="uploaded-file-meta">
                    <span className="uploaded-file-ext">{doc.extension}</span>
                    <span>·</span>
                    <span>{formatFileSize(doc.size)}</span>
                    <span>·</span>
                    <span>{doc.category}</span>
                  </p>
                  <p className="uploaded-file-time">
                    <CheckCircle2 size={11} style={{ color: 'var(--accent)' }} />
                    <span>Added {doc.uploadedAt}</span>
                  </p>
                </div>

                <button
                  type="button"
                  className="mini-btn danger"
                  onClick={() => onRemoveDoc(doc.id)}
                  aria-label={`Remove ${doc.name}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <p style={{ margin: '0 0 4px', textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
        File names and details are saved locally on your device for offline tracking.
      </p>
    </>
  );
}
