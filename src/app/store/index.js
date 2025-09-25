import { configureStore } from '@reduxjs/toolkit'
import uiReducer from '../../features/ui/uiSlice'
import lessonsReducer from '../../features/lessons/lessonsSlice'

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    lessons: lessonsReducer,
  },
})

export default store

