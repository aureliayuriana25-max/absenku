import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { getStudents, getAttendanceByDate } from '../../../src/lib/storage'

export default function AdminDashboard() {
  const router = useRouter()
  const [total, setTotal] = useState(0)
  const [hadir, setHadir] = useState(0)
  const [tidak, setTidak] = useState(0)
  const [belum, setBelum] = useState(0)
  const today = new Date().toISOString().slice(0, 10)

  useEffect(() => {
    if (typeof window !== 'undefined' && !sessionStorage.getItem('absenku_admin')) {
      router.push('/admin/login')
      return
    }
    async function load() {
      const students = await getStudents()
      const attendance = await getAttendanceByDate(today)
      setTotal(students.length)
      setHadir(attendance.filter((a) => a.status === 'Hadir').length)
      setTidak(attendance.filter((a) => a.status === 'Tidak Hadir').length)
      setBelum(students.length - attendance.length)
    }
    load()
  }, [])

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Dashboard Admin</h2>
        <div>
          <button className="mr-2" onClick={() => router.push('/admin/students')}>Siswa</button>
          <button onClick={() => router.push('/admin/rekap')}>Rekap</button>
          <button className="ml-4" onClick={() => { sessionStorage.removeItem('absenku_admin'); router.push('/') }}>Logout</button>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-white rounded shadow">Total Siswa<br/><strong>{total}</strong></div>
        <div className="p-4 bg-white rounded shadow">Hadir<br/><strong>{hadir}</strong></div>
        <div className="p-4 bg-white rounded shadow">Tidak Hadir<br/><strong>{tidak}</strong></div>
        <div className="p-4 bg-white rounded shadow">Belum Absensi<br/><strong>{belum}</strong></div>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-medium mb-2">Rekap Hari Ini</h3>
        <p className="text-sm text-gray-500">Lihat halaman Rekap untuk tabel lengkap.</p>
      </div>
    </div>
  )
}
