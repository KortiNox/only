import React from "react";
import { Provider } from "react-redux";
import { createRoot } from "react-dom/client";

import MainPage from "pages/MainPage";

import store from "@redux/store";

import "assets/styles/index.scss";

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <MainPage />
  </Provider>
);
