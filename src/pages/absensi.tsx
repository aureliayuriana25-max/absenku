import { useEffect, useState } from 'react'
import { getStudents, getAttendanceByDate, hasAttendance, saveAttendance } from '../../src/lib/storage'
import { Student, Attendance } from '../../src/lib/types'

export default function AbsensiPage() {
  const [students, setStudents] = useState<Student[]>([])
  const [todayAttendance, setTodayAttendance] = useState<Attendance[]>([])
  const [loading, setLoading] = useState(true)
  const [editingAbsentFor, setEditingAbsentFor] = useState<string | null>(null)
  const [absentNote, setAbsentNote] = useState('')
  const today = new Date().toISOString().slice(0, 10)

  useEffect(() => {
    async function load() {
      const s = await getStudents()
      const a = await getAttendanceByDate(today)
      setStudents(s)
      setTodayAttendance(a)
      setLoading(false)
    }
    load()
  }, [])

  async function handleHadir(student: Student) {
    try {
      await saveAttendance({ studentId: student.id, studentName: student.name, status: 'Hadir' })
      const a = await getAttendanceByDate(today)
      setTodayAttendance(a)
    } catch (e: any) {
      alert(e.message || 'Error')
    }
  }

  function startTidakHadir(student: Student) {
    setEditingAbsentFor(student.id)
    setAbsentNote('')
  }

  async function saveTidakHadir(student: Student) {
    if (absentNote.trim().length < 1) {
      alert('Keterangan wajib (min 1 karakter)')
      return
    }
    try {
      await saveAttendance({ studentId: student.id, studentName: student.name, status: 'Tidak Hadir', note: absentNote.trim() })
      const a = await getAttendanceByDate(today)
      setTodayAttendance(a)
      setEditingAbsentFor(null)
      setAbsentNote('')
    } catch (e: any) {
      alert(e.message || 'Error')
    }
  }

  function cancelTidakHadir() {
    setEditingAbsentFor(null)
    setAbsentNote('')
  }

  function isDone(studentId: string) {
    return todayAttendance.some((a) => a.studentId === studentId)
  }

  function getAttendanceFor(studentId: string) {
    return todayAttendance.find((a) => a.studentId === studentId) || null
  }

  if (loading) return <div className="p-8">Loading...</div>

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">ABSENSI SISWA</h2>
      <p className="mb-4">Tanggal: {today}</p>
      <div className="space-y-2">
        {students.length === 0 && <div className="text-gray-500">Belum ada data siswa.</div>}
        {students.map((s) => {
          const attended = getAttendanceFor(s.id)
          return (
            <div key={s.id} className="bg-white p-3 rounded shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{s.name}</div>
                  <div className="text-sm text-gray-500">{s.class || '-'}</div>
                </div>
                <div className="space-x-2">
                  {attended ? (
                    <div className="text-sm text-green-600">{attended.status} • {attended.time} {attended.note ? `• ${attended.note}` : ''}</div>
                  ) : (
                    <>
                      <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={() => handleHadir(s)}>HADIR</button>
                      <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => startTidakHadir(s)}>TIDAK HADIR</button>
                    </>
                  )}
                </div>
              </div>

              {editingAbsentFor === s.id && (
                <div className="mt-3 flex items-center space-x-2">
                  <input
                    value={absentNote}
                    onChange={(e) => setAbsentNote(e.target.value)}
                    placeholder="Alasan tidak hadir (contoh: Sakit)"
                    className="flex-1 p-2 border rounded"
                  />
                  <button className="bg-blue-600 text-white px-3 py-1 rounded" onClick={() => saveTidakHadir(s)}>Simpan</button>
                  <button className="px-3 py-1 rounded border" onClick={cancelTidakHadir}>Batal</button>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
