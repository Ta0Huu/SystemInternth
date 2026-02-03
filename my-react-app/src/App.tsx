import { useState } from 'react'
import './App.css'
import { Navbar } from './app/components/navbar'
import { JobCard } from './app/components/jobCard'
import { JobDetail } from './app/components/jobDetail'
import { Login } from './app/components/login'
import { Register } from './app/components/register'
import { jobsData } from './app/model/model'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [currentJobPage, setCurrentJobPage] = useState(1)
  const [selectedFilter, setSelectedFilter] = useState('ทั้งหมด')
  const [selectedJobId, setSelectedJobId] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const jobsPerPage = 12

  const filterOptions = ['ทั้งหมด', 'งานประจำ', 'ฝึกงาน', 'ทำงานออนไลน์']

  const filteredJobs = jobsData.filter((job) => {
    const matchesFilter = selectedFilter === 'ทั้งหมด' || job.jobType.includes(selectedFilter)
    const matchesSearch = searchQuery === '' || 
      job.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.position.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const totalJobPages = Math.ceil(filteredJobs.length / jobsPerPage)
  const startIndex = (currentJobPage - 1) * jobsPerPage
  const currentJobs = filteredJobs.slice(startIndex, startIndex + jobsPerPage)

  const handleNavigate = (page: string) => {
    setCurrentPage(page)
    if (page === 'all-jobs') {
      setCurrentJobPage(1)
      setSelectedFilter('ทั้งหมด')
      setSearchQuery('')
    }
  }

  const handleJobPageChange = (page: number) => {
    if (page >= 1 && page <= totalJobPages) {
      setCurrentJobPage(page)
    }
  }

  const handleFilterChange = (filter: string) => {
    setSelectedFilter(filter)
    setCurrentJobPage(1)
  }

  const handleJobClick = (jobId: number) => {
    setSelectedJobId(jobId)
    setCurrentPage('job-detail')
  }

  const handleBackToJobs = () => {
    setSelectedJobId(null)
    setCurrentPage('all-jobs')
  }

  const handleNavigateToLogin = () => {
    setCurrentPage('login')
  }

  const handleNavigateToRegister = () => {
    setCurrentPage('register')
  }

  const selectedJob = jobsData.find((job) => job.id === selectedJobId)

  return (
    <>
      <Navbar onNavigate={handleNavigate} onLoginClick={handleNavigateToLogin} />
      {currentPage === 'home' && (
        <div className="landing-page">
          <div className="content">
            <div className="left-section">
              <h1>เกี่ยวกับเรา</h1>
              <p className="intro-text">
                INTERNTH (อินเทิร์น ทีอยู่) เป็นแพลตฟอร์มลงประกาศงานฟรี ที่เชื่อมต่อนักศึกษาฝึกงานกับโอกาส
                การฝึกงานที่เหมาะสม ด้วยเทคโนโลยี AI ที่ช่วยจับคู่มูลค่าอย่างแม่นยำ เพื่อให้การค้นหางานและคน
                เป็นไปอย่างมีประสิทธิภาพสูงสุด
              </p>
              <p className="detail-text">
                นอกจากนี้เรายังมี งานสำหรับเด็กจบใหม่ และงานเกี่ยนตรับนักศึกษาจบใหม่ งานประจำที่รับผู้มี
                ประสบการณ์ หรือจางพาร์ทไทม์ จากบริษัตชั้นนำต่างๆ มากมาย ทั่วทุกจิงหวัดในไทย
              </p>
              <div className="illustration">
                <div className="illustration-placeholder">
                  <div className="character-group">
                    <div className="character">👨‍💼</div>
                    <div className="character">👨‍🎓</div>
                    <div className="character">👩‍💼</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="right-section">
              <h2 className="stats-title">ตำแหน่งงาน ที่ยังเปิดรับสมัครล่าสุด !</h2>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">🎓</div>
                  <div className="stat-number">2,298</div>
                  <div className="stat-title">ที่ฝึกงาน</div>
                  <div className="stat-subtitle">ที่ฝึกงานใกล้ฉัน หาฝึกงานมีเยี่ยเลี้ยง</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">💼</div>
                  <div className="stat-number">6,386</div>
                  <div className="stat-title">งานประจำ</div>
                  <div className="stat-subtitle">งานเข้าออฟฟิศ, งาน Work from Home</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">🕐</div>
                  <div className="stat-number">234</div>
                  <div className="stat-title">งานพาร์ทไทม์</div>
                  <div className="stat-subtitle">งาน Part Time งานนอกเวลา รายได้เสริม</div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">🤝</div>
                  <div className="stat-number">296</div>
                  <div className="stat-title">งานระยะสัญญา</div>
                  <div className="stat-subtitle">งานสัญญาจ้าง หรือ งาน Contacts</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {currentPage === 'all-jobs' && (
        <div className="all-jobs-page">
          <div className="jobs-header">
            <h1>งานที่เปิดรับสมัคร {filteredJobs.length} ตำแหน่ง</h1>
            <div className="search-container">
              <input
                type="text"
                className="search-input"
                placeholder="ค้นหาตำแหน่งงาน"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="search-button">
                🔍
              </button>
            </div>
          </div>
          <div className="filter-container">
            {filterOptions.map((filter) => (
              <button
                key={filter}
                className={`filter-tag ${selectedFilter === filter ? 'active' : ''}`}
                onClick={() => handleFilterChange(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="jobs-grid">
            {currentJobs.map((job) => (
              <JobCard key={job.id} {...job} onClick={handleJobClick} />
            ))}
          </div>
          <div className="pagination">
            <button
              className="page-button"
              onClick={() => handleJobPageChange(currentJobPage - 1)}
              disabled={currentJobPage === 1}
            >
              ก่อนหน้า
            </button>
            {Array.from({ length: totalJobPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  className={`page-button ${page === currentJobPage ? 'active' : ''}`}
                  onClick={() => handleJobPageChange(page)}
                >
                  {page}
                </button>
              )
            )}
            <button
              className="page-button"
              onClick={() => handleJobPageChange(currentJobPage + 1)}
              disabled={currentJobPage === totalJobPages}
            >
              ถัดไป
            </button>
          </div>
        </div>
      )}
      {currentPage === 'job-detail' && selectedJob && (
        <JobDetail job={selectedJob} onBack={handleBackToJobs} onLoginClick={handleNavigateToLogin} />
      )}
      {currentPage === 'login' && (
        <Login onBack={() => setCurrentPage('all-jobs')} onNavigateToRegister={handleNavigateToRegister} />
      )}
      {currentPage === 'register' && (
        <Register onBack={() => setCurrentPage('all-jobs')} onNavigateToLogin={handleNavigateToLogin} />
      )}
    </>
  )
}

export default App
