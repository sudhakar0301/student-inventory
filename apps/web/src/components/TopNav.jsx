import { NavLink } from 'react-router-dom';

const links = [
    { to: '/', label: 'Home' },
    { to: '/catalog', label: 'Products' },
    { to: '/customer', label: 'Customer' },
    { to: '/students', label: 'Students' },
    { to: '/cart', label: 'Cart' },
    { to: '/admin', label: 'Admin' },
    { to: '/management', label: 'Management' },
    { to: '/vendor', label: 'Vendor' },
    { to: '/inhouse', label: 'In-House Orders' },
    { to: '/reports', label: 'Reports' },
    { to: '/security', label: 'Security' },
];

export default function TopNav() {
    return (
        <header className="top-nav">
            <h1>Student Commerce</h1>
            <nav>
                {links.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        className={({ isActive }) => (isActive ? 'active' : '')}
                    >
                        {link.label}
                    </NavLink>
                ))}
            </nav>
        </header>
    );
}
