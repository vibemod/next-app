import { NextRequest, NextResponse } from 'next/server'

const API_BASE = 'https://githubtrending.lessx.xyz'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const since = searchParams.get('since') || 'daily'
  const language = searchParams.get('language') || ''

  const params = new URLSearchParams()
  if (language) params.append('language', language)
  params.append('since', since)

  const url = `${API_BASE}/trending?${params.toString()}`

  try {
    const response = await fetch(url)

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch trending repositories' },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(Array.isArray(data) ? data : [])
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch trending repositories' },
      { status: 500 }
    )
  }
}
