import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md text-center">
        <h1 className="text-2xl font-bold mb-6">ABSENSI SISWA</h1>
        <p className="mb-6">Sistem Absensi Siswa (MVP)</p>
        <div className="space-y-3">
          <Link href="/absensi" className="block bg-blue-600 text-white py-2 rounded">Siswa Absensi</Link>
          <Link href="/admin/login" className="block bg-gray-200 text-gray-800 py-2 rounded">Login Admin</Link>
        </div>
      </div>
    </div>
  )
}
