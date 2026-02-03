'use client'

import { useState, useEffect } from 'react'
import { createSupabaseClient } from '@/lib/supabase/client'
import { ApiKey } from '@/types/database'

export default function ApiKeysPage() {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([])
  const [loading, setLoading] = useState(true)
  const [newKeyName, setNewKeyName] = useState('')
  const [creating, setCreating] = useState(false)
  const [newKey, setNewKey] = useState<string | null>(null)
  const [revoking, setRevoking] = useState<string | null>(null)
  const supabase = createSupabaseClient()

  const handleRevokeKey = async (keyId: string) => {
    if (!confirm('Revoke this API key? It will stop working immediately.')) return
    setRevoking(keyId)
    try {
      const res = await fetch(`/api/api-keys/revoke?id=${keyId}`, { method: 'DELETE' })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to revoke')
      await loadApiKeys()
    } catch (e: any) {
      alert(e.message)
    } finally {
      setRevoking(null)
    }
  }

  useEffect(() => {
    loadApiKeys()
  }, [])

  const loadApiKeys = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data } = await supabase
      .from('api_keys')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (data) {
      setApiKeys(data)
    }
    setLoading(false)
  }

  const handleCreateKey = async (e: React.FormEvent) => {
    e.preventDefault()
    setCreating(true)

    try {
      const response = await fetch('/api/api-keys/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newKeyName || 'API Key' }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create API key')
      }

      setNewKey(data.api_key)
      setNewKeyName('')
      loadApiKeys()
    } catch (error: any) {
      alert(error.message)
    } finally {
      setCreating(false)
    }
  }

  if (loading) {
    return <div className="container mx-auto px-4 py-8">Loading...</div>
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">API Keys</h1>

      {newKey && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <p className="font-semibold mb-2">Your new API key (save this now - it won't be shown again):</p>
          <code className="bg-white px-3 py-2 rounded block break-all">{newKey}</code>
          <button
            onClick={() => setNewKey(null)}
            className="mt-2 text-primary-600 hover:underline"
          >
            I've saved it
          </button>
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Create New API Key</h2>
        <form onSubmit={handleCreateKey} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Key Name (optional)
            </label>
            <input
              type="text"
              value={newKeyName}
              onChange={(e) => setNewKeyName(e.target.value)}
              placeholder="My API Key"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          <button
            type="submit"
            disabled={creating}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition disabled:opacity-50"
          >
            {creating ? 'Creating...' : 'Create API Key'}
          </button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Your API Keys</h2>
        {apiKeys.length > 0 ? (
          <div className="space-y-4">
            {apiKeys.map((key) => (
              <div key={key.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{key.name || 'Unnamed Key'}</p>
                    <p className="text-sm text-gray-600">
                      Created: {new Date(key.created_at).toLocaleDateString()}
                    </p>
                    {key.last_used_at && (
                      <p className="text-sm text-gray-600">
                        Last used: {new Date(key.last_used_at).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <code className="bg-gray-100 px-2 py-1 rounded text-sm">
                      {key.key_hash.substring(0, 20)}...
                    </code>
                    <button
                      onClick={() => handleRevokeKey(key.id)}
                      disabled={revoking === key.id}
                      className="text-red-600 hover:text-red-800 text-sm font-medium disabled:opacity-50"
                    >
                      {revoking === key.id ? 'Revoking...' : 'Revoke'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No API keys yet. Create one above to get started.</p>
        )}
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold mb-2">API Documentation</h3>
        <p className="text-sm text-gray-700 mb-4">
          Use your API key to integrate with AI agents. Include it in the <code className="bg-white px-1 rounded">x-api-key</code> header.
        </p>
        <div className="space-y-2 text-sm">
          <div>
            <strong>Search pets:</strong>
            <code className="block bg-white p-2 rounded mt-1">
              GET /api/ai/search-pets?species=dog&limit=10
            </code>
          </div>
          <div>
            <strong>Book session:</strong>
            <code className="block bg-white p-2 rounded mt-1">
              POST /api/ai/book-session<br />
              Body: {'{'} pet_id, duration_minutes, scheduled_at {'}'}
            </code>
          </div>
        </div>
      </div>
    </div>
  )
}
