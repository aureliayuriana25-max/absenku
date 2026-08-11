import { useRouter } from 'next/router'
import { useState } from 'react'

export default function AdminLogin() {
  const [pin, setPin] = useState('')
  const router = useRouter()

  function handleLogin(e: any) {
    e.preventDefault()
    // MVP: simple static PIN '1234' (replace with env or proper auth)
    if (pin === '1234') {
      if (typeof window !== 'undefined') sessionStorage.setItem('absenku_admin', '1')
      router.push('/admin/dashboard')
    } else {
      alert('PIN salah')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded shadow-md w-full max-w-sm">
        <h2 className="text-xl font-semibold mb-4">Login Admin</h2>
        <p className="text-sm text-gray-500 mb-4">Masukkan PIN admin. PIN default: <strong>1234</strong></p>
        <label className="block mb-2">PIN</label>
        <input
          type="password"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          className="w-full p-2 border rounded mb-4"
          placeholder="PIN admin"
        />
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
      </form>
    </div>
  )
}
