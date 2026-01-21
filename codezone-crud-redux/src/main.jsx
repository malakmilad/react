import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import {BrowserRouter} from "react-router";
import { Provider } from "react-redux";
import { store } from "./rtk/store.jsx";


createRoot(document.getElementById("root")).render(
  <BrowserRouter>
  <Provider store={store}>
  <App />

  </Provider>
  </BrowserRouter>
);
