import React, { useState, useEffect } from 'react';
import { fetchSalesReport } from '../utils/api'; 
import '../styles/customers.css';

const SalesReport = () => {
    const [report, setReport] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadReport = async () => {
            try {
                const data = await fetchSalesReport(); 
                setReport(data);
            } catch (err) {
                console.error("Error al cargar el reporte:", err);
                setError("No se pudo cargar el reporte. Revise la conexión y el token.");
            } finally {
                setLoading(false);
            }
        };

        loadReport();
    }, []); 

    if (loading) return <div className="customers-view"><p>Cargando reporte de ventas...</p></div>;
    if (error) return <div className="customers-view"><p className="login-error">Error: {error}</p></div>;
    if (report.length === 0) return <div className="customers-view"><p className="no-data-message">No hay datos de ventas para generar el reporte.</p></div>;

    return (
        <div className="customers-view">
            <h2>📈 Reporte de Ventas por Cliente ({report.length})</h2>
            <p style={{marginBottom: '20px', color: '#bdc3c7'}}>Suma total de ventas agrupada por cliente.</p>
            
            <div className="customers-table-container">
                <table className="customers-table">
                    <thead>
                        <tr>
                            <th>Cliente</th>
                            <th>Total Ventas</th>
                        </tr>
                    </thead>
                    <tbody>
                        {report.map((item, index) => (
                            <tr key={index}>
                                <td>{item.customer_name}</td>
                                <td>${parseFloat(item.total_sales).toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SalesReport;