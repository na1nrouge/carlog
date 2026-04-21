import React from "react";
import { Card, Button, Badge } from "react-bootstrap";
import { Pencil, Trash, BarChart } from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";

const CarCard = ({ car, onEdit, onDelete }) => {
    const navigate = useNavigate();

    const handleViewDetails = () => {
        navigate(`/cars/${car.id}`);
    };

    return (
        <Card className="h-100">
            <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-2">
                    <Card.Title className="mb-0">{car.name}</Card.Title>
                    <Badge bg={car.isActive ? "success" : "secondary"}>
                        {car.isActive ? "Активна" : "Неактивна"}
                    </Badge>
                </div>

                <Card.Subtitle className="mb-2 text-muted">
                    Номер: {car.licensePlate}
                </Card.Subtitle>

                <div className="mt-3">
                    <div className="mb-1">
                        <strong>Марка/Модель:</strong> {car.brand || '—'} {car.model || '—'}
                    </div>
                    <div className="mb-1">
                        <strong>Год:</strong> {car.year || '—'}
                    </div>
                    <div className="mb-1">
                        <strong>Пробег:</strong> {car.currentMileage?.toLocaleString() || 0} км
                    </div>
                </div>

                <div className="d-flex justify-content-between mt-3">
                    <Button
                        variant="outline-primary"
                        size="sm"
                        onClick={handleViewDetails}
                    >
                        <BarChart className="me-1" /> Детали
                    </Button>
                    <div>
                        <Button
                            variant="outline-secondary"
                            size="sm"
                            className="me-2"
                            onClick={() => onEdit(car)}
                        >
                            <Pencil />
                        </Button>
                        <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => onDelete(car.id)}
                        >
                            <Trash />
                        </Button>
                    </div>
                </div>
            </Card.Body>
        </Card>
    );
};

export default CarCard;
