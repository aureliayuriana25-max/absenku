export type Meta = {
  dataVersion: number;
  lastUpdated: string; // ISO timestamp
};

export type Student = {
  id: string;
  name: string;
  class?: string | null;
  createdAt: string; // ISO
  updatedAt: string; // ISO
};

export type AttendanceStatus = 'Hadir' | 'Tidak Hadir';

export type Attendance = {
  id: string;
  studentId: string;
  studentName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  status: AttendanceStatus;
  note: string;
  createdAt: string; // ISO
};
