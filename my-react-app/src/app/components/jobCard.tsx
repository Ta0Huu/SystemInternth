import './jobCard.css'

interface JobCardProps {
  id: number
  company: string
  companyCategory: string
  jobTitle: string
  jobType: string[]
  position: string
  salary: string
  applicants: number
  onClick: (id: number) => void
}

export function JobCard({
  id,
  company,
  companyCategory,
  jobTitle,
  jobType,
  position,
  salary,
  applicants,
  onClick,
}: JobCardProps) {
  return (
    <div className="job-card" onClick={() => onClick(id)}>
      <div className="job-card-header">
        <div className="company-info">
          <div className="company-logo">
            <div className="logo-placeholder">{company.charAt(0)}</div>
          </div>
          <div className="company-details">
            <p className="company-name">{company}</p>
            <p className="company-category">{companyCategory}</p>
          </div>
        </div>
        <span className="recruiting-badge">รับสมัคร</span>
      </div>

      <h3 className="job-title">{jobTitle}</h3>

      <div className="job-tags">
        {jobType.map((type, index) => (
          <span key={index} className="tag">
            {type}
          </span>
        ))}
      </div>

      <div className="job-details">
        <p>
          <strong>หมวดหมู่:</strong> {position}
        </p>
        <p>
          <strong>จำนวนรับสมัคร:</strong> {applicants} คน
        </p>
        <p>
          <strong>เงินเดือน:</strong> {salary}
        </p>
      </div>

      <div className="applicants-count">
        <span>{applicants} อัตราที่ค้นหา</span>
      </div>
    </div>
  )
}
