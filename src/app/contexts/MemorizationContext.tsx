'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { supabase } from '@/lib/supabase'

interface MemorizedAyahs {
  [key: number]: boolean
}

interface MemorizationContextType {
  memorizedAyahs: MemorizedAyahs
  loading: boolean
  toggleMemorized: (ayahNumbers: number[], memorized: boolean) => Promise<void>
  refreshData: () => Promise<void>
}

const MemorizationContext = createContext<MemorizationContextType | undefined>(undefined)

export function MemorizationProvider({ children }: { children: ReactNode }) {
  const [memorizedAyahs, setMemorizedAyahs] = useState<MemorizedAyahs>({})
  const [loading, setLoading] = useState(true)

  const loadMemorizedData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        // Fallback to localStorage for non-authenticated users
        const stored = localStorage.getItem('memorizedAyahs')
        if (stored) {
          setMemorizedAyahs(JSON.parse(stored))
        }
        setLoading(false)
        return
      }

      // Load from Supabase for authenticated users
      const { data, error } = await supabase
        .from('memorized_ayahs')
        .select('ayah_number')
        .eq('user_id', user.id)

      if (error) {
        console.error('Error loading memorized ayahs:', error)
        // Fallback to localStorage
        const stored = localStorage.getItem('memorizedAyahs')
        if (stored) {
          setMemorizedAyahs(JSON.parse(stored))
        }
      } else {
        const memorized: MemorizedAyahs = {}
        data.forEach(item => {
          memorized[item.ayah_number] = true
        })
        setMemorizedAyahs(memorized)
      }
    } catch (error) {
      console.error('Error loading memorized data:', error)
      // Fallback to localStorage
      const stored = localStorage.getItem('memorizedAyahs')
      if (stored) {
        setMemorizedAyahs(JSON.parse(stored))
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMemorizedData()
  }, [])

  const toggleMemorized = async (ayahNumbers: number[], memorized: boolean) => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        // Use localStorage for non-authenticated users
        const updated = { ...memorizedAyahs }
        ayahNumbers.forEach(ayah => {
          updated[ayah] = memorized
        })
        setMemorizedAyahs(updated)
        localStorage.setItem('memorizedAyahs', JSON.stringify(updated))
        return
      }

      if (memorized) {
        // Add to Supabase
        const records = ayahNumbers.map(ayah => ({
          user_id: user.id,
          ayah_number: ayah
        }))
        
        const { error } = await supabase
          .from('memorized_ayahs')
          .insert(records)

        if (error) throw error

        // Update local state
        const updated = { ...memorizedAyahs }
        ayahNumbers.forEach(ayah => {
          updated[ayah] = true
        })
        setMemorizedAyahs(updated)
      } else {
        // Remove from Supabase
        const { error } = await supabase
          .from('memorized_ayahs')
          .delete()
          .eq('user_id', user.id)
          .in('ayah_number', ayahNumbers)

        if (error) throw error

        // Update local state
        const updated = { ...memorizedAyahs }
        ayahNumbers.forEach(ayah => {
          updated[ayah] = false
        })
        setMemorizedAyahs(updated)
      }
    } catch (error) {
      console.error('Error updating memorized ayahs:', error)
      // Fallback to localStorage
      const updated = { ...memorizedAyahs }
      ayahNumbers.forEach(ayah => {
        updated[ayah] = memorized
      })
      setMemorizedAyahs(updated)
      localStorage.setItem('memorizedAyahs', JSON.stringify(updated))
    }
  }

  const value = {
    memorizedAyahs,
    loading,
    toggleMemorized,
    refreshData: loadMemorizedData,
  }

  return (
    <MemorizationContext.Provider value={value}>
      {children}
    </MemorizationContext.Provider>
  )
}

export function useMemorization() {
  const context = useContext(MemorizationContext)
  if (context === undefined) {
    throw new Error('useMemorization must be used within a MemorizationProvider')
  }
  return context
}