const baseUrl = 'http://localhost:3001/anecdotes'

const getAll = async () => {
  const res = await fetch(baseUrl)

  if (!res.ok) {
    throw new Error('Failed to fetch anecdotes')
  }

  return await res.json()
}

const createNew = async (content) => {
  const res = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json'},
    body: JSON.stringify({ content, votes: 0})
  })

  if (!res.ok) {
    throw new Error('Failed to create new anecdote')
  }

  return await res.json()
}

const update = async (id, anecdote) => {
  const res = await fetch(`${baseUrl}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json'},
    body: JSON.stringify(anecdote)
  })

  if (!res.ok) {
    throw new Error('Failed to update anecdote')
  }

  return await res.json()
}

const deleteAnecdote = async (id) => {
  await fetch(`${baseUrl}/${id}`, {
    method: 'DELETE'
  })
}

export default { getAll, createNew, update, deleteAnecdote }