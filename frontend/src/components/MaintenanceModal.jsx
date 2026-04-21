import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { toast } from "react-toastify";
import axios from "../api/axios";

const MaintenanceModal = ({ show, onHide, maintenance, carId, onSave }) => {
    const [formData, setFormData] = useState({
        date: new Date().toISOString().slice(0, 10),
        mileage: "",
        type: "INSPECTION",
        description: "",
        cost: "",
        serviceCenter: "",
        notes: ""
    });
    const [loading, setLoading] = useState(false);

    const maintenanceTypes = [
        { value: "OIL_CHANGE", label: "Замена масла" },
        { value: "INSPECTION", label: "ТО" },
        { value: "REPAIR", label: "Ремонт" },
        { value: "TIRE_CHANGE", label: "Шиномонтаж" },
        { value: "WASH", label: "Мойка" },
        { value: "OTHER", label: "Другое" }
    ];

    useEffect(() => {
        if (maintenance) {
            const date = maintenance.date ? new Date(maintenance.date).toISOString().slice(0, 10) : "";
            setFormData({
                date: date,
                mileage: maintenance.mileage || "",
                type: maintenance.type || "INSPECTION",
                description: maintenance.description || "",
                cost: maintenance.cost || "",
                serviceCenter: maintenance.serviceCenter || "",
                notes: maintenance.notes || ""
            });
        } else {
            setFormData({
                date: new Date().toISOString().slice(0, 10),
                mileage: "",
                type: "INSPECTION",
                description: "",
                cost: "",
                serviceCenter: "",
                notes: ""
            });
        }
    }, [maintenance, show]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const dataToSend = {
            ...formData,
            carId
        };

        try {
            let response;
            if (maintenance) {
                response = await axios.put(`/maintenances/${maintenance.id}`, dataToSend);
                toast.success("Запись обновлена");
            } else {
                response = await axios.post("/maintenances", dataToSend);
                toast.success("Запись добавлена");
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
        <Modal show={show} onHide={onHide} centered size="lg">
            <Modal.Header closeButton>
                <Modal.Title>{maintenance ? "Редактировать запись" : "Добавить запись ТО/ремонта"}</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <div className="row">
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Дата <span className="text-danger">*</span></Form.Label>
                                <Form.Control
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>
                        </div>
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Пробег (км) <span className="text-danger">*</span></Form.Label>
                                <Form.Control
                                    type="number"
                                    name="mileage"
                                    value={formData.mileage}
                                    onChange={handleChange}
                                    required
                                    step="0.1"
                                />
                            </Form.Group>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Тип работ <span className="text-danger">*</span></Form.Label>
                                <Form.Select
                                    name="type"
                                    value={formData.type}
                                    onChange={handleChange}
                                    required
                                >
                                    {maintenanceTypes.map(type => (
                                        <option key={type.value} value={type.value}>
                                            {type.label}
                                        </option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </div>
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Стоимость (₽) <span className="text-danger">*</span></Form.Label>
                                <Form.Control
                                    type="number"
                                    name="cost"
                                    value={formData.cost}
                                    onChange={handleChange}
                                    required
                                    step="0.01"
                                />
                            </Form.Group>
                        </div>
                    </div>

                    <Form.Group className="mb-3">
                        <Form.Label>Описание работ <span className="text-danger">*</span></Form.Label>
                        <Form.Control
                            type="text"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            placeholder="Например: Замена масла и фильтров"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Сервисный центр</Form.Label>
                        <Form.Control
                            type="text"
                            name="serviceCenter"
                            value={formData.serviceCenter}
                            onChange={handleChange}
                            placeholder="Название автосервиса"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Примечания</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={2}
                            name="notes"
                            value={formData.notes}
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

export default MaintenanceModal;
