import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'

vi.mock('./services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    deleteAnecdote: vi.fn()
  }
}))

import anecdoteService from './services/anecdotes'
import useAnecdoteStore, { useAnecdotes, useAnecdotesActions } from './store'

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes: [], filter: '' })
  vi.clearAllMocks
})

describe('useAnecdotesAction', () => {
  it('state is initialized with the anecdotes returned by the backend', async () => {
    const mockAnecdotes = [{ id: 1, content: 'Test', votes: 0 }]
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdotesActions())

    await act(async() => {
      await result.current.initialize()
    })

    const { result: anecdoteResult } = renderHook(() => useAnecdotes())
    expect(anecdoteResult.current).toEqual(mockAnecdotes)
  })

  it('component displaying anecdotes receives the anecdotes from the store sorted by votes', async () => {
    const mockAnecdotes = [{ id: 1, content: 'Test', votes: 0 }, { id: 2, content: 'Test2', votes: 5}]
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdotesActions())

    await act(async() => {
      await result.current.initialize()
    })

    const { result: anecdoteResult } = renderHook(() => useAnecdotes())
    expect(anecdoteResult.current).toEqual(mockAnecdotes.toSorted((a, b) => b.votes - a.votes))
  })

  it('correct React component receives a properly filtered list of anecdotes', async () => {
    const anecdotes = [{ id: 1, content: 'A', votes: 0 }, { id: 2, content: 'B', votes: 5}]

    useAnecdoteStore.setState({ anecdotes, filter: 'B' })
    const { result } = renderHook(() => useAnecdotes())
    expect(result.current).toEqual([anecdotes[1]])
  })
  
  it('voting increases the number of votes for an anecdote', async () => {
    const anecdote = { id: 1, content: 'A', votes: 5 }
    useAnecdoteStore.setState({ anecdotes: [anecdote]})

    anecdoteService.update.mockResolvedValue({...anecdote, votes: 6 })

    const { result } = renderHook(() => useAnecdotesActions())

    await act(async() => {
      await result.current.vote(1)
    })

    const { result: anecdoteResult } = renderHook(() => useAnecdotes())

    expect(anecdoteResult.current[0].votes).toBe(6)
  })
})