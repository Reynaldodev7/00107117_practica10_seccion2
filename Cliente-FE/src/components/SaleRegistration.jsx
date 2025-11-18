import React, { useState } from 'react';
import { registerSale } from '../utils/api';
import '../styles/Login.css';

const SaleRegistration = () => {
    const [formData, setFormData] = useState({
        id_customer: '',
        amount: '',
    });
    const [message, setMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsSuccess(false);

        if (!formData.id_customer || !formData.amount) {
            setMessage("Debe completar todos los campos.");
            setIsSuccess(false);
            return;
        }

        try {
            const response = await registerSale(formData);
            setMessage(response.message);
            setIsSuccess(true);
            
            setFormData({ id_customer: '', amount: '' }); 

        } catch (error) {
            console.error("Error al registrar venta:", error);
            const errorMessage = error.response?.data?.message || "Error al conectar o datos inválidos.";
            setMessage(errorMessage);
            setIsSuccess(false);
        }
    };

    const messageClass = isSuccess ? "login-success" : "login-error";

    return (
        <div className="login-container">
            <form onSubmit={handleSubmit} className="login-card">
                <h2 className="login-title">💸 Registrar Nueva Venta</h2>

                <input
                    type="number"
                    name="id_customer"
                    placeholder="ID del Cliente (ej. 1)"
                    className="login-input"
                    value={formData.id_customer}
                    onChange={handleChange}
                    required
                />
                
                <input
                    type="number"
                    name="amount"
                    placeholder="Monto de la Venta"
                    className="login-input"
                    value={formData.amount}
                    onChange={handleChange}
                    step="0.01"
                    required
                />
                
                <button type="submit" className="login-button">
                    Registrar Venta
                </button>
                
                {message && <p className={messageClass}>{message}</p>}

            </form>
        </div>
    );
};

export default SaleRegistration;