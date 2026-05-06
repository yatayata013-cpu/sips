import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

const client = new Anthropic() // reads ANTHROPIC_API_KEY from env

export async function POST(request: NextRequest) {
  try {
    const { imageBase64, mimeType } = await request.json()

    if (!imageBase64 || !mimeType) {
      return NextResponse.json({ error: 'Missing imageBase64 or mimeType' }, { status: 400 })
    }

    // Strip the data:image/...;base64, prefix if present
    const base64Data = imageBase64.includes(',')
      ? imageBase64.split(',')[1]
      : imageBase64

    const validMimeTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
    const safeMimeType = validMimeTypes.includes(mimeType) ? mimeType : 'image/jpeg'

    const response = await client.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 50,
      messages: [{
        role: 'user',
        content: [
          {
            type: 'image',
            source: {
              type: 'base64',
              media_type: safeMimeType as 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp',
              data: base64Data
            }
          },
          {
            type: 'text',
            text: 'What is in this glass or cup? Reply with ONLY one word: "alcohol" if it contains alcohol (beer, wine, cocktail, sake, whiskey, etc.), "water" if it is water or non-alcoholic beverage, or "unknown" if you cannot determine.'
          }
        ]
      }]
    })

    const raw = response.content[0].type === 'text' ? response.content[0].text.trim().toLowerCase() : 'unknown'
    const drinkType = ['alcohol', 'water', 'unknown'].includes(raw) ? raw : 'unknown'

    return NextResponse.json({ drinkType })
  } catch (error) {
    console.error('Snap API error:', error)
    return NextResponse.json({ drinkType: 'unknown', error: 'Analysis failed' }, { status: 200 })
  }
}
