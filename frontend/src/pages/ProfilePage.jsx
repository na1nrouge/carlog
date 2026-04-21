import React, { useState, useEffect } from "react";
import { Container, Card, Form, Button, Alert, Spinner } from "react-bootstrap";
import { Save } from "react-bootstrap-icons";
import { toast } from "react-toastify";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [user, setUser] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        username: "",
        password: "",
        confirmPassword: ""
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        fetchCurrentUser();
    }, []);

    const fetchCurrentUser = async () => {
        try {
            const response = await axios.get("/auth/current-user");
            setUser(response.data);
            setFormData({
                name: response.data.name || "",
                username: response.data.username || "",
                password: "",
                confirmPassword: ""
            });
        } catch (error) {
            toast.error("Ошибка при загрузке данных пользователя");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Очищаем ошибку для этого поля
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ""
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Имя обязательно для заполнения";
        }

        if (!formData.username.trim()) {
            newErrors.username = "Имя пользователя обязательно";
        } else if (formData.username.length < 3) {
            newErrors.username = "Имя пользователя должно содержать минимум 3 символа";
        }

        if (formData.password) {
            if (formData.password.length < 6) {
                newErrors.password = "Пароль должен содержать минимум 6 символов";
            }
            if (formData.password !== formData.confirmPassword) {
                newErrors.confirmPassword = "Пароли не совпадают";
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setSaving(true);

        const dataToSend = {
            name: formData.name,
            username: formData.username
        };

        if (formData.password) {
            dataToSend.password = formData.password;
        }

        try {
            const response = await axios.put("/users", dataToSend);
            setUser(response.data);

            toast.success("Профиль успешно обновлен");

            setFormData(prev => ({
                ...prev,
                password: "",
                confirmPassword: ""
            }));
        } catch (error) {
            const errorMessage = error.response?.data?.message || "Ошибка при обновлении профиля";
            toast.error(errorMessage);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <Container className="text-center mt-5">
                <Spinner animation="border" variant="primary" />
            </Container>
        );
    }

    return (
        <Container className="mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Редактировать профиль</h2>
            </div>

            <Alert variant="primary" className="mb-4">
                Здесь вы можете изменить свои личные данные.
                Если не хотите менять пароль, оставьте поля пароля пустыми.
            </Alert>

            <Card className="mb-4">
                <Card.Body>
                    {user && (
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-bold">
                                    Имя
                                </Form.Label>
                                <Form.Control
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Введите ваше имя"
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label className="fw-bold">
                                    Имя пользователя
                                </Form.Label>
                                <Form.Control
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    readOnly
                                    disabled
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label className="fw-bold">Новый пароль</Form.Label>
                                <Form.Control
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    isInvalid={!!errors.password}
                                    placeholder="Оставьте пустым, если не хотите менять"
                                />
                                <Form.Text className="text-muted">
                                    Минимум 6 символов
                                </Form.Text>
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label className="fw-bold">Подтверждение пароля</Form.Label>
                                <Form.Control
                                    type="password"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    isInvalid={!!errors.confirmPassword}
                                    placeholder="Повторите новый пароль"
                                />
                            </Form.Group>

                            <div className="d-flex justify-content-between mt-4">
                                <Button
                                    variant="secondary"
                                    onClick={() => navigate("/")}
                                >
                                    Отмена
                                </Button>
                                <Button
                                    variant="primary"
                                    type="submit"
                                    disabled={saving}
                                >
                                    {saving ? (
                                        <>
                                            <Spinner
                                                as="span"
                                                animation="border"
                                                size="sm"
                                                role="status"
                                                aria-hidden="true"
                                                className="me-2"
                                            />
                                            Сохранение...
                                        </>
                                    ) : (
                                        <>
                                            <Save className="me-2"/>
                                            Сохранить изменения
                                        </>
                                    )}
                                </Button>
                            </div>
                        </Form>
                    )}
                </Card.Body>
            </Card>
        </Container>
    );
};

export default ProfilePage;
