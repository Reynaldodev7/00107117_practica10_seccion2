import { db } from "../data/connection.js";

export const registerSale = async (req, res) => {
    const { id_customer, amount } = req.body;

    if (!id_customer || amount === undefined || amount === null) {
        return res.status(400).json({ 
            success: false, 
            message: "Faltan datos: id_customer y amount son requeridos." 
        });
    }

    const checkCustomerQuery = "SELECT id FROM customers WHERE id = $1";
    
    db.query(checkCustomerQuery, [id_customer], (error, results) => {
        if (error) {
            console.error("Error al validar cliente:", error);
            return res.status(500).json({ 
                success: false, 
                message: "Error interno al verificar cliente." 
            });
        }

        if (results.rows.length === 0) {
            return res.status(404).json({ 
                success: false, 
                message: `Cliente con ID ${id_customer} no encontrado.` 
            });
        }


        const insertSaleQuery = "INSERT INTO sales (id_customer, amount, created_at) VALUES ($1, $2, NOW()) RETURNING *";
        
        const numericAmount = parseFloat(amount); 

        db.query(insertSaleQuery, [id_customer, numericAmount], (insertError, insertResults) => {
            if (insertError) {
                console.error("Error al registrar venta:", insertError);
                return res.status(500).json({ 
                    success: false, 
                    message: "Error interno al registrar la venta." 
                });
            }

            return res.status(201).json({
                success: true,
                message: "Venta registrada con éxito.",
                data: insertResults.rows[0]
            });
        });
    });
};