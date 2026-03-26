import React from 'react';
import { Construction } from 'lucide-react';

export default function ComingSoonView({ title = "Feature Coming Soon" }) {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '60vh',
            textAlign: 'center',
            color: '#64748b'
        }}>
            <div style={{
                backgroundColor: '#e2e8f0',
                padding: '24px',
                borderRadius: '50%',
                marginBottom: '24px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
            }}>
                <Construction size={64} color="#0f2a6b" />
            </div>
            <h2 style={{ fontSize: '26px', fontWeight: '700', color: '#0f2a6b', marginBottom: '12px' }}>
                {title}
            </h2>
            <p style={{ fontSize: '15px', maxWidth: '400px', lineHeight: '1.6' }}>
                Our engineering team is actively building this module. We will deploy it in an upcoming release!
            </p>
        </div>
    );
}
