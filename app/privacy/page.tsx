import Link from 'next/link'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
        <p className="text-gray-400 mb-8">
          Placeholder. Add your privacy policy here.
        </p>
        <Link href="/" className="text-primary-500 font-medium hover:text-primary-400">
          ← Back to home
        </Link>
      </div>
    </div>
  )
}
