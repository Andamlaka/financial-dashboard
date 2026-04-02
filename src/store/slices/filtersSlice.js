import { createSlice } from '@reduxjs/toolkit'

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    search: '',
    typeFilter: 'all',
    categoryFilter: 'all',
    sortBy: 'date-desc',
  },
  reducers: {
    setSearch(state, action) {
      state.search = action.payload
    },
    setTypeFilter(state, action) {
      state.typeFilter = action.payload
    },
    setCategoryFilter(state, action) {
      state.categoryFilter = action.payload
    },
    setSortBy(state, action) {
      state.sortBy = action.payload
    },
    resetFilters(state) {
      state.search = ''
      state.typeFilter = 'all'
      state.categoryFilter = 'all'
      state.sortBy = 'date-desc'
    },
  },
})

export const { setSearch, setTypeFilter, setCategoryFilter, setSortBy, resetFilters } =
  filtersSlice.actions
export default filtersSlice.reducer
