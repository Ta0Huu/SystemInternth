import './navbar.css'

interface NavbarProps {
  onNavigate: (page: string) => void
  onLoginClick: () => void
}

export function Navbar({ onNavigate, onLoginClick }: NavbarProps) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="nav-links">
          <button className="nav-link" onClick={() => onNavigate('home')}>
            Home
          </button>
          <button className="nav-link" onClick={() => onNavigate('all-jobs')}>
            งานทั้งหมด
          </button>
        </div>
        <button className="login-nav-button" onClick={onLoginClick}>
          เข้าสู่ระบบ
        </button>
      </div>
    </nav>
  )
}
