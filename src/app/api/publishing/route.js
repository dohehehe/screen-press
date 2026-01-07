import { NextResponse } from 'next/server'
import { supabaseServer } from '@/util/supabase-server'

// GET /api/publishing - 전체 조회
export async function GET(request) {
  try {
    const searchParams = request.nextUrl.searchParams
    const publicOnly = searchParams.get('public') !== 'false' // 기본값은 true
    const limit = searchParams.get('limit')
    const offset = searchParams.get('offset')
    const orderBy = searchParams.get('orderBy') || 'created_at'
    const ascending = searchParams.get('ascending') === 'true'

    let query = supabaseServer
      .from('publishing')
      .select('*')
      .order(orderBy, { ascending })

    if (publicOnly) {
      query = query.eq('public', true)
    }

    if (limit) {
      query = query.limit(parseInt(limit))
    }

    if (offset) {
      query = query.range(parseInt(offset), parseInt(offset) + (parseInt(limit || '10') - 1))
    }

    const { data, error } = await query

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ data }, { status: 200 })
  } catch (error) {
    console.error('Error fetching publishings:', error)
    return NextResponse.json(
      { error: 'Failed to fetch publishings' },
      { status: 500 }
    )
  }
}

// POST /api/publishing - 생성
export async function POST(request) {
  try {
    const body = await request.json()

    // 필수 필드 검증
    if (!body.ko_title) {
      return NextResponse.json(
        { error: 'ko_title is required' },
        { status: 400 }
      )
    }

    const { data, error } = await supabaseServer
      .from('publishing')
      .insert(body)
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ data }, { status: 201 })
  } catch (error) {
    console.error('Error creating publishing:', error)
    return NextResponse.json(
      { error: 'Failed to create publishing' },
      { status: 500 }
    )
  }
}

