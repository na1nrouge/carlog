import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { toast } from "react-toastify";
import axios from "../api/axios";

const TaxModal = ({ show, onHide, tax, carId, onSave }) => {
    const [formData, setFormData] = useState({
        year: new Date().getFullYear(),
        paymentDate: new Date().toISOString().slice(0, 10),
        amount: "",
        notes: ""
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (tax) {
            const paymentDate = tax.paymentDate ? new Date(tax.paymentDate).toISOString().slice(0, 10) : "";
            setFormData({
                year: tax.year || new Date().getFullYear(),
                paymentDate: paymentDate,
                amount: tax.amount || "",
                notes: tax.notes || ""
            });
        } else {
            setFormData({
                year: new Date().getFullYear(),
                paymentDate: new Date().toISOString().slice(0, 10),
                amount: "",
                notes: ""
            });
        }
    }, [tax, show]);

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
            if (tax) {
                response = await axios.put(`/taxes/${tax.id}`, dataToSend);
                toast.success("Налог обновлен");
            } else {
                response = await axios.post("/taxes", dataToSend);
                toast.success("Налог добавлен");
            }
            onSave(response.data);
            onHide();
        } catch (error) {
            toast.error(error.response?.data?.message || "Ошибка при сохранении");
        } finally {
            setLoading(false);
        }
    };

    const generateYears = () => {
        const currentYear = new Date().getFullYear();
        const years = [];
        for (let i = currentYear - 5; i <= currentYear + 1; i++) {
            years.push(i);
        }
        return years;
    };

    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>{tax ? "Редактировать налог" : "Добавить налог"}</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <div className="row">
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Год <span className="text-danger">*</span></Form.Label>
                                <Form.Select
                                    name="year"
                                    value={formData.year}
                                    onChange={handleChange}
                                    required
                                >
                                    {generateYears().map(year => (
                                        <option key={year} value={year}>
                                            {year}
                                        </option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </div>
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Дата оплаты <span className="text-danger">*</span></Form.Label>
                                <Form.Control
                                    type="date"
                                    name="paymentDate"
                                    value={formData.paymentDate}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>
                        </div>
                    </div>

                    <Form.Group className="mb-3">
                        <Form.Label>Сумма (₽) <span className="text-danger">*</span></Form.Label>
                        <Form.Control
                            type="number"
                            name="amount"
                            value={formData.amount}
                            onChange={handleChange}
                            required
                            step="0.01"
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

export default TaxModal;
