import Link from 'next/link'
export default function Home() {
  return (
    <main className="p-10 font-sans">
      <h1 className="text-3xl font-bold mb-4">EduHire Pro Online</h1>
      <p className="mb-6">Next.js + Tailwind + Vercel Postgres + JWT Auth</p>
      <nav className="space-x-4">
        <Link href="/courses"><a className="text-teal-600 hover:underline">Courses</a></Link>
        <Link href="/jobs"><a className="text-teal-600 hover:underline">Jobs</a></Link>
        <Link href="/dashboard"><a className="text-teal-600 hover:underline">Dashboard</a></Link>
        <Link href="/auth/login"><a className="text-teal-600 hover:underline">Login</a></Link>
      </nav>
    </main>
  )
}
