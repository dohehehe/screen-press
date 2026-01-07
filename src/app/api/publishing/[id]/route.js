import { NextResponse } from 'next/server'
import { supabaseServer } from '@/util/supabase-server'

// GET /api/publishing/[id] - 단일 조회
export async function GET(request, { params }) {
  try {
    const { id } = await params

    const { data, error } = await supabaseServer
      .from('publishing')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        return NextResponse.json({ error: 'Publishing not found' }, { status: 404 })
      }
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ data }, { status: 200 })
  } catch (error) {
    console.error('Error fetching publishing:', error)
    return NextResponse.json(
      { error: 'Failed to fetch publishing' },
      { status: 500 }
    )
  }
}

// PUT /api/publishing/[id] - 수정
export async function PUT(request, { params }) {
  try {
    const { id } = await params
    const body = await request.json()

    const { data, error } = await supabaseServer
      .from('publishing')
      .update(body)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        return NextResponse.json({ error: 'Publishing not found' }, { status: 404 })
      }
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ data }, { status: 200 })
  } catch (error) {
    console.error('Error updating publishing:', error)
    return NextResponse.json(
      { error: 'Failed to update publishing' },
      { status: 500 }
    )
  }
}

// DELETE /api/publishing/[id] - 삭제
export async function DELETE(request, { params }) {
  try {
    const { id } = await params

    const { error } = await supabaseServer
      .from('publishing')
      .delete()
      .eq('id', id)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ message: 'Publishing deleted successfully' }, { status: 200 })
  } catch (error) {
    console.error('Error deleting publishing:', error)
    return NextResponse.json(
      { error: 'Failed to delete publishing' },
      { status: 500 }
    )
  }
}

