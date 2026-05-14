import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { Provider } from "react-redux";
import  store  from "./redux/store";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);

/* 
    ****Explanation****
    This code is the entry point of a React application that integrates Redux for state management.
    It imports necessary modules including React, ReactDOM, the main App component, and the Redux Provider along with the configured store.
    The ReactDOM.render method is used to render the App component wrapped inside the Provider component, which makes the Redux store available to all nested components.
    The application is mounted to a DOM element with the ID "root".
*/