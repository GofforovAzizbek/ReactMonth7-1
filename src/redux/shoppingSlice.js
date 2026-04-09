import { createSlice } from '@reduxjs/toolkit'

const STORAGE_KEY = 'bozorlik-shopping-list'

const loadItems = () => {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const storedItems = window.localStorage.getItem(STORAGE_KEY)
    return storedItems ? JSON.parse(storedItems) : []
  } catch {
    return []
  }
}

const initialState = loadItems()

const normalizeName = (name = '') => name.trim()
const normalizeQuantity = (quantity = '') => quantity.trim()

export { STORAGE_KEY }

const shoppingSlice = createSlice({
  name: 'shoppingList',
  initialState,
  reducers: {
    addItem: {
      reducer: (state, action) => {
        state.unshift(action.payload)
      },
      prepare: ({ name, quantity }) => ({
        payload: {
          id: crypto.randomUUID(),
          name: normalizeName(name),
          quantity: normalizeQuantity(quantity),
          status: false,
        },
      }),
    },
    updateItem: (state, action) => {
      const { id, name, quantity } = action.payload
      const item = state.find((entry) => entry.id === id)

      if (item) {
        item.name = normalizeName(name)
        item.quantity = normalizeQuantity(quantity)
      }
    },
    deleteItem: (state, action) => state.filter((item) => item.id !== action.payload),
    toggleItem: (state, action) => {
      const item = state.find((entry) => entry.id === action.payload)

      if (item) {
        item.status = !item.status
      }
    },
  },
})

export const { addItem, updateItem, deleteItem, toggleItem } = shoppingSlice.actions
export default shoppingSlice.reducer
