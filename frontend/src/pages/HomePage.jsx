import React, { useState, useEffect } from "react";
import { Container, Row, Col, Button, Alert } from "react-bootstrap";
import { PlusCircle } from "react-bootstrap-icons";
import { toast } from "react-toastify";
import axios from "../api/axios";
import CarCard from "../components/CarCard";
import CarModal from "../components/CarModal";

const HomePage = () => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [selectedCar, setSelectedCar] = useState(null);

    useEffect(() => {
        fetchCars();
    }, []);

    const fetchCars = async () => {
        try {
            const response = await axios.get("/cars");
            setCars(response.data);
        } catch (error) {
            toast.error("Ошибка при загрузке автомобилей");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddCar = () => {
        setSelectedCar(null);
        setShowModal(true);
    };

    const handleEditCar = (car) => {
        setSelectedCar(car);
        setShowModal(true);
    };

    const handleDeleteCar = async (carId) => {
        if (window.confirm("Вы уверены, что хотите удалить этот автомобиль?")) {
            try {
                await axios.delete(`/cars/${carId}`);
                setCars(cars.filter(c => c.id !== carId));
                toast.success("Автомобиль удален");
            } catch (error) {
                toast.error("Ошибка при удалении автомобиля");
            }
        }
    };

    const handleSaveCar = (savedCar) => {
        if (selectedCar) {
            setCars(cars.map(c => c.id === savedCar.id ? savedCar : c));
        } else {
            setCars([...cars, savedCar]);
        }
    };

    return (
        <Container className="mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Мои автомобили</h2>
                <Button variant="primary" onClick={handleAddCar}>
                    <PlusCircle className="me-2" /> Добавить автомобиль
                </Button>
            </div>

            {cars.length === 0 ? (
                <Alert variant="primary" className="text-center">
                    У вас пока нет добавленных автомобилей. Нажмите "Добавить автомобиль", чтобы начать учет.
                </Alert>
            ) : (
                <Row xs={1} md={2} lg={3} className="g-4">
                    {cars.map(car => (
                        <Col key={car.id}>
                            <CarCard
                                car={car}
                                onEdit={handleEditCar}
                                onDelete={handleDeleteCar}
                            />
                        </Col>
                    ))}
                </Row>
            )}

            <CarModal
                show={showModal}
                onHide={() => setShowModal(false)}
                car={selectedCar}
                onSave={handleSaveCar}
            />
        </Container>
    );
};

export default HomePage;
