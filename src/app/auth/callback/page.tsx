'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function AuthCallback() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        const { data, error } = await supabase.auth.getSession()
        
        if (error) {
          setError(error.message)
          setTimeout(() => {
            router.push('/')
          }, 3000)
          return
        }

        if (data.session) {
          setTimeout(() => {
            router.push('/')
          }, 1000)
        } else {
          setError('No session found')
          setTimeout(() => {
            router.push('/')
          }, 3000)
        }
      } catch (err) {
        setError('An unexpected error occurred')
        setTimeout(() => {
          router.push('/')
        }, 3000)
      } finally {
        setLoading(false)
      }
    }

    handleAuthCallback()
  }, [router])

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-50 via-white to-primary-50 flex items-center justify-center">
      <div className="text-center">
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-secondary-600">Signing you in...</p>
          </>
        ) : error ? (
          <>
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <p className="text-red-600 mb-2">Authentication failed</p>
            <p className="text-secondary-600 text-sm">{error}</p>
            <p className="text-secondary-500 text-xs mt-2">Redirecting you home...</p>
          </>
        ) : (
          <>
            <div className="text-green-500 text-6xl mb-4">✓</div>
            <p className="text-secondary-600">Successfully signed in!</p>
            <p className="text-secondary-500 text-xs mt-2">Redirecting you home...</p>
          </>
        )}
      </div>
    </div>
  )
}