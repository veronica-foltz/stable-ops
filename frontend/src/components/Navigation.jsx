import { NavLink } from "react-router-dom";

function Navigation() {
    return (
        <nav className="navigation">
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/horses">Horses</NavLink>
            <NavLink to="/employees">Employees</NavLink>
            <NavLink to="/tasks">Tasks</NavLink>
        </nav>
    );
}

export default Navigation;