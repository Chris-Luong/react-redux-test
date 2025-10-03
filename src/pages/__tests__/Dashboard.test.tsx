import React from "react";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { configureStore } from "@reduxjs/toolkit";
import Dashboard from "../Dashboard";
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

describe("Dashboard", () => {
  it("renders dashboard title", () => {
    renderWithProviders(<Dashboard />);
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
  });

  it("shows loading state", () => {
    renderWithProviders(<Dashboard />, {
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
    renderWithProviders(<Dashboard />, {
      data: {
        items: [],
        loading: false,
        error: "Test error",
        selectedItem: null,
        filters: { status: "all", search: "" },
      },
    });
    expect(
      screen.getByText(/Error loading dashboard data/)
    ).toBeInTheDocument();
  });

  it("displays stats cards", () => {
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

    renderWithProviders(<Dashboard />, {
      data: {
        items: mockItems,
        loading: false,
        error: null,
        selectedItem: null,
        filters: { status: "all", search: "" },
      },
    });

    expect(screen.getByText("Total Items")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("Active")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("Inactive")).toBeInTheDocument();
  });

  it("shows empty state when no items", () => {
    renderWithProviders(<Dashboard />, {
      data: {
        items: [],
        loading: false,
        error: null,
        selectedItem: null,
        filters: { status: "all", search: "" },
      },
    });

    expect(screen.getByText(/No items found/)).toBeInTheDocument();
    expect(screen.getByText(/Create your first item/)).toBeInTheDocument();
  });
});
