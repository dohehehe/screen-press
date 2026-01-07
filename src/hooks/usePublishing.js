import { useState, useCallback } from 'react'

export function usePublishing() {
  const [publishings, setPublishings] = useState(null)
  const [publishing, setPublishing] = useState(null)
  const [publishingsByYear, setPublishingsByYear] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // 전체 조회
  const fetchAll = useCallback(async (options) => {
    setLoading(true)
    setError(null)

    try {
      const params = new URLSearchParams()
      if (options?.publicOnly !== undefined) {
        params.append('public', String(options.publicOnly))
      }
      if (options?.limit) {
        params.append('limit', String(options.limit))
      }
      if (options?.offset) {
        params.append('offset', String(options.offset))
      }
      if (options?.orderBy) {
        params.append('orderBy', options.orderBy)
      }
      if (options?.ascending !== undefined) {
        params.append('ascending', String(options.ascending))
      }

      const url = `/api/publishing${params.toString() ? `?${params.toString()}` : ''}`
      const response = await fetch(url)

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to fetch publishings')
      }

      const { data } = await response.json()
      setPublishings(data)

      // year별로 그룹화
      if (data && Array.isArray(data)) {
        const grouped = data.reduce((acc, item) => {
          const year = item.year || '기타'
          if (!acc[year]) {
            acc[year] = []
          }
          acc[year].push(item)
          return acc
        }, {})
        setPublishingsByYear(grouped)
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      setPublishings(null)
    } finally {
      setLoading(false)
    }
  }, [])

  // 단일 조회
  const fetchById = useCallback(async (id) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/publishing/${id}`)

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Publishing not found')
        }
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to fetch publishing')
      }

      const { data } = await response.json()
      setPublishing(data)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      setPublishing(null)
    } finally {
      setLoading(false)
    }
  }, [])

  // 생성
  const create = useCallback(async (data) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/publishing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to create publishing')
      }

      const { data: newPublishing } = await response.json()

      // 목록이 있으면 업데이트
      if (publishings) {
        setPublishings([newPublishing, ...publishings])
      }

      return newPublishing
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      return null
    } finally {
      setLoading(false)
    }
  }, [publishings])

  // 수정
  const update = useCallback(async (id, data) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/publishing/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Publishing not found')
        }
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to update publishing')
      }

      const { data: updatedPublishing } = await response.json()

      // 단일 항목 업데이트
      if (publishing && publishing.id === id) {
        setPublishing(updatedPublishing)
      }

      // 목록 업데이트
      if (publishings) {
        setPublishings(
          publishings.map((p) => (p.id === id ? updatedPublishing : p))
        )
      }

      return updatedPublishing
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      return null
    } finally {
      setLoading(false)
    }
  }, [publishing, publishings])

  // 삭제
  const remove = useCallback(async (id) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/publishing/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to delete publishing')
      }

      // 단일 항목 제거
      if (publishing && publishing.id === id) {
        setPublishing(null)
      }

      // 목록에서 제거
      if (publishings) {
        setPublishings(publishings.filter((p) => p.id !== id))
      }

      return true
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      return false
    } finally {
      setLoading(false)
    }
  }, [publishing, publishings])

  // year별로 그룹화된 데이터 가져오기
  const getPublishingsByYear = useCallback(() => {
    if (!publishings) return null

    return publishings.reduce((acc, item) => {
      const year = item.year || '기타'
      if (!acc[year]) {
        acc[year] = []
      }
      acc[year].push(item)
      return acc
    }, {})
  }, [publishings])

  // 리셋
  const reset = useCallback(() => {
    setPublishings(null)
    setPublishing(null)
    setPublishingsByYear(null)
    setError(null)
    setLoading(false)
  }, [])

  return {
    publishings,
    publishing,
    publishingsByYear,
    loading,
    error,
    fetchAll,
    fetchById,
    create,
    update,
    remove,
    reset,
    getPublishingsByYear,
  }
}

