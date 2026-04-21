import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "../api/axios.js";
import { Button, Form } from "react-bootstrap";

const LoginPage = ({ setAuth, setCurrentUser }) => {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        setLoading(true);

        axios.post("/auth/login", { username, password })
            .then((response) => {
                setAuth(true);
                localStorage.setItem("token", response.data.token);
                toast.success(response.data.message);

                axios.get("/auth/current-user")
                    .then((response) => {
                        setCurrentUser(response.data);
                    }).catch(() => {
                        toast.error("Вы не вошли в систему");
                    });

                navigate("/");
            }).catch((error) => {
                toast.error(error.response?.data?.message || "Ошибка при входе");
            }).finally(() => setLoading(false));
    };

    return (
        <div className="d-flex justify-content-center align-items-center">
            <div className="container mt-5" style={{maxWidth: '450px'}}>
                <h2 className="text-center mb-4">Вход</h2>
                <Form className="mt-3" onSubmit={handleLogin}>
                    <div className="mb-3">
                        <Form.Label>Имя пользователя</Form.Label>
                        <Form.Control type="text" value={username}
                                      onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div className="mb-3">
                        <Form.Label>Пароль</Form.Label>
                        <Form.Control type="password" value={password}
                                      onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <Button variant="primary" disabled={loading} className="w-100 mt-3" type="submit">
                        Войти
                    </Button>
                </Form>
                <div className="text-center text-muted mt-4">
                    <p>Нет аккаунта? <Link to="/register">Зарегистрироваться</Link></p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
