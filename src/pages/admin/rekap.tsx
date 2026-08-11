import { useEffect, useState } from 'react'
import { getAttendanceByDate, exportAttendanceCSV } from '../../../src/lib/storage'
import { Attendance } from '../../../src/lib/types'
import { useRouter } from 'next/router'

export default function RekapPage() {
  const router = useRouter()
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [rows, setRows] = useState<Attendance[]>([])

  useEffect(() => {
    if (typeof window !== 'undefined' && !sessionStorage.getItem('absenku_admin')) {
      router.push('/admin/login')
      return
    }
    load(date)
  }, [])

  async function load(d: string) {
    const a = await getAttendanceByDate(d)
    setRows(a)
  }

  async function handleDateChange(e: any) {
    const d = e.target.value
    setDate(d)
    await load(d)
  }

  async function handleExport() {
    const csv = await exportAttendanceCSV(date)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `rekap-${date}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Rekap Absensi</h2>
        <div>
          <button onClick={() => router.push('/admin/dashboard')}>Dashboard</button>
        </div>
      </div>
      <div className="bg-white p-4 rounded shadow mb-4">
        <label className="mr-2">Tanggal:</label>
        <input type="date" value={date} onChange={handleDateChange} className="p-2 border rounded mr-2" />
        <button onClick={handleExport} className="bg-blue-600 text-white px-3 py-1 rounded">Export CSV</button>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left">
              <th>No</th>
              <th>Nama</th>
              <th>Tanggal</th>
              <th>Waktu</th>
              <th>Status</th>
              <th>Keterangan</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id} className="border-t">
                <td className="py-2">{i + 1}</td>
                <td>{r.studentName}</td>
                <td>{r.date}</td>
                <td>{r.time}</td>
                <td>{r.status}</td>
                <td>{r.note}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="py-4 text-center text-gray-500">Tidak ada data</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
