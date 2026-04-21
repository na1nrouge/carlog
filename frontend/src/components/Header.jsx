import { NavLink, Link } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "../api/axios.js";
import { Button, Nav } from "react-bootstrap";

const Header = ({ isAuthenticated, setIsAuthenticated }) => {

    const handleLogout = () => {
        axios.post("/auth/logout")
            .then((response) => {
                setIsAuthenticated(false);
                localStorage.removeItem("token");
                toast.success(response.data.message);
            }).catch((error) => {
                console.log(error);
            });
    };

    return (
        <Nav className="navbar navbar-dark bg-dark pt-3 pb-3 ps-2 pe-2 border-bottom">
            <div className="container-fluid d-flex justify-content-between align-items-center">
                <NavLink to="/" style={{textDecoration: 'none'}}>
                    <span className="navbar-brand fs-4 fw-bold">CarLog</span>
                </NavLink>
                {isAuthenticated && (
                    <ul className="navbar-nav flex-row mx-auto">
                        <li className="nav-item px-2">
                            <Link to="/"
                                     className={({isActive}) =>
                                         "nav-link" + (isActive ? " active" : "")
                                     }
                            >Мои машины</Link>
                        </li>
                        <li className="nav-item px-2">
                            <Link to="/profile"
                                     className={({isActive}) =>
                                         "nav-link" + (isActive ? " active" : "")
                                     }
                            >Профиль</Link>
                        </li>
                    </ul>
                )}
                {isAuthenticated ? (
                    <Button variant="outline-light" onClick={handleLogout}>
                        Выйти
                    </Button>
                ) : (
                    <NavLink to="/login">
                        <Button variant="outline-light">Войти</Button>
                    </NavLink>
                )}
            </div>
        </Nav>
    );
};

export default Header;
