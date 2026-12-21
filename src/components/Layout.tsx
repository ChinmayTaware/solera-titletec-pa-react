import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import { logoutApi } from '../services/authService';
import type { RootState } from '../app/store';

const links = [
    ['/', 'Dashboard'],
    ['/transactions', 'Transactions'],
    ['/inventory', 'Inventory'],
    ['/billing', 'Billing'],
    ['/documents', 'Documents'],
    ['/reports', 'Reports'],
    ['/accounts', 'Account'],
    ['/admin', 'Admin'],
    ['/configuration', 'Configuration'],
    ['/users', 'User'],
];

export default function Layout() {
    const user = useSelector((s: RootState) => s.auth.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    async function onLogout() {
        await logoutApi();
        dispatch(logout());
        navigate('/login', { replace: true });
    }

    return (
        <div className="shell">
            <aside>
                <h1>Solera</h1>
                <p>TitleTec Pennsylvania</p>
                <nav>
                    {links.map(([to, label]) => (
                        <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
                    ))}
                </nav>
            </aside>
            <main>
                <header>
                    <strong>Titling Portal</strong>
                    <span>
                        {user ? `${user.name} (${user.role})` : ''}
                        <button className="logoutBtn" onClick={onLogout}>Logout</button>
                    </span>
                </header>
                <Outlet />
            </main>
        </div>
    );
}