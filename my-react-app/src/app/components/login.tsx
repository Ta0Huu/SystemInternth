import { useState } from 'react'
import './login.css'

interface LoginProps {
  onBack: () => void
  onNavigateToRegister: () => void
}

export function Login({ onBack, onNavigateToRegister }: LoginProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle login logic here
    console.log('Login attempt:', { email, password })
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <button className="back-button" onClick={onBack}>
          ← กลับสู่หน้าที่แล้ว
        </button>

        <h1>เข้าสู่ระบบ</h1>
        <p className="login-subtitle">สำหรับนิสิตศิษย์ ผู้หางาน และบริษัทประกาศงาน</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="email"
              placeholder="อีเมล"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <div className="password-input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="รหัสผ่าน"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                👁️
              </button>
            </div>
          </div>

          <button type="submit" className="submit-button">
            เข้าสู่ระบบ
          </button>
        </form>

        <p className="signup-link">
          ยังไม่มีบัญชี ? <a onClick={onNavigateToRegister}>สมัครสมาชิก</a>
        </p>
      </div>
    </div>
  )
}
