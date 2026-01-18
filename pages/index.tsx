import { useState } from 'react'
import Head from 'next/head'

interface TrackData {
  artist: string
  track: string
  album?: string
  genre?: string
  listeners?: string
  playcount?: string
}

export default function Home() {
  const [query, setQuery] = useState('')
  const [data, setData] = useState<TrackData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    setLoading(true)
    setError('')
    setData(null)

    try {
      const res = await fetch(`/api/lastfm?query=${encodeURIComponent(query)}`)
      const result = await res.json()

      if (result.success) {
        setData(result.data)
      } else {
        setError('Erro ao buscar dados')
      }
    } catch (err) {
      setError('Erro na requisição')
    } finally {
      setLoading(false)
    }
  }

  const examples = [
    'Queen - Bohemian Rhapsody',
    'Radiohead - Creep',
    'Nirvana - Smells Like Teen Spirit'
  ]

  return (
    <>
      <Head>
        <title>Last.fm API - Next.js + Vercel</title>
        <meta name="description" content="Last.fm API integration" />
      </Head>

      <main style={styles.main}>
        <h1 style={styles.title}>Last.fm API</h1>
        <p style={styles.subtitle}>Busque informações sobre músicas</p>

        <form onSubmit={handleSearch} style={styles.form}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Digite: Artista - Música"
            style={styles.input}
            disabled={loading}
          />
          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? 'Buscando...' : 'Buscar'}
          </button>
        </form>

        <div style={styles.examples}>
          <p style={styles.examplesTitle}>Exemplos:</p>
          {examples.map((ex) => (
            <button
              key={ex}
              onClick={() => {
                setQuery(ex)
                const event = { preventDefault: () => {} } as React.FormEvent
                handleSearch(event)
              }}
              style={styles.exampleBtn}
              disabled={loading}
            >
              {ex}
            </button>
          ))}
        </div>

        {error && <p style={styles.error}>{error}</p>}

        {data && (
          <div style={styles.result}>
            <h2 style={styles.resultTitle}>{data.track}</h2>
            <div style={styles.resultInfo}>
              <p><strong>Artista:</strong> {data.artist}</p>
              {data.album && <p><strong>Álbum:</strong> {data.album}</p>}
              {data.genre && <p><strong>Gênero:</strong> {data.genre}</p>}
              {data.listeners && <p><strong>Ouvintes:</strong> {Number(data.listeners).toLocaleString()}</p>}
              {data.playcount && <p><strong>Reproduções:</strong> {Number(data.playcount).toLocaleString()}</p>}
            </div>
          </div>
        )}

        {!data && !loading && !error && (
          <div style={styles.empty}>
            <p>Pesquise uma música para ver os detalhes</p>
          </div>
        )}
      </main>
    </>
  )
}

const styles = {
  main: {
    minHeight: '100vh',
    padding: '2rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    fontFamily: '-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif'
  },
  title: {
    textAlign: 'center' as const,
    fontSize: '3.5rem',
    marginBottom: '0.5rem',
    fontWeight: 'bold' as const
  },
  subtitle: {
    textAlign: 'center' as const,
    fontSize: '1.2rem',
    opacity: 0.9,
    marginBottom: '3rem'
  },
  form: {
    maxWidth: '700px',
    margin: '0 auto 2rem',
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap' as const
  },
  input: {
    flex: '1 1 300px',
    padding: '1rem 1.5rem',
    fontSize: '1rem',
    borderRadius: '12px',
    border: '2px solid rgba(255,255,255,0.3)',
    background: 'rgba(255,255,255,0.2)',
    color: 'white',
    outline: 'none'
  },
  button: {
    padding: '1rem 2.5rem',
    fontSize: '1rem',
    borderRadius: '12px',
    border: 'none',
    background: 'rgba(255,255,255,0.9)',
    color: '#667eea',
    cursor: 'pointer',
    fontWeight: 'bold' as const,
    transition: 'all 0.3s'
  },
  examples: {
    maxWidth: '700px',
    margin: '0 auto 2rem',
    textAlign: 'center' as const
  },
  examplesTitle: {
    fontSize: '0.9rem',
    opacity: 0.8,
    marginBottom: '0.5rem'
  },
  exampleBtn: {
    margin: '0.3rem',
    padding: '0.5rem 1rem',
    fontSize: '0.85rem',
    borderRadius: '20px',
    border: '1px solid rgba(255,255,255,0.5)',
    background: 'rgba(255,255,255,0.1)',
    color: 'white',
    cursor: 'pointer'
  },
  error: {
    textAlign: 'center' as const,
    color: '#ffeb3b',
    fontSize: '1.1rem',
    padding: '1rem',
    background: 'rgba(0,0,0,0.2)',
    borderRadius: '8px',
    maxWidth: '700px',
    margin: '0 auto'
  },
  result: {
    maxWidth: '700px',
    margin: '2rem auto',
    padding: '2rem',
    background: 'rgba(255,255,255,0.95)',
    borderRadius: '16px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
    color: '#333'
  },
  resultTitle: {
    fontSize: '2rem',
    marginBottom: '1rem',
    color: '#667eea'
  },
  resultInfo: {
    fontSize: '1.1rem',
    lineHeight: '1.8'
  },
  empty: {
    textAlign: 'center' as const,
    fontSize: '1.2rem',
    opacity: 0.7,
    marginTop: '3rem'
  }
}
