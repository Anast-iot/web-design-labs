import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import App from "./App.jsx";
import { LampsProvider } from "./context/LampsContext.jsx";
import { store } from "./redux/store.js";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <LampsProvider>
          <App />
        </LampsProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);

