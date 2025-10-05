import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const addTodoAsync = createAsyncThunk('todos/addTodoAsync', async (title, { rejectWithValue }) => {
  await new Promise(r => setTimeout(r, 300))
  if (!title || !title.trim()) return rejectWithValue('Title required')
  return { id: Date.now(), title: title.trim(), done: false }
})

const slice = createSlice({
  name: 'todos',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {
    toggle: (state, action) => {
      const t = state.items.find(x => x.id === action.payload)
      if (t) t.done = !t.done
    },
    remove: (state, action) => {
      state.items = state.items.filter(x => x.id !== action.payload)
    },
    clearDone: (state) => {
      state.items = state.items.filter(x => !x.done)
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(addTodoAsync.pending, (state) => { state.status = 'loading'; state.error = null })
      .addCase(addTodoAsync.fulfilled, (state, action) => { state.items.unshift(action.payload); state.status = 'succeeded' })
      .addCase(addTodoAsync.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload || 'Failed to add' })
  }
})

export const { toggle, remove, clearDone } = slice.actions
export default slice.reducer
