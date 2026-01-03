// 타입 import
import type {
  Database,
  Tables,
  TablesInsert,
  TablesUpdate,
  Enums,
  CompositeTypes,
} from '~types/supabase'

// 타입 재export (편의를 위해)
export type {
  Database,
  Tables,
  TablesInsert,
  TablesUpdate,
  Enums,
  CompositeTypes,
}

// 자주 사용하는 테이블 타입 직접 export
export type Publishing = Tables<'publishing'>
export type PublishingInsert = TablesInsert<'publishing'>
export type PublishingUpdate = TablesUpdate<'publishing'>

export type PublishingCover = Tables<'publishing_cover'>
export type PublishingCoverInsert = TablesInsert<'publishing_cover'>
export type PublishingCoverUpdate = TablesUpdate<'publishing_cover'>

export type Content = Tables<'content'>
export type ContentInsert = TablesInsert<'content'>
export type ContentUpdate = TablesUpdate<'content'>

export type ContentTranslation = Tables<'content_translation'>
export type ContentTranslationInsert = TablesInsert<'content_translation'>
export type ContentTranslationUpdate = TablesUpdate<'content_translation'>

export type Board = Tables<'board'>
export type BoardInsert = TablesInsert<'board'>
export type BoardUpdate = TablesUpdate<'board'>

export type BoardTranslation = Tables<'board_translation'>
export type BoardTranslationInsert = TablesInsert<'board_translation'>
export type BoardTranslationUpdate = TablesUpdate<'board_translation'>

export type Notice = Tables<'notice'>
export type NoticeInsert = TablesInsert<'notice'>
export type NoticeUpdate = TablesUpdate<'notice'>

export type NoticeTranslation = Tables<'notice_translation'>
export type NoticeTranslationInsert = TablesInsert<'notice_translation'>
export type NoticeTranslationUpdate = TablesUpdate<'notice_translation'>

export type Home = Tables<'home'>
export type HomeInsert = TablesInsert<'home'>
export type HomeUpdate = TablesUpdate<'home'>

export type Info = Tables<'info'>
export type InfoInsert = TablesInsert<'info'>
export type InfoUpdate = TablesUpdate<'info'>

export type InfoSubscription = Tables<'info_subscription'>
export type InfoSubscriptionInsert = TablesInsert<'info_subscription'>
export type InfoSubscriptionUpdate = TablesUpdate<'info_subscription'>

