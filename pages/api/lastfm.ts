import type { NextApiRequest, NextApiResponse } from 'next'

const API_KEY = process.env.LASTFM_API_KEY || ''
const BASE_URL = 'https://ws.audioscrobbler.com/2.0/'

interface TrackData {
  artist: string
  track: string
  album?: string
  genre?: string
  listeners?: string
  playcount?: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { query } = req.query

  if (!query || typeof query !== 'string') {
    return res.status(400).json({ error: 'Query required' })
  }

  try {
    const parts = query.split('-').map(p => p.trim())
    const artist = parts.length > 1 ? parts[0] : ''
    const track = parts.length > 1 ? parts[1] : parts[0]

    // Buscar música
    const searchUrl = `${BASE_URL}?method=track.search&track=${encodeURIComponent(track)}&api_key=${API_KEY}&format=json&limit=1`
    const searchRes = await fetch(searchUrl)
    const searchData = await searchRes.json()

    const result = searchData?.results?.trackmatches?.track?.[0]

    if (!result) {
      return res.status(200).json({
        success: true,
        data: {
          artist: artist || 'Unknown',
          track: track,
          genre: 'Unknown'
        }
      })
    }

    // Buscar detalhes
    const infoUrl = `${BASE_URL}?method=track.getInfo&artist=${encodeURIComponent(result.artist)}&track=${encodeURIComponent(result.name)}&api_key=${API_KEY}&format=json`
    const infoRes = await fetch(infoUrl)
    const infoData = await infoRes.json()

    const trackInfo = infoData?.track || {}
    const tags = trackInfo?.toptags?.tag || []

    const data: TrackData = {
      artist: result.artist,
      track: result.name,
      album: trackInfo?.album?.title,
      genre: tags[0]?.name || 'Unknown',
      listeners: trackInfo?.listeners,
      playcount: trackInfo?.playcount
    }

    return res.status(200).json({ success: true, data })

  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch data' 
    })
  }
}
