import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchCustomers } from '../utils/api'; 
import '../styles/Customers.css'; 

const CustomerList = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    const [searchParams] = useSearchParams(); 
    const codeFromURL = searchParams.get('code');
    // 

    useEffect(() => {
        const loadCustomers = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await fetchCustomers(codeFromURL || ''); 
                setCustomers(data);
            } catch (err) {
                setError("Error al cargar clientes. Asegúrate de estar autenticado.");
            } finally {
                setLoading(false);
            }
        };

        loadCustomers();
    }, [codeFromURL]); 

    const searchStatusMessage = codeFromURL 
        ? `Resultados para el código: "${codeFromURL}"` 
        : `Listado completo de clientes`;
    
    return (
        <div className="customers-view">
            <h2>🔍 Búsqueda y Listado de Clientes ({customers.length})</h2>
            <p style={{marginBottom: '20px', color: '#bdc3c7'}}>{searchStatusMessage}</p>


            {loading && <p>Cargando...</p>}
            {error && <p className="login-error">{error}</p>}
            {customers.length === 0 && !loading && (
                <p className="no-data-message">
                    No se encontraron clientes. 
                    {codeFromURL && <span> (Código: {codeFromURL})</span>}
                </p>
            )}

            {customers.length > 0 && (
                <div className="customers-table-container">
                    <table className="customers-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Dirección</th>
                                <th>Teléfono</th>
                                <th>Código</th>
                            </tr>
                        </thead>
                        <tbody>
                            {customers.map((customer) => (
                                <tr key={customer.id}>
                                    <td>{customer.id}</td>
                                    <td>{customer.name}</td>
                                    <td>{customer.address}</td>
                                    <td>{customer.phone}</td>
                                    <td>{customer.code}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default CustomerList;