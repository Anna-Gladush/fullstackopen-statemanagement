import { useAnecdotesActions, useNotificationActions } from "../store"

const AnecdoteForm = () => {
  const { add } = useAnecdotesActions()
  const { setNotification } = useNotificationActions()

  const addAnecdote = (e) => {
    e.preventDefault()
    add(e.target.anecdote.value)
    setNotification(`you added new anecdote: ${e.target.anecdote.value}`)
    e.target.reset()
  }

  return (
    <>
      <h2>create new</h2>
      <form onSubmit={addAnecdote}>
        <div>
          <input data-testid="new" name="anecdote" />
        </div>
        <button type="submit">create</button>
      </form>
    </>
  )
}

export default AnecdoteForm