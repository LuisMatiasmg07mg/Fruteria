import React from 'react';

export default function Footer() {
    return (
        <footer style={{
            background: 'var(--color-primary)',
            color: 'white',
            padding: '40px 0',
            marginTop: 'auto',
            textAlign: 'center'
        }}>
            <div className="container">
                <h3 style={{ color: 'white', marginBottom: '10px' }}>La Frutería</h3>
                <p style={{ opacity: 0.8 }}>© 2026 Calidad y Frescura garantizada. Creada por LMMG.</p>
            </div>
        </footer>
    );
}
