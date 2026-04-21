import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "../api/axios.js";
import { Button, Form } from "react-bootstrap";

const RegisterPage = () => {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = (e) => {
        e.preventDefault();
        setLoading(true);
        axios.post("/auth/register", { name, username, password })
            .then((response) => {
                toast.success(response.data.message);
                navigate("/login");
            }).catch((error) => {
                toast.error(error.response?.data?.message || "Ошибка при регистрации");
                console.log(error);
            }).finally(() => setLoading(false));
    };

    return (
        <div className="d-flex justify-content-center align-items-center">
            <div className="container mt-5" style={{maxWidth: '450px'}}>
                <h2 className="text-center mb-4">Регистрация</h2>
                <Form onSubmit={handleRegister} className="mt-3">
                    <div className="mb-3">
                        <Form.Label className="form-label">Имя</Form.Label>
                        <Form.Control type="text" className="form-control" value={name}
                                      onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="mb-3">
                        <Form.Label className="form-label">Имя пользователя</Form.Label>
                        <Form.Control className="form-control" value={username}
                                      onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div className="mb-3">
                        <Form.Label className="form-label">Пароль</Form.Label>
                        <Form.Control type="password" className="form-control" value={password}
                                      onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <Button variant="primary" disabled={loading} className="w-100 mt-3" type="submit">
                        Зарегистрироваться
                    </Button>
                </Form>
                <div className="text-center text-muted mt-4">
                    <p>Уже есть аккаунт? <Link to="/login">Войти</Link></p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
