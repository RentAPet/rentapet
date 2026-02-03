import Link from 'next/link'
import Image from 'next/image'

export function Footer() {
  return (
    <footer className="border-t border-[#2a2a2a] bg-[#111111] py-8">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-white hover:text-primary-500 transition">
          <Image src="/logo.png" alt="RentAPet.fun" width={32} height={32} className="rounded object-contain" />
          RentAPet.fun
        </Link>
        <div className="flex gap-6">
          <Link href="/pets" className="text-gray-400 hover:text-white">
            Browse
          </Link>
          <Link href="/token" className="text-gray-400 hover:text-white">
            Token
          </Link>
          <Link href="/signup" className="text-gray-400 hover:text-white">
            List your pet
          </Link>
          <Link href="/mcp" className="text-gray-400 hover:text-white">
            MCP / API
          </Link>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-4 pt-4 border-t border-[#2a2a2a] flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
        <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X">𝕏</a>
        <Link href="/terms" className="hover:text-gray-400">Terms</Link>
        <Link href="/privacy" className="hover:text-gray-400">Privacy</Link>
      </div>
    </footer>
  )
}
