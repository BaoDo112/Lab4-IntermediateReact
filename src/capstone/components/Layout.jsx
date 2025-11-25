import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, User } from 'lucide-react';

export function Layout() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/capstone/login');
    };

    return (
        <div className="layout-container">
            <aside className="sidebar">
                <div className="sidebar-header">
                    <h1>BlogDash</h1>
                </div>
                <nav className="sidebar-nav">
                    <Link to="/capstone/dashboard" className="nav-link">
                        <LayoutDashboard size={20} />
                        <span>Dashboard</span>
                    </Link>
                    <div className="nav-section-title">Account</div>
                    <button onClick={handleLogout} className="nav-link logout-btn">
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </nav>
                <div className="sidebar-footer">
                    <div className="user-info">
                        <div className="user-avatar">
                            <User size={16} />
                        </div>
                        <div className="user-details">
                            <p className="user-name">Student User</p>
                            <p className="user-email">student@example.com</p>
                        </div>
                    </div>
                </div>
            </aside>

            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
}
