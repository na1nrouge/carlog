import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { toast } from "react-toastify";
import axios from "../api/axios";

const RefuelModal = ({ show, onHide, refuel, carId, onSave }) => {
    const [formData, setFormData] = useState({
        date: new Date().toISOString().slice(0, 16),
        mileage: "",
        liters: "",
        pricePerLiter: "",
        totalCost: "",
        isFullTank: false,
        gasStation: "",
        notes: ""
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (refuel) {
            const date = refuel.date ? new Date(refuel.date).toISOString().slice(0, 16) : "";
            setFormData({
                date: date,
                mileage: refuel.mileage || "",
                liters: refuel.liters || "",
                pricePerLiter: refuel.pricePerLiter || "",
                totalCost: refuel.totalCost || "",
                isFullTank: refuel.isFullTank || false,
                gasStation: refuel.gasStation || "",
                notes: refuel.notes || ""
            });
        } else {
            setFormData({
                date: new Date().toISOString().slice(0, 16),
                mileage: "",
                liters: "",
                pricePerLiter: "",
                totalCost: "",
                isFullTank: false,
                gasStation: "",
                notes: ""
            });
        }
    }, [refuel, show]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        let newValue = value;
        if (name === 'liters' || name === 'pricePerLiter') {
            newValue = value.replace(',', '.');
        }

        setFormData(prev => {
            const updated = {
                ...prev,
                [name]: type === 'checkbox' ? checked : newValue
            };

            // Автоматический расчет общей стоимости
            if ((name === 'liters' || name === 'pricePerLiter') && updated.liters && updated.pricePerLiter) {
                const liters = parseFloat(updated.liters) || 0;
                const price = parseFloat(updated.pricePerLiter) || 0;
                updated.totalCost = (liters * price).toFixed(2);
            }

            return updated;
        });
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
            if (refuel) {
                response = await axios.put(`/refuels/${refuel.id}`, dataToSend);
                toast.success("Заправка обновлена");
            } else {
                response = await axios.post("/refuels", dataToSend);
                toast.success("Заправка добавлена");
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
                <Modal.Title>{refuel ? "Редактировать заправку" : "Добавить заправку"}</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <div className="row">
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Дата и время <span className="text-danger">*</span></Form.Label>
                                <Form.Control
                                    type="datetime-local"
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
                        <div className="col-md-4">
                            <Form.Group className="mb-3">
                                <Form.Label>Литры <span className="text-danger">*</span></Form.Label>
                                <Form.Control
                                    type="number"
                                    name="liters"
                                    value={formData.liters}
                                    onChange={handleChange}
                                    required
                                    step="0.01"
                                />
                            </Form.Group>
                        </div>
                        <div className="col-md-4">
                            <Form.Group className="mb-3">
                                <Form.Label>Цена за литр <span className="text-danger">*</span></Form.Label>
                                <Form.Control
                                    type="number"
                                    name="pricePerLiter"
                                    value={formData.pricePerLiter}
                                    onChange={handleChange}
                                    required
                                    step="0.01"
                                />
                            </Form.Group>
                        </div>
                        <div className="col-md-4">
                            <Form.Group className="mb-3">
                                <Form.Label>Общая стоимость</Form.Label>
                                <Form.Control
                                    type="number"
                                    name="totalCost"
                                    value={formData.totalCost}
                                    onChange={handleChange}
                                    readOnly
                                    step="0.01"
                                />
                            </Form.Group>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>АЗС</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="gasStation"
                                    value={formData.gasStation}
                                    onChange={handleChange}
                                    placeholder="Название заправки"
                                />
                            </Form.Group>
                        </div>
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Check
                                    type="checkbox"
                                    name="isFullTank"
                                    label="Полный бак"
                                    checked={formData.isFullTank}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </div>
                    </div>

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

export default RefuelModal;
