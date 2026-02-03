import './loginModal.css'

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
  onLogin: () => void
}

export function LoginModal({ isOpen, onClose, onLogin }: LoginModalProps) {
  if (!isOpen) return null

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-icon">!</div>
        <h2>ยังไม่เข้าสู่ระบบ</h2>
        <p>โปรดเข้าสู่ระบบผู้ใช้/บัญชีศักยภาพที่จะสามารถจองสำเนาหรือต่อวันได้</p>
        
        <div className="modal-buttons">
          <button className="login-button" onClick={onLogin}>
            เข้าสู่ระบบ
          </button>
          <button className="cancel-button" onClick={onClose}>
            ยกเลิก
          </button>
        </div>
      </div>
    </div>
  )
}
