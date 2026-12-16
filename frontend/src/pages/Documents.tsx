
import { useRef, useState } from 'react'
import type { ChangeEvent, DragEvent } from 'react'
import {
  Files,
  Upload,
  Search,
  Trash2,
  FileText,
} from 'lucide-react'
import EmptyState from '../components/EmptyState'

interface DocumentItem {
  id: string
  name: string
  size: number
  addedAt: string
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function Documents() {
  const [documents, setDocuments] = useState<DocumentItem[]>([])
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)

  const fileInput = useRef<HTMLInputElement>(null)

  function addFiles(files: File[]) {
    const accepted: DocumentItem[] = []
    const rejected: string[] = []

    for (const file of files) {
      if (
        !file.name.toLowerCase().endsWith('.pdf') ||
        file.size === 0 ||
        file.size > 20 * 1024 * 1024
      ) {
        rejected.push(file.name)
        continue
      }

      accepted.push({
        id: crypto.randomUUID(),
        name: file.name,
        size: file.size,
        addedAt: new Date().toLocaleDateString(),
      })
    }

    setDocuments((previous) => [...previous, ...accepted])

    setError(
      rejected.length
        ? `Rejected: ${rejected.join(', ')}. Select non-empty PDF files up to 20 MB.`
        : ''
    )
  }

  function handleSelection(event: ChangeEvent<HTMLInputElement>) {
    addFiles(Array.from(event.target.files || []))
    event.target.value = ''
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setDragging(false)
    addFiles(Array.from(event.dataTransfer.files))
  }

  function removeDocument(id: string) {
    setDocuments((previous) =>
      previous.filter((document) => document.id !== id)
    )
  }

  const filteredDocuments = documents.filter((document) =>
    document.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="overline">KNOWLEDGE MANAGEMENT</span>
          <h1>Document Library</h1>
          <p>Organise and manage enterprise knowledge sources.</p>
        </div>

        <button
          className="button primary"
          onClick={() => fileInput.current?.click()}
        >
          <Upload size={18} />
          Select documents
        </button>
      </div>

      <input
        ref={fileInput}
        type="file"
        accept=".pdf,application/pdf"
        multiple
        hidden
        onChange={handleSelection}
      />

      <div className="notice">
        <Files size={20} />
        <div>
          <strong>Local selection preview</strong>
          <p>
            Files are not uploaded or indexed yet.
            Only file metadata is displayed temporarily.
            Selections reset when you leave this page.
          </p>
        </div>
      </div>

      <div
        className={`dropzone ${dragging ? 'dragging' : ''}`}
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <div className="feature-icon">
          <Upload size={27} />
        </div>

        <h3>Drag and drop your documents</h3>

        <p className="muted">
          PDF files · Maximum 20 MB per file
        </p>

        <button
          className="button secondary"
          onClick={() => fileInput.current?.click()}
        >
          Browse files
        </button>
      </div>

      {error && (
        <div className="error-notice" role="alert">
          {error}
        </div>
      )}

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3>Selected documents</h3>
            <span className="muted small-text">
              {documents.length} files selected
            </span>
          </div>

          <div className="search-field">
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search documents"
              aria-label="Search documents"
            />
          </div>
        </div>

        {filteredDocuments.length === 0 ? (
          <EmptyState
            icon={<Files size={32} />}
            title={
              documents.length
                ? 'No matching documents'
                : 'No documents selected'
            }
            description={
              documents.length
                ? 'Try another search term.'
                : 'Select a PDF to preview its metadata.'
            }
          />
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Document name</th>
                  <th>Size</th>
                  <th>Selected on</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredDocuments.map((document) => (
                  <tr key={document.id}>
                    <td>
                      <div className="file-name">
                        <FileText size={20} />
                        {document.name}
                      </div>
                    </td>
                    <td>{formatSize(document.size)}</td>
                    <td>{document.addedAt}</td>
                    <td>
                      <span className="tag">Local preview</span>
                    </td>
                    <td>
                      <button
                        className="icon-button danger"
                        onClick={() => removeDocument(document.id)}
                        aria-label={`Remove ${document.name}`}
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  )
}
