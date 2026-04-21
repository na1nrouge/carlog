import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { toast } from "react-toastify";
import axios from "../api/axios";

const InsuranceModal = ({ show, onHide, insurance, carId, onSave }) => {
    const [formData, setFormData] = useState({
        policyNumber: "",
        type: "OSAGO",
        startDate: new Date().toISOString().slice(0, 10),
        endDate: "",
        cost: "",
        company: "",
        notes: ""
    });
    const [loading, setLoading] = useState(false);

    const insuranceTypes = [
        { value: "OSAGO", label: "ОСАГО" },
        { value: "CASCO", label: "КАСКО" }
    ];

    useEffect(() => {
        if (insurance) {
            const startDate = insurance.startDate ? new Date(insurance.startDate).toISOString().slice(0, 10) : "";
            const endDate = insurance.endDate ? new Date(insurance.endDate).toISOString().slice(0, 10) : "";
            setFormData({
                policyNumber: insurance.policyNumber || "",
                type: insurance.type || "OSAGO",
                startDate: startDate,
                endDate: endDate,
                cost: insurance.cost || "",
                company: insurance.company || "",
                notes: insurance.notes || ""
            });
        } else {
            setFormData({
                policyNumber: "",
                type: "OSAGO",
                startDate: new Date().toISOString().slice(0, 10),
                endDate: "",
                cost: "",
                company: "",
                notes: ""
            });
        }
    }, [insurance, show]);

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
            if (insurance) {
                response = await axios.put(`/insurances/${insurance.id}`, dataToSend);
                toast.success("Страховка обновлена");
            } else {
                response = await axios.post("/insurances", dataToSend);
                toast.success("Страховка добавлена");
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
                <Modal.Title>{insurance ? "Редактировать страховку" : "Добавить страховку"}</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <div className="row">
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Номер полиса <span className="text-danger">*</span></Form.Label>
                                <Form.Control
                                    type="text"
                                    name="policyNumber"
                                    value={formData.policyNumber}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>
                        </div>
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Тип страховки <span className="text-danger">*</span></Form.Label>
                                <Form.Select
                                    name="type"
                                    value={formData.type}
                                    onChange={handleChange}
                                    required
                                >
                                    {insuranceTypes.map(type => (
                                        <option key={type.value} value={type.value}>
                                            {type.label}
                                        </option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Дата начала <span className="text-danger">*</span></Form.Label>
                                <Form.Control
                                    type="date"
                                    name="startDate"
                                    value={formData.startDate}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>
                        </div>
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Дата окончания <span className="text-danger">*</span></Form.Label>
                                <Form.Control
                                    type="date"
                                    name="endDate"
                                    value={formData.endDate}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>
                        </div>
                    </div>

                    <div className="row">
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
                        <div className="col-md-6">
                            <Form.Group className="mb-3">
                                <Form.Label>Страховая компания</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    placeholder="Название компании"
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

export default InsuranceModal;
