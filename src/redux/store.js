import { configureStore } from '@reduxjs/toolkit'
import shoppingReducer, { STORAGE_KEY } from './shoppingSlice'

export const store = configureStore({
  reducer: {
    shoppingList: shoppingReducer,
  },
})

store.subscribe(() => {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(store.getState().shoppingList),
  )
})
