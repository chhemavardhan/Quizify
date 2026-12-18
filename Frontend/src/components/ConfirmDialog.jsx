import Modal from './Modal';
import Button from './Button';

// "Are you sure?" pop-up used before deleting things
const ConfirmDialog = ({ open, title = 'Are you sure?', message, confirmText = 'Delete', loading = false, onConfirm, onCancel }) => (
  <Modal open={open} title={title} onClose={onCancel}>
    <p className="confirm-message">{message}</p>
    <div className="modal-actions">
      <Button variant="ghost" onClick={onCancel}>Cancel</Button>
      <Button variant="danger" onClick={onConfirm} loading={loading}>{confirmText}</Button>
    </div>
  </Modal>
);

export default ConfirmDialog;
