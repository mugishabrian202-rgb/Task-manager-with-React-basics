import React from 'react';
import './css/global.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import LoginPage from './pages/LoginPage';

function App() {
    const [dark, setDark] = React.useState(false);

    React.useEffect(() => {
        document.body.className = dark ? 'dark-theme' : '';
    }, [dark]);

    return (
        <Router>
            <div>
                <button
                    style={{ position: 'fixed', top: 16, right: 16, zIndex: 1000 }}
                    onClick={() => setDark(d => !d)}
                >
                    {dark ? 'Light Mode' : 'Dark Mode'}
                </button>
                <Routes>
                    <Route path="/home" element={<Home />} />
                    <Route path="/" element={<LoginPage />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;

/*
    ****Explanation****
    This code defines the main App component for a React application that uses React Router for client-side routing.
    It imports necessary components from 'react-router-dom' to handle routing and two page components: LoginPage and Home.
    The App component sets up a BrowserRouter that contains Routes, defining two routes:
    - The root path ("/") which renders the LoginPage component.
    - The "/home" path which renders the Home component.
    A button is also included to toggle between dark and light mode, which changes the class of the document body.
    Finally, the App component is exported for use in other parts of the application.
*/