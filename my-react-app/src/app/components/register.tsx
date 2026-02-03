import { useState } from 'react'
import './register.css'

interface RegisterProps {
  onBack: () => void
  onNavigateToLogin: () => void
}

export function Register({ onBack, onNavigateToLogin }: RegisterProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [passwordMatch, setPasswordMatch] = useState(true)

  const handlePasswordChange = (value: string) => {
    setPassword(value)
    if (confirmPassword) {
      setPasswordMatch(value === confirmPassword)
    }
  }

  const handleConfirmPasswordChange = (value: string) => {
    setConfirmPassword(value)
    setPasswordMatch(password === value)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      setPasswordMatch(false)
      return
    }
    // Handle registration logic here
    console.log('Register attempt:', { email, password })
  }

  return (
    <div className="register-page">
      <div className="register-container">
        <button className="back-button" onClick={onBack}>
          ← กลับสู่หน้าที่แล้ว
        </button>

        <h1>สมัครสมาชิก</h1>
        <p className="register-subtitle">สำหรับนิสิตศิษย์ ผู้หางาน และบริษัทประกาศงาน</p>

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
                onChange={(e) => handlePasswordChange(e.target.value)}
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

          <div className="form-group">
            <div className="password-input-wrapper">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="ยืนยันรหัสผ่าน"
                value={confirmPassword}
                onChange={(e) => handleConfirmPasswordChange(e.target.value)}
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                👁️
              </button>
            </div>
            {!passwordMatch && (
              <span className="error-message">รหัสผ่านไม่ตรงกัน</span>
            )}
          </div>

          <button type="submit" className="submit-button">
            สมัครสมาชิก
          </button>
        </form>

        <p className="login-link">
          มีบัญชีอยู่แล้ว ? <a onClick={onNavigateToLogin}>เข้าสู่ระบบ</a>
        </p>
      </div>
    </div>
  )
}
