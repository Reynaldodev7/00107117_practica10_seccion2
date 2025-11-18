import { db } from "../data/connection.js";

export const getSales = async (req, res) => {

    const query = `
        SELECT 
            s.id AS sale_id, 
            s.amount, 
            s.created_at, 
            c.name AS customer_name
        FROM sales s
        JOIN customers c ON s.id_customer = c.id;
    `; 

    db.query(query, (error, results) => {
        if (error) {
            console.error("Consulta JOIN de ventas errónea:", error);
            return res.status(500).json({ 
                success: false, 
                message: "Error al recuperar la lista de ventas con datos del cliente", 
                error: error.message 
            });
        }

        const sales = results.rows;

        return res.status(200).json({
            success: true,
            totalSales: sales.length,
            data: sales,
        });
    });
};