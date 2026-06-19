export interface Certificate {
  certificateId: string;
  studentName: string;
  rollNumber: string;
  department: string;
  college: string;
  startDate: string;
  endDate: string;
  issueDate: string;
  internshipProgram: string;
  status: "VALID" | "EXPIRED" | "REVOKED";
}

// Mock certificate database
const certificateDatabase: Certificate[] = [
  {
    certificateId: "CID-001",
    studentName: "T Jai Ganesh",
    rollNumber: "22NE1A4220",
    department: "Computer Science Engineering",
    college: "Sri Venkateswara College of Engineering and Technology",
    startDate: "05 May 2026",
    endDate: "05 July 2026",
    issueDate: "05 July 2026",
    internshipProgram: "Full Stack Development Internship",
    status: "VALID",
  },
  {
    certificateId: "CID-002",
    studentName: "Priya Sharma",
    rollNumber: "22NE1A4215",
    department: "Electronics and Communication Engineering",
    college: "Sri Venkateswara College of Engineering and Technology",
    startDate: "01 June 2026",
    endDate: "01 August 2026",
    issueDate: "01 August 2026",
    internshipProgram: "IoT and Embedded Systems Internship",
    status: "VALID",
  },
  {
    certificateId: "CID-003",
    studentName: "Arjun Reddy",
    rollNumber: "22NE1A4210",
    department: "Mechanical Engineering",
    college: "Sri Venkateswara College of Engineering and Technology",
    startDate: "15 April 2026",
    endDate: "15 June 2026",
    issueDate: "15 June 2026",
    internshipProgram: "CAD and Design Internship",
    status: "VALID",
  },
  {
    certificateId: "CID-004",
    studentName: "Anjali Patel",
    rollNumber: "22NE1A4205",
    department: "Computer Science Engineering",
    college: "Sri Venkateswara College of Engineering and Technology",
    startDate: "10 May 2026",
    endDate: "10 July 2026",
    issueDate: "10 July 2026",
    internshipProgram: "Data Science and Analytics Internship",
    status: "VALID",
  },
];

export function searchCertificate(certificateId: string): Certificate | null {
  const certificate = certificateDatabase.find(
    (cert) => cert.certificateId.toUpperCase() === certificateId.toUpperCase()
  );
  return certificate || null;
}

export function getAllCertificates(): Certificate[] {
  return certificateDatabase;
}
