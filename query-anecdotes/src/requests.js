const baseUrl = 'http://localhost:3001/anecdotes'

export const getAnecdotes = async () => {
  const res = await fetch(baseUrl)

  if (!res.ok) {
    throw new Error('Failed to fetch anecdotes')
  }

  const result = await res.json()
  return result.toSorted((a, b) => b.votes - a.votes)
}

export const addAnecdote = async (newAnecdote) => {
  const res = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json'},
    body: JSON.stringify({content: newAnecdote})
  })
  
  if (!res.ok) {
    throw new Error('too short anecdote, must have length 5 or more')
  }

  return await res.json()
}

export const updateAnecdote = async (updatedAnecdote) => {
  const res = await fetch(`${baseUrl}/${updatedAnecdote.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedAnecdote)
  })

  if (!res.ok) {
    throw new Error('Failed to update anecdote')
  }

  return await res.json()
}