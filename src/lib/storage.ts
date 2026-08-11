import { Student, Attendance, Meta } from './types';

const KEYS = {
  META: 'absenku_meta_v1',
  STUDENTS: 'absenku_students_v1',
  ATTENDANCE: 'absenku_attendance_v1',
};

function isBrowser() {
  return typeof window !== 'undefined' && !!window.localStorage;
}

function readRaw(key: string): any | null {
  if (!isBrowser()) return null;
  const raw = window.localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

function writeRaw(key: string, value: any) {
  if (!isBrowser()) throw new Error('LocalStorage not available');
  window.localStorage.setItem(key, JSON.stringify(value));
}

function uuidv4(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function timeHHMM(): string {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export async function getMeta(): Promise<Meta> {
  const raw = readRaw(KEYS.META);
  if (raw) return raw as Meta;
  const meta: Meta = { dataVersion: 1, lastUpdated: new Date().toISOString() };
  writeRaw(KEYS.META, meta);
  return meta;
}

export async function setMeta(meta: Meta): Promise<void> {
  writeRaw(KEYS.META, meta);
}

export async function getStudents(): Promise<Student[]> {
  const raw = readRaw(KEYS.STUDENTS);
  const list = (raw as Student[]) || [];
  if (list.length > 0) return list;

  // seed default students for first-time use
  const now = new Date().toISOString();
  const seeds: Student[] = [
    { id: uuidv4(), name: 'Andi', class: 'XI RPL 1', createdAt: now, updatedAt: now },
    { id: uuidv4(), name: 'Budi', class: 'XI RPL 1', createdAt: now, updatedAt: now },
    { id: uuidv4(), name: 'Citra', class: 'XI RPL 1', createdAt: now, updatedAt: now },
    { id: uuidv4(), name: 'Dinda', class: 'XI RPL 1', createdAt: now, updatedAt: now },
  ];
  writeRaw(KEYS.STUDENTS, seeds);
  const meta = await getMeta();
  meta.lastUpdated = new Date().toISOString();
  writeRaw(KEYS.META, meta);
  return seeds;
}

export async function addStudent(data: { name: string; class?: string | null }): Promise<Student> {
  const list = await getStudents();
  const now = new Date().toISOString();
  const s: Student = {
    id: uuidv4(),
    name: data.name,
    class: data.class ?? null,
    createdAt: now,
    updatedAt: now,
  };
  list.push(s);
  writeRaw(KEYS.STUDENTS, list);
  const meta = await getMeta();
  meta.lastUpdated = new Date().toISOString();
  writeRaw(KEYS.META, meta);
  return s;
}

export async function updateStudent(id: string, updates: Partial<Pick<Student, 'name' | 'class'>>): Promise<Student | null> {
  const list = await getStudents();
  const idx = list.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  const now = new Date().toISOString();
  list[idx] = { ...list[idx], ...updates, updatedAt: now };
  writeRaw(KEYS.STUDENTS, list);
  const meta = await getMeta();
  meta.lastUpdated = now;
  writeRaw(KEYS.META, meta);
  return list[idx];
}

export async function deleteStudent(id: string): Promise<void> {
  const list = await getStudents();
  const filtered = list.filter((r) => r.id !== id);
  writeRaw(KEYS.STUDENTS, filtered);
  const meta = await getMeta();
  meta.lastUpdated = new Date().toISOString();
  writeRaw(KEYS.META, meta);
}

export async function getAttendance(): Promise<Attendance[]> {
  const raw = readRaw(KEYS.ATTENDANCE);
  return (raw as Attendance[]) || [];
}

export async function getAttendanceByDate(date: string): Promise<Attendance[]> {
  const all = await getAttendance();
  return all.filter((a) => a.date === date);
}

export async function hasAttendance(studentId: string, date: string): Promise<boolean> {
  const all = await getAttendance();
  return all.some((a) => a.studentId === studentId && a.date === date);
}

export async function saveAttendance(input: { studentId: string; studentName: string; status: 'Hadir' | 'Tidak Hadir'; note?: string; date?: string; time?: string; }): Promise<Attendance> {
  const date = input.date ?? todayIso();
  const time = input.time ?? timeHHMM();
  if (await hasAttendance(input.studentId, date)) {
    throw new Error('Absensi hari ini sudah dilakukan');
  }
  const all = await getAttendance();
  const now = new Date().toISOString();
  const rec: Attendance = {
    id: uuidv4(),
    studentId: input.studentId,
    studentName: input.studentName,
    date,
    time,
    status: input.status,
    note: input.note ?? '',
    createdAt: now,
  };
  all.push(rec);
  writeRaw(KEYS.ATTENDANCE, all);
  const meta = await getMeta();
  meta.lastUpdated = now;
  writeRaw(KEYS.META, meta);
  return rec;
}

export async function exportAttendanceCSV(date?: string): Promise<string> {
  const rows = date ? await getAttendanceByDate(date) : await getAttendance();
  const header = ['No', 'Nama', 'Tanggal', 'Waktu', 'Status', 'Keterangan'];
  const lines = [header.join(',')];
  rows.forEach((r, i) => {
    const cols = [String(i + 1), escapeCsv(r.studentName), r.date, r.time, r.status, escapeCsv(r.note)];
    lines.push(cols.join(','));
  });
  return lines.join('\n');
}

function escapeCsv(s: string): string {
  if (s == null) return '';
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

export async function resetAllData(): Promise<void> {
  if (!isBrowser()) return;
  window.localStorage.removeItem(KEYS.META);
  window.localStorage.removeItem(KEYS.STUDENTS);
  window.localStorage.removeItem(KEYS.ATTENDANCE);
}

export async function migrateIfNeeded(): Promise<void> {
  const meta = await getMeta();
  if (!meta || meta.dataVersion === 1) return;
  // Example placeholder for future migrations
  // if (meta.dataVersion === 0) { ... }
  meta.dataVersion = 1;
  meta.lastUpdated = new Date().toISOString();
  writeRaw(KEYS.META, meta);
}
