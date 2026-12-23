import HorsePhoto from "../components/HorsePhoto";
import { useEffect, useState } from "react";
import api from "../services/api";

import "../styles/Dashboard.css";
import SummaryCard from "../components/SummaryCard";

import { GiHorseHead } from "react-icons/gi";
import { FaUserTie, FaClipboardList } from "react-icons/fa";

import Header from "../components/Header";
import { FaSearch } from "react-icons/fa";

import Navigation from "../components/Navigation";

function Dashboard() {
    const [horses, setHorses] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const filteredHorses = horses.filter((horse) =>
        horse.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredTasks = tasks.filter((task) =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredEmployees = employees.filter((employee) =>
        employee.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const token = localStorage.getItem("access_token");

                const headers = {
                
                    Authorization: `Bearer ${token}`,
                };

                const [horsesResponse, employeesResponse, tasksResponse] =
                    await Promise.all([
                        api.get("/horses", { headers }),
                        api.get("/employees", { headers }),
                        api.get("/tasks", { headers }),
                    ]);

                setHorses(horsesResponse.data);
                setEmployees(employeesResponse.data);
                setTasks(tasksResponse.data);
            } catch (error) {
                console.error(error.response?.data || error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return <p>Loading dashboard...</p>;
    }

    return (
        <div className="dashboard">
            <Header />

            <Navigation />

            <section className="estate-hero">
                <div className="estate-copy"><span>THE STABLE OPS EXPERIENCE</span><h1>Your stable, simplified.</h1><p>Exceptional care. Seamless operations.</p></div>
                <div className="estate-art" aria-hidden="true"><svg viewBox="0 0 360 160" fill="none"><path d="M0 120 Q90 60 180 110 T360 90 V160 H0Z" fill="#ffffff15"/><path d="M0 135 Q110 90 220 125 T360 110" stroke="#ffffff55" strokeWidth="2"/><path d="M160 118 V63 L226 20 L292 63 V118 M150 67 L226 15 L302 67 M210 118 V80 H242 V118 M174 76 H192 V94 H174Z M260 76 H278 V94 H260Z" stroke="#ffffffaa" strokeWidth="2"/><path d="M0 115 H145 M0 130 H145 M310 115 H360 M310 130 H360 M15 105 V145 M55 105 V145 M95 105 V145 M135 105 V145 M320 105 V145 M350 105 V145" stroke="#ffffff66" strokeWidth="2"/></svg></div>
            </section>
            <h2 className="section-title">Stable overview</h2>
            <div className="search-bar">
                <FaSearch className="search-icon" />

                <input
                    type="text"
                    placeholder="Search horses, employees, or tasks..."
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                />

            </div>

            <div className="cards">
                <SummaryCard
                    icon={<GiHorseHead />}
                    title="Horses"
                    number={filteredHorses.length}
                />

                <SummaryCard
                    icon={<FaUserTie />}
                    title="Employees"
                    number={filteredEmployees.length}
                />

                <SummaryCard
                    icon={<FaClipboardList />}
                    title="Tasks"
                    number={filteredTasks.length}
                />
            </div>

            <div className="card equine-roster">
                <div className="section-heading"><h2>Your horses</h2><a href="/horses">View all →</a></div>

                {filteredHorses.length === 0 ? (
                    <p>No horses found.</p>
                ) : (
                    <ul>
                        {filteredHorses.map((horse) => (
                            <li key={horse.id}>
                                <HorsePhoto horse={horse} /><div><strong>{horse.name}</strong><span>{horse.breed}</span></div>
                            </li>
                        ))}
                    </ul>
                    )}
            </div>

            <div className="card">
                <div className="section-heading"><h2>Recent tasks</h2><a href="/tasks">View all →</a></div>

                {filteredTasks.length === 0 ? (
                    <p>No matching tasks found.</p>
                ) : (
                    <ul>
                        {filteredTasks.slice(0, 5).map((task) => (
                            <li key={task.id}>
                                <strong>{task.title}</strong>
                                <br />
                                <span>{task.status}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default Dashboard;