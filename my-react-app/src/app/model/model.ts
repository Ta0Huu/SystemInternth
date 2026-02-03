export interface Job {
  id: number
  company: string
  companyCategory: string
  jobTitle: string
  jobType: string[]
  position: string
  salary: string
  applicants: number
  description?: string[]
  qualifications?: string[]
  benefits?: string[]
  workingHours?: string
  location?: string
  companyInfo?: string
  companyAddress?: string
  phone?: string
  website?: string
}

export const jobsData: Job[] = [
  {
    id: 1,
    company: 'Cyber Defense',
    companyCategory: 'เทคโนโลยีสารสนเทศ - สวนสลาว',
    jobTitle: 'Marketing (Relation)',
    jobType: ['งานประจำ', 'ทำงานออนไลน์'],
    position: 'การตลาด',
    salary: '15,000 - 22,000 บาท',
    applicants: 4,
    description: [
      'สร้างความสัมพันธ์ที่ดีกับลูกเค้าเพื่อเพิ่มยอดขาย',
      'วางแผนการตลาดงานสื่อสารธุรกิจดิจิทอล',
      'วิเคราะห์ข้อมูลผลลัพธ์และแนวโน้มตลาดออนไลน์',
      'จัดกิจกรรมการเปิดตัวสินค้าและการสื่อสารความรู้',
      'จัดการสื่อสารและใบตอบกลับที่ทักษ์ด้านการบริการ',
      'วางแผนการค้นหาความพอดอยูใส่ตัว',
      'วิเคราะห่งผลการตลาดและบริหารกลยุทธ์การตลาด',
    ],
    qualifications: [
      'ปริญญาตรีสาขาการตลาดหรือสาขาที่เกี่ยวข้อง',
      'มีทักษะในการสื่อสารและพรีเซนท์งานที่ดี',
      'มีความคิดสร้างสรรค์และแก้ปัญหาเฉพาะหน้า',
      'มีความรู้ในการใช้เครื่องมือการตลาด',
      'สามารถทำงานภายใต้ความกดดันและทำงานทีม',
      'เป็นคนที่มีใจกว้างและยินดีรับฟังทุกอย่าง',
      'มีความยืดหยุ่นการจัดเวลาและเครื่องมือการบริหาร',
    ],
    workingHours: '5 วัน/สัปดาห์ ⏰ 09:00 - 18:00 น.',
    benefits: ['ประกันสังคม', 'โบนัส', 'ค่าคอมมิชชั่น'],
    location: 'ประจำออฟฟิศ',
    companyInfo: 'Cyber Security Services ดูทั้งสิบ',
    companyAddress: 'NASA STREET Building B, 99/1 Room L Ramkhamhaeng Road, Suan Luang สวนหลวง สวนหลวง กรุงเทพมหานคร 10250',
    phone: '0982596261',
    website: 'cyberdefense.co.th',
  },
  {
    id: 2,
    company: 'Zennium',
    companyCategory: 'สื่อสารและโสตทัศน์ - เมืองประเวศ',
    jobTitle: 'Production - Editor',
    jobType: ['ฝึกงาน', 'ทำงานออนไลน์'],
    position: 'การตลาด',
    salary: 'ตามหลักสัญญา',
    applicants: 4,
  },
  {
    id: 3,
    company: 'CloudCommerce',
    companyCategory: 'เทคโนโลยีสารสนเทศ - หลักสี่',
    jobTitle: 'Video Editor',
    jobType: ['ฝึกงาน', 'ทำงานออนไลน์'],
    position: 'สื่อสาร/โปรแกรม',
    salary: 'ตามหลักสัญญา',
    applicants: 4,
  },
  {
    id: 4,
    company: 'Cyber Defense',
    companyCategory: 'เทคโนโลยีสารสนเทศ - สวนสลาว',
    jobTitle: 'IT Security',
    jobType: ['ฝึกงาน'],
    position: 'คอมพิวเตอร์/ไอที',
    salary: '200 บาท',
    applicants: 4,
  },
  {
    id: 5,
    company: 'Health Care',
    companyCategory: 'สาธารณสุข - เมืองสิงห์',
    jobTitle: 'ตัวแทนประกันชีวิต',
    jobType: ['ฝึกงาน', 'ทำงานออนไลน์'],
    position: 'ประกันชีวิต/การเงิน',
    salary: 'ตามหลักสัญญา',
    applicants: 4,
  },
  {
    id: 6,
    company: 'BFC Dental',
    companyCategory: 'เทคโนโลยีสารสนเทศ - บางนัก',
    jobTitle: 'เจ้าหน้าที่ทันตแพทย์',
    jobType: ['ฝึกงาน'],
    position: 'สาธารณสุข/การแพทย์',
    salary: '4,500 - 5,200 บาท',
    applicants: 4,
  },
  {
    id: 7,
    company: 'Real Estate',
    companyCategory: 'บริการ - เมืองลาดพร้าว',
    jobTitle: 'ผู้ช่วยผู้สอบบัญชี (สาขา บางบูรี)',
    jobType: ['งานประจำ', 'ทำงานออนไลน์'],
    position: 'บัญชี/การเงิน',
    salary: '15,000 - 18,000 บาท',
    applicants: 4,
  },
  {
    id: 8,
    company: 'Pharmaceutical',
    companyCategory: 'บริการ - เมืองสายไหม',
    jobTitle: 'เจ้าหน้าที่ทรัพยากรมนุษย์',
    jobType: ['งานประจำ'],
    position: 'การพัฒนาบุคลากล/HR',
    salary: '12,000 - 16,000 บาท',
    applicants: 4,
  },
  {
    id: 9,
    company: 'BrightTech',
    companyCategory: 'เทคโนโลยีสารสนเทศ - บางกะปิ',
    jobTitle: 'UI/UX Designer',
    jobType: ['งานประจำ', 'ทำงานออนไลน์'],
    position: 'ออกแบบผลิตภัณฑ์',
    salary: '18,000 - 25,000 บาท',
    applicants: 3,
  },
  {
    id: 10,
    company: 'Green Foods',
    companyCategory: 'อาหารและเครื่องดื่ม - จตุจักร',
    jobTitle: 'Digital Marketing',
    jobType: ['งานประจำ'],
    position: 'การตลาดออนไลน์',
    salary: '16,000 - 22,000 บาท',
    applicants: 5,
  },
  {
    id: 11,
    company: 'Smart Logistics',
    companyCategory: 'ขนส่ง - ลาดกระบัง',
    jobTitle: 'Customer Support',
    jobType: ['งานประจำ', 'ทำงานออนไลน์'],
    position: 'บริการลูกค้า',
    salary: '14,000 - 19,000 บาท',
    applicants: 6,
  },
  {
    id: 12,
    company: 'Creative Studio',
    companyCategory: 'สื่อสารและโสตทัศน์ - ห้วยขวาง',
    jobTitle: 'Graphic Designer',
    jobType: ['ฝึกงาน'],
    position: 'ออกแบบกราฟิก',
    salary: 'ตามหลักสัญญา',
    applicants: 2,
  },
]
