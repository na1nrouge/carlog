import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import axios from "./api/axios.js";
import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer } from "react-toastify";
import Header from "./components/Header.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import HomePage from "./pages/HomePage.jsx";
import CarDetailPage from "./pages/CarDetailPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";

const App = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);

    useEffect(() => {
        axios.get("/auth/current-user")
            .then((response) => {
                setIsAuthenticated(true);
                setCurrentUser(response.data);
            }).catch(() => {
                setIsAuthenticated(false);
            });
    }, []);

    return (
        <BrowserRouter>
            <Header isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
            <ToastContainer />

            <Routes>
                <Route path="/login" element={
                    isAuthenticated ? <Navigate to="/" /> : <LoginPage setAuth={setIsAuthenticated} setCurrentUser={setCurrentUser} />
                } />
                <Route path="/register" element={
                    isAuthenticated ? <Navigate to="/" /> : <RegisterPage />
                } />

                <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/cars/:id" element={<CarDetailPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
};

export default App;
