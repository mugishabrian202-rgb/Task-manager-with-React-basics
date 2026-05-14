import { configureStore } from "@reduxjs/toolkit";

import userReducer from "./userSlice";
import tasksReducer from "./taskSlice";

const store = configureStore({
    reducer: {
        tasks : tasksReducer,
        user : userReducer,
    }
})

export default store;

/* 
    ****Explanation****
    This code sets up a Redux store using Redux Toolkit's configureStore function.
    It imports three reducers: userReducer, themeReducer, and tasksReducer from their respective slice files.
    The store is configured with these reducers, allowing the application to manage state related to users, themes, and tasks.
    Finally, the configured store is exported for use throughout the application.
*/