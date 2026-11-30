import { useAnecdotes, useAnecdotesActions, useNotificationActions } from "../store"

const AnecdoteList = () => {
  const anecdotes = useAnecdotes()
  const { vote, deleteAnecdote } = useAnecdotesActions()
  const { setNotification } = useNotificationActions()

  const handleVoting = (id) => {
    vote(id)
    const obj = anecdotes.find(a => a.id === id)
    setNotification(`you voted '${obj.content}'`)
  }

  const handleDelete = (id) => {
    const obj = anecdotes.find(a => a.id === id)
    deleteAnecdote(id)
    setNotification(`you deleted '${obj.content}'`)
  }
  return (
    <>
      {anecdotes.toSorted((a, b) => b.votes - a.votes).map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVoting(anecdote.id)}>vote</button>
            {anecdote.votes === 0 && <button onClick={() => handleDelete(anecdote.id)}>delete</button>}
          </div>
        </div>
      ))}
    </>
  )
}

export default AnecdoteList