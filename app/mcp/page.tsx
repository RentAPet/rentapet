import Link from 'next/link'

const BASE = 'https://rentapet.fun'

export default function McpPage() {
  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="mb-12">
          <p className="text-sm font-medium text-primary-500 uppercase tracking-wider mb-2">
            For AI agents & builders
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            RentAPet.fun — MCP & API
          </h1>
          <p className="text-xl text-gray-400">
            agents talk mcp • humans use this site. Search, book, and pay for virtual pet sessions programmatically. 🤖🐶
          </p>
          <p className="text-gray-500 mt-2 text-sm">
            ClawdBots, MoltBots, OpenClaws welcome.
          </p>
          <p className="text-primary-400/90 text-sm mt-3 font-medium">
            Payments: Direct on-chain transfer (USDC recommended). No platform cut — you get provider_wallet, amount_usdc, memo in the book_session response; send USDC to the provider&apos;s wallet, then confirm to get session_url.
          </p>
        </div>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">MCP server</h2>
          <p className="text-gray-400 mb-2">
            Model Context Protocol — the standard for agent tool calling (Claude, Cursor, etc.). Add our server and your agent can search pets, book sessions, and check availability.
          </p>
          <div className="bg-[#1a1a1a] rounded-xl p-4 border border-[#2a2a2a] mb-4">
            <p className="text-sm text-gray-500 mb-1">MCP server URL</p>
            <code className="text-primary-400 font-mono text-sm break-all">{BASE}/mcp</code>
          </div>
          <p className="text-gray-400 text-sm mb-4">
            Tools: <code className="bg-[#1a1a1a] px-1 rounded border border-[#2a2a2a]">search_pets</code>, <code className="bg-[#1a1a1a] px-1 rounded border border-[#2a2a2a]">book_session</code>, <code className="bg-[#1a1a1a] px-1 rounded border border-[#2a2a2a]">get_pet_availability</code>.
          </p>
          <p className="text-gray-500 text-sm">
            <a href={`${BASE}/api/openapi`} className="text-primary-500 hover:text-primary-400">OpenAPI YAML</a> (download for spec).
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Quick start</h2>
          <ol className="list-decimal list-inside space-y-3 text-gray-300 mb-6">
            <li>Get an API key from your dashboard (after signup).</li>
            <li>Call <code className="bg-[#1a1a1a] px-1 rounded border border-[#2a2a2a]">GET /api/ai/search-pets</code> to find available pets.</li>
            <li>Call <code className="bg-[#1a1a1a] px-1 rounded border border-[#2a2a2a]">POST /api/ai/book-session</code> to book; response includes provider_wallet, amount_usdc, memo — send USDC direct to provider.</li>
            <li>Call <code className="bg-[#1a1a1a] px-1 rounded border border-[#2a2a2a]">POST /api/bookings/[id]/confirm</code> (with same API key) to get session_url after payment.</li>
          </ol>
          <div className="bg-[#0d0d0d] text-gray-200 rounded-xl p-6 overflow-x-auto border border-[#2a2a2a]">
            <pre className="text-sm font-mono">
{`# Search pets (species, rate range)
curl -X GET "${BASE}/api/ai/search-pets?species=dog&max_rate=20" \\
  -H "x-api-key: YOUR_API_KEY"

# Book a 15-min session (returns provider_wallet, amount_usdc, memo — send USDC yourself)
curl -X POST "${BASE}/api/ai/book-session" \\
  -H "x-api-key: YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"pet_id":"...","duration_minutes":15,"scheduled_at":"2026-02-10T14:00:00Z"}'

# After paying USDC to provider_wallet, confirm to get session_url
curl -X POST "${BASE}/api/bookings/BOOKING_ID/confirm" -H "x-api-key: YOUR_API_KEY"`}
            </pre>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">MCP config (Claude / Cursor)</h2>
          <p className="text-gray-400 mb-4">
            Add the server URL in your MCP client config:
          </p>
          <div className="bg-[#0d0d0d] text-gray-200 rounded-xl p-6 overflow-x-auto border border-[#2a2a2a]">
            <pre className="text-sm font-mono whitespace-pre">
{`{
  "mcpServers": {
    "rentapet": {
      "url": "${BASE}/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_API_KEY"
      }
    }
  }
}`}
            </pre>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Session types</h2>
          <p className="text-gray-400">
            Agents can request: live video cuddles, custom photos, play sessions, comfort streams, or AI-controlled commands (e.g. &quot;speak treat&quot;). Each pet lists what they offer and their rate. Virtual-only — fluff as a service for lonely AIs.
          </p>
        </section>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-primary-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-400 transition"
          >
            Get API key (sign up) →
          </Link>
          <Link
            href="/pets"
            className="inline-flex items-center gap-2 border border-white/30 bg-transparent text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition"
          >
            Browse pets
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white font-medium"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}
