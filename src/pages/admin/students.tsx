import { useEffect, useState } from 'react'
import { getStudents, addStudent, updateStudent, deleteStudent } from '../../../src/lib/storage'
import { Student } from '../../../src/lib/types'
import { useRouter } from 'next/router'

export default function StudentsPage() {
  const router = useRouter()
  const [students, setStudents] = useState<Student[]>([])
  const [name, setName] = useState('')
  const [kelas, setKelas] = useState('')

  useEffect(() => {
    if (typeof window !== 'undefined' && !sessionStorage.getItem('absenku_admin')) {
      router.push('/admin/login')
      return
    }
    load()
  }, [])

  async function load() {
    const s = await getStudents()
    setStudents(s)
  }

  async function handleAdd(e: any) {
    e.preventDefault()
    if (!name.trim()) return alert('Nama wajib')
    await addStudent({ name: name.trim(), class: kelas.trim() || null })
    setName('')
    setKelas('')
    load()
  }

  async function handleEdit(s: Student) {
    const newName = prompt('Nama', s.name)
    if (!newName) return
    const newClass = prompt('Kelas', s.class || '')
    await updateStudent(s.id, { name: newName.trim(), class: newClass?.trim() || null })
    load()
  }

  async function handleDelete(s: Student) {
    if (!confirm(`Hapus siswa ${s.name}?`)) return
    await deleteStudent(s.id)
    load()
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Manajemen Siswa</h2>
        <div>
          <button onClick={() => router.push('/admin/dashboard')}>Dashboard</button>
        </div>
      </div>

      <form onSubmit={handleAdd} className="mb-4 bg-white p-4 rounded shadow">
        <div className="grid grid-cols-2 gap-2">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama Siswa" className="p-2 border rounded" />
          <input value={kelas} onChange={(e) => setKelas(e.target.value)} placeholder="Kelas" className="p-2 border rounded" />
        </div>
        <div className="mt-2">
          <button className="bg-blue-600 text-white px-3 py-1 rounded">Tambah Siswa</button>
        </div>
      </form>

      <div className="space-y-2">
        {students.length === 0 && <div className="text-gray-500">Belum ada siswa.</div>}
        {students.map((s) => (
          <div key={s.id} className="flex items-center justify-between bg-white p-3 rounded shadow-sm">
            <div>
              <div className="font-medium">{s.name}</div>
              <div className="text-sm text-gray-500">{s.class || '-'}</div>
            </div>
            <div className="space-x-2">
              <button onClick={() => handleEdit(s)} className="bg-yellow-400 text-white px-2 py-1 rounded">Edit</button>
              <button onClick={() => handleDelete(s)} className="bg-red-500 text-white px-2 py-1 rounded">Hapus</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
