import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { configureStore } from "@reduxjs/toolkit";
import DataList from "../DataList";
import dataReducer from "../../store/slices/dataSlice";
import uiReducer from "../../store/slices/uiSlice";

const theme = createTheme();

const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      data: dataReducer,
      ui: uiReducer,
    },
    preloadedState: initialState,
  });
};

const renderWithProviders = (
  component: React.ReactElement,
  initialState = {}
) => {
  const store = createMockStore(initialState);
  return render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <BrowserRouter>{component}</BrowserRouter>
      </ThemeProvider>
    </Provider>
  );
};

describe("DataList", () => {
  it("renders data list title", () => {
    renderWithProviders(<DataList />);
    expect(screen.getByText("Data Management")).toBeInTheDocument();
  });

  it("shows add new item button", () => {
    renderWithProviders(<DataList />);
    expect(screen.getByText("Add New Item")).toBeInTheDocument();
  });

  it("shows loading state", () => {
    renderWithProviders(<DataList />, {
      data: {
        items: [],
        loading: true,
        error: null,
        selectedItem: null,
        filters: { status: "all", search: "" },
      },
    });
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("shows error state", () => {
    renderWithProviders(<DataList />, {
      data: {
        items: [],
        loading: false,
        error: "Test error",
        selectedItem: null,
        filters: { status: "all", search: "" },
      },
    });
    expect(screen.getByText(/Error loading data/)).toBeInTheDocument();
  });

  it("displays items in table", () => {
    const mockItems = [
      {
        id: "1",
        title: "Test Item 1",
        description: "Description 1",
        status: "active" as const,
        createdAt: "2023-01-01",
        updatedAt: "2023-01-01",
      },
      {
        id: "2",
        title: "Test Item 2",
        description: "Description 2",
        status: "inactive" as const,
        createdAt: "2023-01-02",
        updatedAt: "2023-01-02",
      },
    ];

    renderWithProviders(<DataList />, {
      data: {
        items: mockItems,
        loading: false,
        error: null,
        selectedItem: null,
        filters: { status: "all", search: "" },
      },
    });

    expect(screen.getByText("Test Item 1")).toBeInTheDocument();
    expect(screen.getByText("Test Item 2")).toBeInTheDocument();
    expect(screen.getByText("Description 1")).toBeInTheDocument();
    expect(screen.getByText("Description 2")).toBeInTheDocument();
  });

  it("shows empty state when no items", () => {
    renderWithProviders(<DataList />, {
      data: {
        items: [],
        loading: false,
        error: null,
        selectedItem: null,
        filters: { status: "all", search: "" },
      },
    });

    expect(
      screen.getByText(/No items found matching your criteria/)
    ).toBeInTheDocument();
    expect(screen.getByText("Create First Item")).toBeInTheDocument();
  });

  it("filters items by search", () => {
    const mockItems = [
      {
        id: "1",
        title: "Test Item 1",
        description: "Description 1",
        status: "active" as const,
        createdAt: "2023-01-01",
        updatedAt: "2023-01-01",
      },
      {
        id: "2",
        title: "Another Item",
        description: "Description 2",
        status: "inactive" as const,
        createdAt: "2023-01-02",
        updatedAt: "2023-01-02",
      },
    ];

    renderWithProviders(<DataList />, {
      data: {
        items: mockItems,
        loading: false,
        error: null,
        selectedItem: null,
        filters: { status: "all", search: "Test" },
      },
    });

    expect(screen.getByText("Test Item 1")).toBeInTheDocument();
    expect(screen.queryByText("Another Item")).not.toBeInTheDocument();
  });
});
