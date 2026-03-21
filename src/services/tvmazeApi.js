import axios from 'axios'

const api = axios.create({
  baseURL: 'https://api.tvmaze.com',
  timeout: 10000,
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isCancel(error)) throw error

    if (error.code === 'ECONNABORTED') {
      throw new Error('Request timed out. Please try again.')
    }
    if (!error.response) {
      throw new Error('Network error. Please check your connection.')
    }
    if (error.response.status === 429) {
      throw new Error('Too many requests. Please wait a moment and try again.')
    }
    throw new Error(`API error (${error.response.status}). Please try again.`)
  },
)

function normalizeShow({ score, show }) {
  return {
    id: show.id,
    name: show.name,
    score: Math.round(score * 100) / 10,
    image: show.image?.medium ?? null,
    imageOriginal: show.image?.original ?? null,
    genres: show.genres ?? [],
    language: show.language,
    status: show.status,
    premiered: show.premiered,
    summary: show.summary?.replace(/<[^>]+>/g, '') ?? '',
    rating: show.rating?.average ?? null,
    network: show.network?.name ?? show.webChannel?.name ?? null,
    url: show.url,
  }
}

let searchController = null

/**
 * Search TV shows by query string.
 * Automatically cancels any previous in-flight search request.
 */
export async function searchShows(query) {
  if (!query?.trim()) return []

  searchController?.abort()
  searchController = new AbortController()

  const { data } = await api.get('/search/shows', {
    params: { q: query.trim() },
    signal: searchController.signal,
  })

  return data.map(normalizeShow)
}

/** Cancel any in-flight search request. */
export function cancelSearch() {
  searchController?.abort()
  searchController = null
}

let suggestController = null

/**
 * Lightweight suggestion fetch — returns top 5 results with minimal fields.
 * Separate AbortController so suggestions don't cancel full searches.
 */
export async function suggestShows(query) {
  if (!query?.trim()) return []

  suggestController?.abort()
  suggestController = new AbortController()

  const { data } = await api.get('/search/shows', {
    params: { q: query.trim() },
    signal: suggestController.signal,
  })

  return data.slice(0, 5).map(({ show }) => ({
    id: show.id,
    name: show.name,
    image: show.image?.medium ?? null,
    year: show.premiered?.slice(0, 4) ?? null,
    network: show.network?.name ?? show.webChannel?.name ?? null,
  }))
}

/** Cancel any in-flight suggestion request. */
export function cancelSuggestions() {
  suggestController?.abort()
  suggestController = null
}
