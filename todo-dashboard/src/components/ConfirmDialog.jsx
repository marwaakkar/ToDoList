import { createPortal } from 'react-dom'
import { Trash2 } from 'lucide-react'
import '../styles/confirm.css'

function ConfirmDialog({ title, onConfirm, onCancel }) {
  return createPortal(
    <div
      className="modal-overlay"
      onClick={onCancel}
      onKeyDown={(event) => event.key === 'Escape' && onCancel()}
    >
      <div
        className="confirm-box"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        onClick={(event) => event.stopPropagation()}
      >
        <span className="confirm-icon">
          <Trash2 size={26} />
        </span>
        <h2 id="confirm-title">Supprimer la tâche ?</h2>
        <p>
          La tâche <strong>« {title} »</strong> sera supprimée définitivement.
        </p>
        <div className="confirm-actions">
          <button type="button" className="secondary-button" onClick={onCancel} autoFocus>
            Annuler
          </button>
          <button type="button" className="confirm-delete" onClick={onConfirm}>
            Supprimer
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default ConfirmDialog