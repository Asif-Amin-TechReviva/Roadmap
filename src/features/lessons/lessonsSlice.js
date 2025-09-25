import { createSlice } from '@reduxjs/toolkit'

const lessonsSlice = createSlice({
  name: 'lessons',
  initialState: {
    items: [],
  },
  reducers: {
    addLesson(state, action) {
      state.items.push(action.payload)
    },
    clearLessons(state) {
      state.items = []
    },
  },
})

export const { addLesson, clearLessons } = lessonsSlice.actions
export default lessonsSlice.reducer

