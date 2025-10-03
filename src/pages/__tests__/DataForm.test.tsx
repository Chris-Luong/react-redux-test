import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { configureStore } from "@reduxjs/toolkit";
import DataForm from "../DataForm";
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

// Mock react-router-dom
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useParams: () => ({ id: undefined }),
  useNavigate: () => jest.fn(),
}));

describe("DataForm", () => {
  it("renders create form title", () => {
    renderWithProviders(<DataForm />);
    expect(screen.getByText("Create New Item")).toBeInTheDocument();
  });

  it("renders form fields", () => {
    renderWithProviders(<DataForm />);
    expect(screen.getByLabelText("Title")).toBeInTheDocument();
    expect(screen.getByLabelText("Description")).toBeInTheDocument();
    expect(screen.getByLabelText("Status")).toBeInTheDocument();
  });

  it("shows validation errors for empty fields", async () => {
    renderWithProviders(<DataForm />);

    const submitButton = screen.getByText("Create");
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("Title is required")).toBeInTheDocument();
      expect(screen.getByText("Description is required")).toBeInTheDocument();
    });
  });

  it("updates form fields when typing", () => {
    renderWithProviders(<DataForm />);

    const titleInput = screen.getByLabelText("Title");
    const descriptionInput = screen.getByLabelText("Description");

    fireEvent.change(titleInput, { target: { value: "Test Title" } });
    fireEvent.change(descriptionInput, {
      target: { value: "Test Description" },
    });

    expect(titleInput).toHaveValue("Test Title");
    expect(descriptionInput).toHaveValue("Test Description");
  });

  it("shows character count", () => {
    renderWithProviders(<DataForm />);

    const titleInput = screen.getByLabelText("Title");
    fireEvent.change(titleInput, { target: { value: "Test" } });

    expect(screen.getByText("4/100")).toBeInTheDocument();
  });

  it("shows loading state", () => {
    renderWithProviders(<DataForm />, {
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
});
