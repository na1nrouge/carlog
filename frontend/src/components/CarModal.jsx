import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { toast } from "react-toastify";
import axios from "../api/axios";

const CarModal = ({ show, onHide, car, onSave }) => {
    const [formData, setFormData] = useState({
        name: "",
        licensePlate: "",
        brand: "",
        model: "",
        year: "",
        initialMileage: "",
        isActive: true
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (car) {
            setFormData({
                name: car.name || "",
                licensePlate: car.licensePlate || "",
                brand: car.brand || "",
                model: car.model || "",
                year: car.year || "",
                initialMileage: car.initialMileage || "",
                isActive: car.isActive !== undefined ? car.isActive : true
            });
        } else {
            setFormData({
                name: "",
                licensePlate: "",
                brand: "",
                model: "",
                year: "",
                initialMileage: "",
                isActive: true
            });
        }
    }, [car, show]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            let response;
            if (car) {
                response = await axios.put(`/cars/${car.id}`, formData);
                toast.success("Автомобиль обновлен");
            } else {
                response = await axios.post("/cars", formData);
                toast.success("Автомобиль добавлен");
            }
            onSave(response.data);
            onHide();
        } catch (error) {
            toast.error(error.response?.data?.message || "Ошибка при сохранении");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>{car ? "Редактировать автомобиль" : "Добавить автомобиль"}</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <Form.Group className="mb-3">
                        <Form.Label>Название <span className="text-danger">*</span></Form.Label>
                        <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Госномер <span className="text-danger">*</span></Form.Label>
                        <Form.Control
                            type="text"
                            name="licensePlate"
                            value={formData.licensePlate}
                            onChange={handleChange}
                            placeholder="А123ВС777"
                        />
                    </Form.Group>

                    <div className="row">
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Марка</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="brand"
                                    value={formData.brand}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </div>
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Модель</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="model"
                                    value={formData.model}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Год выпуска</Form.Label>
                                <Form.Control
                                    type="number"
                                    name="year"
                                    value={formData.year}
                                    onChange={handleChange}
                                    placeholder="2020"
                                />
                            </Form.Group>
                        </div>
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Начальный пробег</Form.Label>
                                <Form.Control
                                    type="number"
                                    name="initialMileage"
                                    value={formData.initialMileage}
                                    onChange={handleChange}
                                    placeholder="0"
                                />
                            </Form.Group>
                        </div>
                    </div>

                    <Form.Group className="mb-3">
                        <Form.Check
                            type="checkbox"
                            name="isActive"
                            label="Автомобиль активен"
                            checked={formData.isActive}
                            onChange={handleChange}
                        />
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={onHide}>
                        Отмена
                    </Button>
                    <Button variant="primary" type="submit" disabled={loading}>
                        {loading ? "Сохранение..." : "Сохранить"}
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default CarModal;
