import { db } from "../data/connection.js";

export const searchCustomer = async (req, res) => {

    const { code } = req.query; 

    if (!code) {
        return res.status(400).json({ 
            success: false, 
            message: "El parámetro 'code' es requerido para la búsqueda." 
        });
    }

    const query = "SELECT * FROM customers WHERE code = $1";
    
    db.query(query, [code], (error, results) => {
        if (error) {
            console.error("Error en la búsqueda por código:", error);
            return res.status(500).json({ 
                success: false, 
                message: "Error interno al realizar la búsqueda de cliente.", 
                error: error.message 
            });
        }

        const customers = results.rows;

        return res.status(200).json({
            success: true,
            totalCustomers: customers.length,
            data: customers,
        });
    });
};