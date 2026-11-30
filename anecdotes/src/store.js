
import { create } from 'zustand'
import anecdoteService from './services/anecdotes'

const delay = ms => new Promise(res => setTimeout(res, ms));

const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: '',
  actions: {
    vote: async id => { 
      const anecdote = get().anecdotes.find(a => a.id === id)
      const voted = await anecdoteService.update(id, {...anecdote, votes: anecdote.votes + 1 })
      set(
      state => ({
        anecdotes: state.anecdotes.map(a => a.id === id ? voted : a)
      })
    )},
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()
      set(() => ({ anecdotes }))
    },
    add: async content => {
      const newAnecdote = await anecdoteService.createNew(content)
      set(
      state => ({ anecdotes: [...state.anecdotes, newAnecdote ]})
    )},
    deleteAnecdote: async id => {
      await anecdoteService.deleteAnecdote(id)
      set(state => ({ anecdotes: state.anecdotes.filter(a => a.id !== id)}))
    },
    setFilter: value => set(() => ({ filter: value }))
  },
}))

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const filter = useAnecdoteStore((state) => state.filter)
  if (filter !== '') return anecdotes.filter(a => a.content.toLowerCase().includes(filter.toLowerCase()))
  return anecdotes
}
export const useAnecdotesActions = () => useAnecdoteStore(state => state.actions)

// NOTIFICATIONS
const useNotificationStore = create((set) => ({
  notification: '',
  actions:{
    setNotification: async message => {
      set(() => ({ notification: message }))
      await delay(5000)
      set(() => ({ notification: ''}))

  },
}}))

export const useNotificationMessage = () => useNotificationStore(state => state.notification)

export const useNotificationActions = () => useNotificationStore(state => state.actions)