import { useEffect, useState } from 'react';
import { apiGet } from '../services/api';

const roles = [
    'Customer',
    'Student',
    'Vendor',
    'Management User',
    'Administrator',
    'Super Administrator',
];

export default function SecurityPage() {
    const [auditLogs, setAuditLogs] = useState([]);

    useEffect(() => {
        apiGet('/api/v1/security/audit-logs').then(setAuditLogs).catch(console.error);
    }, []);

    return (
        <section className="gold-theme page">
            <h2>Security and Compliance</h2>
            <div className="grid-3">
                <article className="card">
                    <h3>Access Control</h3>
                    <p>Role-based access is enforced by route and module permissions.</p>
                </article>
                <article className="card">
                    <h3>Authentication</h3>
                    <p>Email/OTP flow and token-based API access.</p>
                </article>
                <article className="card">
                    <h3>Payment Compliance</h3>
                    <p>Payment method abstraction ready for secure gateway integration.</p>
                </article>
            </div>

            <article className="card top-gap">
                <h3>Supported Roles</h3>
                <div className="pill-row">
                    {roles.map((role) => (
                        <span className="pill" key={role}>{role}</span>
                    ))}
                </div>
                <p>Data encryption, audit logging, and activity tracking are represented in this demo scaffold.</p>
            </article>

            <article className="card top-gap">
                <h3>Audit Logs</h3>
                {auditLogs.map((log) => (
                    <p key={log.id}>{log.timestamp} | {log.actor} | {log.action}</p>
                ))}
            </article>
        </section>
    );
}
