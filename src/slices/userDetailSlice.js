import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

// Create action (Adding a new user)
export const createUser = createAsyncThunk("createUser", async (data, { rejectWithValue }) => {
  try {
    const response = await fetch("https://685a9acc9f6ef96111571920.mockapi.io/crud", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    })

    if (!response.ok) {
      const errorData = await response.json()
      return rejectWithValue(errorData || "Something went wrong.")
    }

    const result = await response.json()
    return result
  } catch (error) {
    return rejectWithValue(error.message || "Something went wrong.")
  }
})

// Read action (Fetching all users)
export const fetchUsers = createAsyncThunk("fetchUsers", async (args, { rejectWithValue }) => {
  try {
    const response = await fetch("https://685a9acc9f6ef96111571920.mockapi.io/crud")
    if (!response.ok) {
      const errorData = await response.json()
      return rejectWithValue(errorData || "Something went wrong.")
    }
    const data = await response.json()
    return data
  } catch (error) {
    return rejectWithValue(error.message || "Something went wrong.")
  }
})

// Delete action (Delete a  user)
export const deleteUser = createAsyncThunk("deleteUser", async (id, { rejectWithValue }) => {
  try {
    const response = await fetch(`https://685a9acc9f6ef96111571920.mockapi.io/crud/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      }
    })

    if (!response.ok) {
      const errorData = await response.json()
      return rejectWithValue(errorData || "Something went wrong.")
    }

    const result = await response.json()
    return result
  } catch (error) {
    return rejectWithValue(error.message || "Something went wrong.")
  }
})

// Update action (Update a user)
export const updateUser = createAsyncThunk("updateUser", async (data, { rejectWithValue }) => {
  try {
    const response = await fetch(`https://685a9acc9f6ef96111571920.mockapi.io/crud/${data.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    })

    if (!response.ok) {
      const errorData = await response.json()
      return rejectWithValue(errorData || "Something went wrong.")
    }

    const result = await response.json()
    return result
  } catch (error) {
    return rejectWithValue(error.message || "Something went wrong.")
  }
})

export const userDetail = createSlice({
  name: "userDetail",
  initialState: {
    users: [],
    loading: false,
    error: null,
    searchData: ""
  },

  reducers: {
    searchData: (state, action) => {
      state.searchData = action.payload
    }
  },

  // extraReducers: {
  //   [createUser.pending]: (state) => {
  //     state.loading = true
  //   },
  //   [createUser.fulfilled]: (state, action) => {
  //     state.loading = false
  //     state.users.push(action.payload)
  //     state.error = null
  //   },
  //   [createUser.rejected]: (state, action) => {
  //     state.loading = false
  //     state.error = action.payload
  //   }
  // }

  extraReducers: (builder) => {
    builder
      .addCase(createUser.pending, (state) => {
        state.loading = true
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.loading = false
        state.users.push(action.payload)
        state.error = null
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      .addCase(fetchUsers.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false
        state.users = action.payload
        state.error = null
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      .addCase(deleteUser.pending, (state) => {
        state.loading = true
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false
        const { id } = action.payload
        state.users = state.users.filter((user) => user.id !== id)
        state.error = null
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })

      .addCase(updateUser.pending, (state) => {
        state.loading = true
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false
        state.users = state.users.map((user) => {
          return user.id === action.payload.id ? action.payload : user
        })
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  }
})

export default userDetail.reducer
export const { searchData } = userDetail.actions
