import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { store } from "./store";
import Layout from "./components/Layout/Layout";
import Dashboard from "./pages/Dashboard";
import DataList from "./pages/DataList";
import DataForm from "./pages/DataForm";
import NotFound from "./pages/NotFound";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
  },
});

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <Layout>
            <Routes>
              <Route path='/' element={<Dashboard />} />
              <Route path='/data' element={<DataList />} />
              <Route path='/data/new' element={<DataForm />} />
              <Route path='/data/:id/edit' element={<DataForm />} />
              <Route path='*' element={<NotFound />} />
            </Routes>
          </Layout>
        </Router>
      </ThemeProvider>
    </Provider>
  );
};

export default App;
