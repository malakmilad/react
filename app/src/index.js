import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
// Bootstrap CSS
import "bootstrap/dist/css/bootstrap.min.css";
// Bootstrap Bundle JS
import "bootstrap/dist/js/bootstrap.bundle.min";
import { createBrowserRouter, RouterProvider, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Html from "./Pages/Html";
import Css from "./Pages/Css";
import Js from "./Pages/Js";
import Navbar from "./components/navbar";
import Layout from "./components/Layout";
import FunctionalInput from "./components/Todo";
import ClassInput from "./components/oop";
import SayName from "./components/sayName";
import MyComponent from "./components/Api";
import Api from "./components/Api";
import LifeCycle from "./components/LifeCycle";
import Profile from "./Pages/Profile";
import { Provider } from "react-redux";
import { MAlAK } from "./redux/store";
import { STORE } from "./Redux2/store";

const root = ReactDOM.createRoot(document.getElementById("root"));
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <h1>error</h1>,
    children: [
      {
        path: "/home",
        element: <Home />,
        errorElement: <h1>error</h1>,
      },
      {
        path: "/html",
        element: <Html />,
        errorElement: <h1>error</h1>,
      },
      {
        path: "/LifeStyle",
        element: <LifeCycle />,
      },
      {
        path: "/js",
        element: <SayName name="malak" list={['malak', 'john', 'doe']} />,
      }, {
        path: "/Api",
        element: <Api />,
      }, {
        path: '/profile/:id',
        element: <Profile />
      }
    ],
  },
]);
root.render(
  <Provider store={STORE}>
    < App />
  </Provider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
