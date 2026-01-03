import { supabase } from './supabase'
import type { Publishing, PublishingCover, Content } from '../types'

/**
 * Publishing 관련 헬퍼 함수들
 */

/**
 * 모든 publishing 조회 (공개된 것만)
 */
export async function getPublishings(locale: 'ko' | 'en' = 'ko') {
  const { data, error } = await supabase
    .from('publishing')
    .select('*')
    .eq('public', true)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

/**
 * 특정 publishing 조회
 */
export async function getPublishingById(id: string) {
  const { data, error } = await supabase
    .from('publishing')
    .select(`
      *,
      publishing_cover (*),
      content (
        *,
        content_translation (*)
      )
    `)
    .eq('id', id)
    .eq('public', true)
    .single()

  if (error) throw error
  return data
}

/**
 * Publishing의 커버 이미지 조회
 */
export async function getPublishingCovers(publishingId: string) {
  const { data, error } = await supabase
    .from('publishing_cover')
    .select('*')
    .eq('publishing_id', publishingId)
    .order('order', { ascending: true })

  if (error) throw error
  return data
}

/**
 * Content와 번역 데이터 조회
 */
export async function getContentWithTranslations(contentId: string, locale: string = 'ko') {
  const { data, error } = await supabase
    .from('content')
    .select(`
      *,
      content_translation!inner (*)
    `)
    .eq('id', contentId)
    .eq('content_translation.locale', locale)
    .single()

  if (error) throw error
  return data
}

/**
 * Board와 번역 데이터 조회
 */
export async function getBoardWithTranslation(boardId: string, locale: string = 'ko') {
  const { data, error } = await supabase
    .from('board')
    .select(`
      *,
      board_translation!inner (*)
    `)
    .eq('id', boardId)
    .eq('board_translation.locale', locale)
    .single()

  if (error) throw error
  return data
}

/**
 * Notice와 번역 데이터 조회
 */
export async function getNoticeWithTranslation(noticeId: string, locale: string = 'ko') {
  const { data, error } = await supabase
    .from('notice')
    .select(`
      *,
      notice_translation!inner (*)
    `)
    .eq('id', noticeId)
    .eq('notice_translation.locale', locale)
    .single()

  if (error) throw error
  return data
}

