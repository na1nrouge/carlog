import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "../api/axios";
import { Container, Row, Col, Card, Button, Tabs, Tab, Table, Badge, Spinner, Alert, Form } from "react-bootstrap";
import { Pencil, Trash, PlusCircle, Wrench, Shield, FileText, ArrowLeft, Cloud } from "react-bootstrap-icons";
import RefuelModal from "../components/RefuelModal";
import MaintenanceModal from "../components/MaintenanceModal";
import InsuranceModal from "../components/InsuranceModal";
import TaxModal from "../components/TaxModal";

const CarDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [car, setCar] = useState(null);
    const [refuels, setRefuels] = useState([]);
    const [maintenances, setMaintenances] = useState([]);
    const [insurances, setInsurances] = useState([]);
    const [taxes, setTaxes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("refuels");

    const [refuelFilter, setRefuelFilter] = useState({ startDate: "", endDate: "" });
    const [maintenanceFilter, setMaintenanceFilter] = useState({ startDate: "", endDate: "", type: "" });
    const [insuranceFilter, setInsuranceFilter] = useState({ type: "", active: false });
    const [taxFilter, setTaxFilter] = useState({ year: "", startDate: "", endDate: "" });

    const [showRefuelModal, setShowRefuelModal] = useState(false);
    const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);
    const [showInsuranceModal, setShowInsuranceModal] = useState(false);
    const [showTaxModal, setShowTaxModal] = useState(false);

    const [selectedRefuel, setSelectedRefuel] = useState(null);
    const [selectedMaintenance, setSelectedMaintenance] = useState(null);
    const [selectedInsurance, setSelectedInsurance] = useState(null);
    const [selectedTax, setSelectedTax] = useState(null);

    const maintenanceTypes = {
        OIL_CHANGE: "Замена масла",
        INSPECTION: "ТО",
        REPAIR: "Ремонт",
        TIRE_CHANGE: "Шиномонтаж",
        WASH: "Мойка",
        OTHER: "Другое"
    };

    const insuranceTypes = {
        OSAGO: "ОСАГО",
        CASCO: "КАСКО"
    };

    useEffect(() => {
        fetchCarData();
    }, [id]);

    const fetchCarData = async () => {
        setLoading(true);
        try {
            const carRes = await axios.get(`/cars/${id}`);
            setCar(carRes.data);

            await Promise.all([
                fetchRefuels(),
                fetchMaintenances(),
                fetchInsurances(),
                fetchTaxes()
            ]);
        } catch (error) {
            toast.error("Ошибка при загрузке данных");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const fetchRefuels = async () => {
        try {
            const response = await axios.get(`/refuels/car/${id}`);
            setRefuels(response.data);
        } catch (error) {
            toast.error("Ошибка при загрузке заправок");
        }
    };

    const fetchMaintenances = async () => {
        try {
            const response = await axios.get(`/maintenances/car/${id}`);
            setMaintenances(response.data);
        } catch (error) {
            toast.error("Ошибка при загрузке ТО");
        }
    };

    const fetchInsurances = async () => {
        try {
            const response = await axios.get(`/insurances/car/${id}`);
            setInsurances(response.data);
        } catch (error) {
            toast.error("Ошибка при загрузке страховок");
        }
    };

    const fetchTaxes = async () => {
        try {
            const response = await axios.get(`/taxes/car/${id}`);
            setTaxes(response.data);
        } catch (error) {
            toast.error("Ошибка при загрузке налогов");
        }
    };

    const applyRefuelFilter = async () => {
        if (refuelFilter.startDate && refuelFilter.endDate) {
            try {
                const response = await axios.get(`/refuels/car/${id}/period`, {
                    params: {
                        startDate: refuelFilter.startDate,
                        endDate: refuelFilter.endDate
                    }
                });
                setRefuels(response.data);
            } catch (error) {
                toast.error("Ошибка при фильтрации");
            }
        } else {
            fetchRefuels();
        }
    };

    const applyMaintenanceFilter = async () => {
        if (maintenanceFilter.startDate && maintenanceFilter.endDate) {
            try {
                const response = await axios.get(`/maintenances/car/${id}/period`, {
                    params: {
                        startDate: maintenanceFilter.startDate,
                        endDate: maintenanceFilter.endDate
                    }
                });
                setMaintenances(response.data);
            } catch (error) {
                toast.error("Ошибка при фильтрации");
            }
        } else if (maintenanceFilter.type) {
            try {
                const response = await axios.get(`/maintenances/car/${id}/type/${maintenanceFilter.type}`);
                setMaintenances(response.data);
            } catch (error) {
                toast.error("Ошибка при фильтрации по типу");
            }
        } else {
            fetchMaintenances();
        }
    };

    const applyInsuranceFilter = async () => {
        if (insuranceFilter.active) {
            try {
                const response = await axios.get(`/insurances/car/${id}/expiring`, {
                    params: { days: 365 }
                });
                setInsurances(response.data);
            } catch (error) {
                toast.error("Ошибка при фильтрации");
            }
        } else if (insuranceFilter.type) {
            const response = await axios.get(`/insurances/car/${id}`);
            const filtered = response.data.filter(i => i.type === insuranceFilter.type);
            setInsurances(filtered);
        } else {
            fetchInsurances();
        }
    };

    const applyTaxFilter = async () => {
        if (taxFilter.startDate && taxFilter.endDate) {
            try {
                const response = await axios.get(`/taxes/car/${id}/period`, {
                    params: {
                        startDate: taxFilter.startDate,
                        endDate: taxFilter.endDate
                    }
                });
                setTaxes(response.data);
            } catch (error) {
                toast.error("Ошибка при фильтрации");
            }
        } else if (taxFilter.year) {
            try {
                const response = await axios.get(`/taxes/car/${id}/year/${taxFilter.year}`);
                setTaxes(response.data ? [response.data] : []);
            } catch (error) {
                toast.error("Ошибка при фильтрации по году");
            }
        } else {
            fetchTaxes();
        }
    };

    useEffect(() => {
        if (activeTab === "refuels") {
            applyRefuelFilter();
        }
    }, [refuelFilter.startDate, refuelFilter.endDate]);

    useEffect(() => {
        if (activeTab === "maintenances") {
            applyMaintenanceFilter();
        }
    }, [maintenanceFilter.startDate, maintenanceFilter.endDate, maintenanceFilter.type]);

    useEffect(() => {
        if (activeTab === "insurances") {
            applyInsuranceFilter();
        }
    }, [insuranceFilter.type, insuranceFilter.active]);

    useEffect(() => {
        if (activeTab === "taxes") {
            applyTaxFilter();
        }
    }, [taxFilter.year, taxFilter.startDate, taxFilter.endDate]);

    const handleDeleteRefuel = async (refuelId) => {
        if (window.confirm("Удалить запись о заправке?")) {
            try {
                await axios.delete(`/refuels/${refuelId}`);
                toast.success("Запись удалена");
                fetchRefuels();
                // Обновляем статистику автомобиля
                const carRes = await axios.get(`/cars/${id}`);
                setCar(carRes.data);
            } catch (error) {
                toast.error("Ошибка при удалении");
            }
        }
    };

    const handleSaveRefuel = async () => {
        fetchRefuels();
        const carRes = await axios.get(`/cars/${id}`);
        setCar(carRes.data);
        setSelectedRefuel(null);
    };

    const handleDeleteMaintenance = async (maintenanceId) => {
        if (window.confirm("Удалить запись о ТО/ремонте?")) {
            try {
                await axios.delete(`/maintenances/${maintenanceId}`);
                toast.success("Запись удалена");
                fetchMaintenances();
                const carRes = await axios.get(`/cars/${id}`);
                setCar(carRes.data);
            } catch (error) {
                toast.error("Ошибка при удалении");
            }
        }
    };

    const handleSaveMaintenance = async () => {
        fetchMaintenances();
        const carRes = await axios.get(`/cars/${id}`);
        setCar(carRes.data);
        setSelectedMaintenance(null);
    };

    const handleDeleteInsurance = async (insuranceId) => {
        if (window.confirm("Удалить запись о страховке?")) {
            try {
                await axios.delete(`/insurances/${insuranceId}`);
                toast.success("Запись удалена");
                fetchInsurances();
                const carRes = await axios.get(`/cars/${id}`);
                setCar(carRes.data);
            } catch (error) {
                toast.error("Ошибка при удалении");
            }
        }
    };

    const handleSaveInsurance = async () => {
        fetchInsurances();
        const carRes = await axios.get(`/cars/${id}`);
        setCar(carRes.data);
        setSelectedInsurance(null);
    };

    const handleDeleteTax = async (taxId) => {
        if (window.confirm("Удалить запись о налоге?")) {
            try {
                await axios.delete(`/taxes/${taxId}`);
                toast.success("Запись удалена");
                fetchTaxes();
                const carRes = await axios.get(`/cars/${id}`);
                setCar(carRes.data);
            } catch (error) {
                toast.error("Ошибка при удалении");
            }
        }
    };

    const handleSaveTax = async () => {
        fetchTaxes();
        const carRes = await axios.get(`/cars/${id}`);
        setCar(carRes.data);
        setSelectedTax(null);
    };

    const resetRefuelFilter = () => {
        setRefuelFilter({ startDate: "", endDate: "" });
    };

    const resetMaintenanceFilter = () => {
        setMaintenanceFilter({ startDate: "", endDate: "", type: "" });
    };

    const resetInsuranceFilter = () => {
        setInsuranceFilter({ type: "", active: false });
    };

    const resetTaxFilter = () => {
        setTaxFilter({ year: "", startDate: "", endDate: "" });
    };

    if (loading) {
        return (
            <Container className="text-center mt-5">
                <Spinner animation="border" variant="primary" />
            </Container>
        );
    }

    if (!car) {
        return (
            <Container className="mt-4">
                <Alert variant="danger">Автомобиль не найден</Alert>
                <Button variant="primary" onClick={() => navigate("/")}>
                    <ArrowLeft className="me-2" /> Назад
                </Button>
            </Container>
        );
    }

    return (
        <Container className="mt-4">
            <Button
                variant="link"
                className="text-decoration-none mb-3 p-0"
                onClick={() => navigate("/")}
            >
                <ArrowLeft className="me-2" /> Назад к списку
            </Button>

            <Card className="mb-4">
                <Card.Body>
                    <div className="d-flex justify-content-between align-items-start">
                        <div>
                            <h3>{car.name}</h3>
                            <h5 className="text-muted">{car.licensePlate}</h5>
                        </div>
                        <Badge bg={car.isActive ? "success" : "secondary"} pill>
                            {car.isActive ? "Активна" : "Неактивна"}
                        </Badge>
                    </div>

                    <Row className="mt-3">
                        <Col md={3} sm={6}>
                            <div className="mb-2">
                                <strong>Марка:</strong> {car.brand || '—'}
                            </div>
                        </Col>
                        <Col md={3} sm={6}>
                            <div className="mb-2">
                                <strong>Модель:</strong> {car.model || '—'}
                            </div>
                        </Col>
                        <Col md={3} sm={6}>
                            <div className="mb-2">
                                <strong>Год:</strong> {car.year || '—'}
                            </div>
                        </Col>
                        <Col md={3} sm={6}>
                            <div className="mb-2">
                                <strong>Пробег:</strong> {car.currentMileage?.toLocaleString() || 0} км
                            </div>
                        </Col>
                    </Row>

                    <Row className="mt-3 pt-3 border-top">
                        <Col md={3} sm={6}>
                            <div className="text-center">
                                <small className="text-muted">Заправки</small>
                                <h5>{(car.totalRefuelCost || 0).toLocaleString()} ₽</h5>
                            </div>
                        </Col>
                        <Col md={3} sm={6}>
                            <div className="text-center">
                                <small className="text-muted">ТО и ремонты</small>
                                <h5>{(car.totalMaintenanceCost || 0).toLocaleString()} ₽</h5>
                            </div>
                        </Col>
                        <Col md={3} sm={6}>
                            <div className="text-center">
                                <small className="text-muted">Страховки</small>
                                <h5>{(car.totalInsuranceCost || 0).toLocaleString()} ₽</h5>
                            </div>
                        </Col>
                        <Col md={3} sm={6}>
                            <div className="text-center">
                                <small className="text-muted">Налоги</small>
                                <h5>{(car.totalTaxCost || 0).toLocaleString()} ₽</h5>
                            </div>
                        </Col>
                    </Row>

                    <div className="mt-4">
                        <Tabs
                            activeKey={activeTab}
                            onSelect={(k) => setActiveTab(k)}
                            className="mb-3"
                        >
                            <Tab eventKey="refuels" title={<><Cloud className="me-2" />Заправки</>}>
                                <div className="mt-4">
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <h5>История заправок</h5>
                                        <Button
                                            variant="primary"
                                            size="sm"
                                            onClick={() => {
                                                setSelectedRefuel(null);
                                                setShowRefuelModal(true);
                                            }}
                                        >
                                            <PlusCircle className="me-2" /> Добавить заправку
                                        </Button>
                                    </div>

                                    <Row className="mb-3">
                                        <Col md={4}>
                                            <Form.Group>
                                                <Form.Label>Дата с</Form.Label>
                                                <Form.Control
                                                    type="date"
                                                    value={refuelFilter.startDate}
                                                    onChange={(e) => setRefuelFilter({...refuelFilter, startDate: e.target.value})}
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col md={4}>
                                            <Form.Group>
                                                <Form.Label>Дата по</Form.Label>
                                                <Form.Control
                                                    type="date"
                                                    value={refuelFilter.endDate}
                                                    onChange={(e) => setRefuelFilter({...refuelFilter, endDate: e.target.value})}
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col md={4} className="d-flex align-items-end">
                                            <Button
                                                variant="outline-secondary"
                                                onClick={resetRefuelFilter}
                                            >
                                                Сбросить
                                            </Button>
                                        </Col>
                                    </Row>

                                    {refuels.length === 0 ? (
                                        <Alert variant="primary" className="mb-0">
                                            Нет записей о заправках
                                        </Alert>
                                    ) : (
                                        <>
                                            <p className="text-muted">
                                                Всего: {refuels.length} записей
                                            </p>
                                            <Table striped hover responsive>
                                                <thead>
                                                    <tr>
                                                        <th>Дата</th>
                                                        <th>Пробег</th>
                                                        <th>Литры</th>
                                                        <th>Цена/л</th>
                                                        <th>Стоимость</th>
                                                        <th>АЗС</th>
                                                        <th>Полный бак</th>
                                                        <th>Действия</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {refuels.map(refuel => (
                                                        <tr key={refuel.id}>
                                                            <td>{new Date(refuel.date).toLocaleDateString()}</td>
                                                            <td>{refuel.mileage} км</td>
                                                            <td>{refuel.liters} л</td>
                                                            <td>{refuel.pricePerLiter} ₽</td>
                                                            <td><strong>{refuel.totalCost} ₽</strong></td>
                                                            <td>{refuel.gasStation || '—'}</td>
                                                            <td>
                                                                {refuel.isFullTank ?
                                                                    <Badge bg="success">Да</Badge> :
                                                                    <Badge bg="secondary">Нет</Badge>
                                                                }
                                                            </td>
                                                            <td>
                                                                <Button
                                                                    variant="outline-secondary"
                                                                    size="sm"
                                                                    className="me-2"
                                                                    onClick={() => {
                                                                        setSelectedRefuel(refuel);
                                                                        setShowRefuelModal(true);
                                                                    }}
                                                                >
                                                                    <Pencil />
                                                                </Button>
                                                                <Button
                                                                    variant="outline-danger"
                                                                    size="sm"
                                                                    onClick={() => handleDeleteRefuel(refuel.id)}
                                                                >
                                                                    <Trash />
                                                                </Button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </Table>
                                        </>
                                    )}
                                </div>
                            </Tab>

                            <Tab eventKey="maintenances" title={<><Wrench className="me-2" />ТО и ремонты</>}>
                                <div className="mt-4">
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <h5>История обслуживания</h5>
                                        <Button
                                            variant="primary"
                                            size="sm"
                                            onClick={() => {
                                                setSelectedMaintenance(null);
                                                setShowMaintenanceModal(true);
                                            }}
                                        >
                                            <PlusCircle className="me-2" /> Добавить запись
                                        </Button>
                                    </div>

                                    <Row className="mb-3">
                                        <Col md={3}>
                                            <Form.Group>
                                                <Form.Label>Дата с</Form.Label>
                                                <Form.Control
                                                    type="date"
                                                    value={maintenanceFilter.startDate}
                                                    onChange={(e) => setMaintenanceFilter({...maintenanceFilter, startDate: e.target.value})}
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col md={3}>
                                            <Form.Group>
                                                <Form.Label>Дата по</Form.Label>
                                                <Form.Control
                                                    type="date"
                                                    value={maintenanceFilter.endDate}
                                                    onChange={(e) => setMaintenanceFilter({...maintenanceFilter, endDate: e.target.value})}
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col md={3}>
                                            <Form.Group>
                                                <Form.Label>Тип работ</Form.Label>
                                                <Form.Select
                                                    value={maintenanceFilter.type}
                                                    onChange={(e) => setMaintenanceFilter({...maintenanceFilter, type: e.target.value})}
                                                >
                                                    <option value="">Все типы</option>
                                                    {Object.entries(maintenanceTypes).map(([key, label]) => (
                                                        <option key={key} value={key}>{label}</option>
                                                    ))}
                                                </Form.Select>
                                            </Form.Group>
                                        </Col>
                                        <Col md={3} className="d-flex align-items-end">
                                            <Button
                                                variant="outline-secondary"
                                                onClick={resetMaintenanceFilter}
                                            >
                                                Сбросить
                                            </Button>
                                        </Col>
                                    </Row>

                                    {maintenances.length === 0 ? (
                                        <Alert variant="primary" className="mb-0">
                                            Нет записей о ТО и ремонтах
                                        </Alert>
                                    ) : (
                                        <>
                                            <p className="text-muted">
                                                Всего: {maintenances.length} записей
                                            </p>
                                            <Table striped hover responsive>
                                                <thead>
                                                    <tr>
                                                        <th>Дата</th>
                                                        <th>Пробег</th>
                                                        <th>Тип</th>
                                                        <th>Описание</th>
                                                        <th>Стоимость</th>
                                                        <th>Сервис</th>
                                                        <th>Действия</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {maintenances.map(maintenance => (
                                                        <tr key={maintenance.id}>
                                                            <td>{new Date(maintenance.date).toLocaleDateString()}</td>
                                                            <td>{maintenance.mileage} км</td>
                                                            <td>
                                                                <Badge bg="info">
                                                                    {maintenanceTypes[maintenance.type] || maintenance.type}
                                                                </Badge>
                                                            </td>
                                                            <td>{maintenance.description}</td>
                                                            <td><strong>{maintenance.cost} ₽</strong></td>
                                                            <td>{maintenance.serviceCenter || '—'}</td>
                                                            <td>
                                                                <Button
                                                                    variant="outline-secondary"
                                                                    size="sm"
                                                                    className="me-2"
                                                                    onClick={() => {
                                                                        setSelectedMaintenance(maintenance);
                                                                        setShowMaintenanceModal(true);
                                                                    }}
                                                                >
                                                                    <Pencil />
                                                                </Button>
                                                                <Button
                                                                    variant="outline-danger"
                                                                    size="sm"
                                                                    onClick={() => handleDeleteMaintenance(maintenance.id)}
                                                                >
                                                                    <Trash />
                                                                </Button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </Table>
                                        </>
                                    )}
                                </div>
                            </Tab>

                            <Tab eventKey="insurances" title={<><Shield className="me-2" />Страховки</>}>
                                <div className="mt-4">
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <h5>Страховки</h5>
                                        <Button
                                            variant="primary"
                                            size="sm"
                                            onClick={() => {
                                                setSelectedInsurance(null);
                                                setShowInsuranceModal(true);
                                            }}
                                        >
                                            <PlusCircle className="me-2" /> Добавить страховку
                                        </Button>
                                    </div>

                                    <Row className="mb-3">
                                        <Col md={4}>
                                            <Form.Group>
                                                <Form.Label>Тип страховки</Form.Label>
                                                <Form.Select
                                                    value={insuranceFilter.type}
                                                    onChange={(e) => setInsuranceFilter({...insuranceFilter, type: e.target.value})}
                                                >
                                                    <option value="">Все типы</option>
                                                    <option value="OSAGO">ОСАГО</option>
                                                    <option value="CASCO">КАСКО</option>
                                                </Form.Select>
                                            </Form.Group>
                                        </Col>
                                        <Col md={4}>
                                            <Form.Group className="mt-4">
                                                <Form.Check
                                                    type="checkbox"
                                                    label="Только активные"
                                                    checked={insuranceFilter.active}
                                                    onChange={(e) => setInsuranceFilter({...insuranceFilter, active: e.target.checked})}
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col md={4} className="d-flex align-items-end">
                                            <Button
                                                variant="outline-secondary"
                                                onClick={resetInsuranceFilter}
                                            >
                                                Сбросить
                                            </Button>
                                        </Col>
                                    </Row>

                                    {insurances.length === 0 ? (
                                        <Alert variant="primary" className="mb-0">
                                            Нет записей о страховках
                                        </Alert>
                                    ) : (
                                        <>
                                            <p className="text-muted">
                                                Всего: {insurances.length} записей
                                            </p>
                                            <Table striped hover responsive>
                                                <thead>
                                                    <tr>
                                                        <th>Номер полиса</th>
                                                        <th>Тип</th>
                                                        <th>Дата начала</th>
                                                        <th>Дата окончания</th>
                                                        <th>Стоимость</th>
                                                        <th>Компания</th>
                                                        <th>Статус</th>
                                                        <th>Действия</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {insurances.map(insurance => (
                                                        <tr key={insurance.id}>
                                                            <td>{insurance.policyNumber}</td>
                                                            <td>
                                                                <Badge bg={insurance.type === 'OSAGO' ? 'primary' : 'warning'}>
                                                                    {insuranceTypes[insurance.type] || insurance.type}
                                                                </Badge>
                                                            </td>
                                                            <td>{new Date(insurance.startDate).toLocaleDateString()}</td>
                                                            <td>{new Date(insurance.endDate).toLocaleDateString()}</td>
                                                            <td><strong>{insurance.cost} ₽</strong></td>
                                                            <td>{insurance.company || '—'}</td>
                                                            <td>
                                                                <Badge bg={insurance.isActive ? "success" : "danger"}>
                                                                    {insurance.status}
                                                                </Badge>
                                                            </td>
                                                            <td>
                                                                <Button
                                                                    variant="outline-secondary"
                                                                    size="sm"
                                                                    className="me-2"
                                                                    onClick={() => {
                                                                        setSelectedInsurance(insurance);
                                                                        setShowInsuranceModal(true);
                                                                    }}
                                                                >
                                                                    <Pencil />
                                                                </Button>
                                                                <Button
                                                                    variant="outline-danger"
                                                                    size="sm"
                                                                    onClick={() => handleDeleteInsurance(insurance.id)}
                                                                >
                                                                    <Trash />
                                                                </Button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </Table>
                                        </>
                                    )}
                                </div>
                            </Tab>

                            <Tab eventKey="taxes" title={<><FileText className="me-2" />Налоги</>}>
                                <div className="mt-4">
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <h5>Налоги</h5>
                                        <Button
                                            variant="primary"
                                            size="sm"
                                            onClick={() => {
                                                setSelectedTax(null);
                                                setShowTaxModal(true);
                                            }}
                                        >
                                            <PlusCircle className="me-2" /> Добавить налог
                                        </Button>
                                    </div>

                                    <Row className="mb-3">
                                        <Col md={3}>
                                            <Form.Group>
                                                <Form.Label>Год</Form.Label>
                                                <Form.Control
                                                    type="number"
                                                    placeholder="Год"
                                                    value={taxFilter.year}
                                                    onChange={(e) => setTaxFilter({...taxFilter, year: e.target.value})}
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col md={3}>
                                            <Form.Group>
                                                <Form.Label>Дата оплаты с</Form.Label>
                                                <Form.Control
                                                    type="date"
                                                    value={taxFilter.startDate}
                                                    onChange={(e) => setTaxFilter({...taxFilter, startDate: e.target.value})}
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col md={3}>
                                            <Form.Group>
                                                <Form.Label>Дата оплаты по</Form.Label>
                                                <Form.Control
                                                    type="date"
                                                    value={taxFilter.endDate}
                                                    onChange={(e) => setTaxFilter({...taxFilter, endDate: e.target.value})}
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col md={3} className="d-flex align-items-end">
                                            <Button
                                                variant="outline-secondary"
                                                onClick={resetTaxFilter}
                                            >
                                                Сбросить
                                            </Button>
                                        </Col>
                                    </Row>

                                    {taxes.length === 0 ? (
                                        <Alert variant="primary" className="mb-0">
                                            Нет записей о налогах
                                        </Alert>
                                    ) : (
                                        <>
                                            <p className="text-muted">
                                                Всего: {taxes.length} записей
                                            </p>
                                            <Table striped hover responsive>
                                                <thead>
                                                    <tr>
                                                        <th>Год</th>
                                                        <th>Дата оплаты</th>
                                                        <th>Сумма</th>
                                                        <th>Примечания</th>
                                                        <th>Действия</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {taxes.map(tax => (
                                                        <tr key={tax.id}>
                                                            <td><strong>{tax.year}</strong></td>
                                                            <td>{new Date(tax.paymentDate).toLocaleDateString()}</td>
                                                            <td><strong>{tax.amount} ₽</strong></td>
                                                            <td>{tax.notes || '—'}</td>
                                                            <td>
                                                                <Button
                                                                    variant="outline-secondary"
                                                                    size="sm"
                                                                    className="me-2"
                                                                    onClick={() => {
                                                                        setSelectedTax(tax);
                                                                        setShowTaxModal(true);
                                                                    }}
                                                                >
                                                                    <Pencil />
                                                                </Button>
                                                                <Button
                                                                    variant="outline-danger"
                                                                    size="sm"
                                                                    onClick={() => handleDeleteTax(tax.id)}
                                                                >
                                                                    <Trash />
                                                                </Button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </Table>
                                        </>
                                    )}
                                </div>
                            </Tab>
                        </Tabs>
                    </div>
                </Card.Body>
            </Card>

            <RefuelModal
                show={showRefuelModal}
                onHide={() => {
                    setShowRefuelModal(false);
                    setSelectedRefuel(null);
                }}
                refuel={selectedRefuel}
                carId={parseInt(id)}
                onSave={handleSaveRefuel}
            />

            <MaintenanceModal
                show={showMaintenanceModal}
                onHide={() => {
                    setShowMaintenanceModal(false);
                    setSelectedMaintenance(null);
                }}
                maintenance={selectedMaintenance}
                carId={parseInt(id)}
                onSave={handleSaveMaintenance}
            />

            <InsuranceModal
                show={showInsuranceModal}
                onHide={() => {
                    setShowInsuranceModal(false);
                    setSelectedInsurance(null);
                }}
                insurance={selectedInsurance}
                carId={parseInt(id)}
                onSave={handleSaveInsurance}
            />

            <TaxModal
                show={showTaxModal}
                onHide={() => {
                    setShowTaxModal(false);
                    setSelectedTax(null);
                }}
                tax={selectedTax}
                carId={parseInt(id)}
                onSave={handleSaveTax}
            />
        </Container>
    );
};

export default CarDetailPage;
