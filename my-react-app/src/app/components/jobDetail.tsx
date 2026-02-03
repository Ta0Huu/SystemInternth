import { useState } from 'react'
import type { Job } from '../model/model'
import { LoginModal } from './loginModal'
import './jobDetail.css'

interface JobDetailProps {
  job: Job
  onBack: () => void
  onLoginClick?: () => void
}

export function JobDetail({ job, onBack, onLoginClick }: JobDetailProps) {
  const [showLoginModal, setShowLoginModal] = useState(false)

  const handleApplyClick = () => {
    setShowLoginModal(true)
  }

  const handleLoginClick = () => {
    setShowLoginModal(false)
    if (onLoginClick) {
      onLoginClick()
    }
  }
  return (
    <div className="job-detail-page">
      <div className="job-detail-container">
        <button className="back-button" onClick={onBack}>
          ← งานสำหรับคุณ
        </button>

        <div className="job-detail-content">
          <div className="job-detail-left">
            <div className="job-detail-header">
              <h1>{job.jobTitle}</h1>
              <div className="company-badge">
                <span className="verified-icon">✓</span>
                <span>{job.company}</span>
              </div>
            </div>

            <div className="job-tags-section">
              {job.jobType.map((type, index) => (
                <span key={index} className="job-tag">
                  {type}
                </span>
              ))}
            </div>

            <div className="job-info-item">
              <strong>หมวดหมู่:</strong> {job.position}
            </div>

            <div className="job-info-item">
              <strong>จำนวนรับสมัคร:</strong> {job.applicants} อัตรา
            </div>

            <div className="job-section">
              <h3>ลักษณะงาน</h3>
              {job.description && (
                <ol>
                  {job.description.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ol>
              )}
            </div>

            <div className="job-section">
              <h3>คุณสมบัติผู้สมัคร</h3>
              {job.qualifications && (
                <ol>
                  {job.qualifications.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ol>
              )}
            </div>

            <div className="job-section">
              <h3>เงินเดือน/ค่าตอบแทน</h3>
              <p>{job.salary}</p>
            </div>

            <div className="job-section">
              <h3>สวัสดิการ</h3>
              {job.benefits && (
                <ul>
                  {job.benefits.map((benefit, index) => (
                    <li key={index}>{benefit}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="job-section">
              <h3>สถานที่ปฏิบัติงาน</h3>
              <p>{job.location}</p>
            </div>

            <div className="job-section">
              <h3>วันเวลาและระยะเวลางาน</h3>
              <p>{job.workingHours}</p>
            </div>

            <div className="job-actions">
              <button className="apply-button" onClick={handleApplyClick}>
                สมัครสำเนจ
              </button>
            </div>
          </div>

          <div className="job-detail-right">
            <div className="company-card">
              <h3>ผู้ประกาศงาน</h3>
              <div className="company-logo-large">
                {job.company.charAt(0)}
              </div>
              <h4>{job.company}</h4>
              <div className="verified-badge">
                <span className="verified-icon">✓</span>
                <span>Verified Account</span>
              </div>
              <button className="contact-button">
                ติดต่อสมัครงานด้วยตัวละอื่อื่อ
              </button>

              <div className="company-contact">
                <h4>ข้อมูลติดต่อ</h4>
                {job.phone && (
                  <p>
                    <strong>📞</strong> {job.phone}
                  </p>
                )}
                {job.website && (
                  <p>
                    <strong>🌐</strong> {job.website}
                  </p>
                )}
              </div>

              <div className="company-details">
                <h4>ผู้ลงอยุต</h4>
                <p>HR (HR)</p>
                <p>{job.companyInfo}</p>
              </div>

              {job.companyAddress && (
                <div className="company-location">
                  <h4>ที่อยู่</h4>
                  <p>{job.companyAddress}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <LoginModal
          isOpen={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onLogin={handleLoginClick}
        />
      </div>
    </div>
  )
}
