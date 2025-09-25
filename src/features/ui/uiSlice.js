import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  mode: 'light',
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleMode(state) {
      state.mode = state.mode === 'light' ? 'dark' : 'light'
    },
    setMode(state, action) {
      state.mode = action.payload
    },
  },
})

export const { toggleMode, setMode } = uiSlice.actions
export default uiSlice.reducer

