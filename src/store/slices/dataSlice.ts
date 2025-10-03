import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { apiService } from "../../services/api";

export interface DataItem {
  id: string;
  title: string;
  description: string;
  status: "active" | "inactive" | "pending";
  createdAt: string;
  updatedAt: string;
}

interface DataState {
  items: DataItem[];
  selectedItem: DataItem | null;
  filters: {
    status: string;
    search: string;
  };
  loading: boolean;
  error: string | null;
}

const initialState: DataState = {
  items: [],
  selectedItem: null,
  filters: {
    status: "all",
    search: "",
  },
  loading: false,
  error: null,
};

// Async thunks
export const fetchItems = createAsyncThunk(
  "data/fetchItems",
  async (_, { rejectWithValue }) => {
    try {
      return await apiService.getItems();
    } catch (error) {
      return rejectWithValue("Failed to fetch items");
    }
  }
);

export const createItem = createAsyncThunk(
  "data/createItem",
  async (
    item: Omit<DataItem, "id" | "createdAt" | "updatedAt">,
    { rejectWithValue }
  ) => {
    try {
      return await apiService.createItem(item);
    } catch (error) {
      return rejectWithValue("Failed to create item");
    }
  }
);

export const updateItem = createAsyncThunk(
  "data/updateItem",
  async (item: DataItem, { rejectWithValue }) => {
    try {
      return await apiService.updateItem(item);
    } catch (error) {
      return rejectWithValue("Failed to update item");
    }
  }
);

export const deleteItem = createAsyncThunk(
  "data/deleteItem",
  async (id: string, { rejectWithValue }) => {
    try {
      await apiService.deleteItem(id);
      return id;
    } catch (error) {
      return rejectWithValue("Failed to delete item");
    }
  }
);

const dataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {
    setSelectedItem: (state, action: PayloadAction<DataItem | null>) => {
      state.selectedItem = action.payload;
    },
    setFilters: (
      state,
      action: PayloadAction<Partial<DataState["filters"]>>
    ) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = {
        status: "all",
        search: "",
      };
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch items
      .addCase(fetchItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchItems.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create item
      .addCase(createItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createItem.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(createItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update item
      .addCase(updateItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateItem.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(
          (item) => item.id === action.payload.id
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete item
      .addCase(deleteItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteItem.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((item) => item.id !== action.payload);
      })
      .addCase(deleteItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSelectedItem, setFilters, clearFilters, clearError } =
  dataSlice.actions;

export default dataSlice.reducer;
