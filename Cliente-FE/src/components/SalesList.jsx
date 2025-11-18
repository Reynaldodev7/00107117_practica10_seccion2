import React, { useState, useEffect } from 'react';
import { fetchSales } from '../utils/api'; 
import '../styles/customers.css';

const SalesList = () => {
    const [sales, setSales] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadSales = async () => {
            try {
                const data = await fetchSales(); 
                setSales(data);
            } catch (err) {
                console.error("Error al cargar ventas:", err);
                setError("No se pudo cargar la lista de ventas. ¿El servidor está corriendo?");
            } finally {
                setLoading(false);
            }
        };

        loadSales();
    }, []); 
    
    if (loading) {
        return <div className="customers-view"><p>Cargando listado de ventas...</p></div>;
    }

    if (error) {
        return <div className="customers-view"><p className="login-error">Error: {error}</p></div>;
    }

    if (sales.length === 0) {
        return <div className="customers-view"><p className="no-data-message">⚠️ No hay ventas registradas.</p></div>;
    }

    return (
        <div className="customers-view">
            <h2>🛒 Listado de Ventas ({sales.length})</h2>
            
            <div className="customers-table-container">
                <table className="customers-table">
                    <thead>
                        <tr>
                            <th>ID Venta</th>
                            <th>Cliente</th> 
                            <th>Monto</th>
                            <th>Fecha</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sales.map((sale) => (
                            <tr key={sale.sale_id}> 
                                <td>{sale.sale_id}</td>
                                <td>{sale.customer_name}</td>
                                <td>${parseFloat(sale.amount).toFixed(2)}</td> 
                                <td>{new Date(sale.created_at).toLocaleDateString()}</td> 
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SalesList;