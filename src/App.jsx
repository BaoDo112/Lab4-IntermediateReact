import { createBrowserRouter, RouterProvider, Link, Outlet } from 'react-router-dom';
import { AuthProvider } from './capstone/context/AuthContext';
import { Layout } from './capstone/components/Layout';
import { ProtectedRoute } from './capstone/components/ProtectedRoute';
import Login from './capstone/pages/Login';
import Dashboard from './capstone/pages/Dashboard';
import PostDetail from './capstone/pages/PostDetail';

// Exercises
import MouseTracker from './exercises/Section1/MouseTracker';
import UncontrolledLogin from './exercises/Section2/UncontrolledLogin';
import PostFetcher from './exercises/Section3/PostFetcher';
import ControlledSignup from './exercises/Section4/ControlledSignup';
import ThemedButton from './exercises/Section6/ThemedButton';
import { ThemeContext } from './exercises/Section6/ThemeContext';
import LocalStorageCounter from './exercises/Section7/LocalStorageCounter';
import { useState } from 'react';

function ExerciseMenu() {
    return (
        <div className="menu-container">
            <h1>React Intermediate Exercises</h1>
            <nav className="menu-nav">
                <Link to="/ex/1">Section 1: MouseTracker</Link>
                <Link to="/ex/2">Section 2: UncontrolledLogin</Link>
                <Link to="/ex/3">Section 3: PostFetcher</Link>
                <Link to="/ex/4">Section 4: ControlledSignup</Link>
                <Link to="/ex/6">Section 6: Context</Link>
                <Link to="/ex/7">Section 7: Custom Hook</Link>
                <Link to="/capstone/login" className="capstone-link">Section 8: Capstone Project</Link>
            </nav>
            <div className="exercise-content">
                <Outlet />
            </div>
        </div>
    );
}

function Section6() {
    const [theme, setTheme] = useState('light');
    return (
        <ThemeContext.Provider value={theme}>
            <div style={{ padding: 20 }}>
                <h3>Section 6: Context API</h3>
                <p>Current Theme: {theme}</p>
                <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
                    Toggle Theme
                </button>
                <div style={{ marginTop: 20 }}>
                    <ThemedButton />
                </div>
            </div>
        </ThemeContext.Provider>
    );
}

const router = createBrowserRouter([
    {
        path: '/',
        element: <ExerciseMenu />,
        children: [
            { path: 'ex/1', element: <MouseTracker /> },
            { path: 'ex/2', element: <UncontrolledLogin /> },
            { path: 'ex/3', element: <PostFetcher /> },
            { path: 'ex/4', element: <ControlledSignup /> },
            { path: 'ex/6', element: <Section6 /> },
            { path: 'ex/7', element: <LocalStorageCounter /> },
        ],
    },
    {
        path: '/capstone',
        children: [
            { path: 'login', element: <Login /> },
            {
                path: 'dashboard',
                element: <ProtectedRoute />,
                children: [
                    {
                        element: <Layout />,
                        children: [
                            { index: true, element: <Dashboard /> },
                            { path: 'post/:postId', element: <PostDetail /> },
                        ],
                    },
                ],
            },
        ],
    },
]);

function App() {
    return (
        <AuthProvider>
            <RouterProvider router={router} />
        </AuthProvider>
    );
}

export default App;
