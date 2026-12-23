export interface CertData {
  id: string;
  credentialId: string;
  recipientName: string;
  program: string;
  organization: string;
  location: string;
  startDate: string;
  endDate: string;
  issueDate: string;
  ceoName: string;
  directorName: string;
  focus: string;
  contribution: string;
  status: string;
  createdAt?: string | Date;
}

export interface DashboardStats {
  certificateCount: number;
  moduleCount: number;
  lessonCount: number;
  runCount: number;
  quizCount: number;
  messageCount: number;
  progressCount: number;
  totalDistanceM: number;
  totalAvoided: number;
  avgScorePct: number;
}
