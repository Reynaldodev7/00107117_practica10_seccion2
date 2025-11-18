import { db } from "../data/connection.js";

export const getSalesReport = async (req, res) => {
    const query = `
        SELECT 
            c.name AS customer_name, 
            SUM(s.amount) AS total_sales
        FROM sales s
        JOIN customers c ON s.id_customer = c.id
        GROUP BY c.name;
    `; 

    db.query(query, (error, results) => {
        if (error) {
            console.error("Consulta de reporte de ventas errónea:", error);
            return res.status(500).json({ 
                success: false, 
                message: "Error al generar el reporte de ventas por cliente.", 
                error: error.message 
            });
        }

        const reportData = results.rows;

        return res.status(200).json({
            success: true,
            totalRecords: reportData.length,
            data: reportData,
        });
    });
};