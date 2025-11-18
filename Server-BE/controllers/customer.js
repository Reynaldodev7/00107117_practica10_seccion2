import { db } from "../data/connection.js";

export const getCustomers = async (req, res) => {

    const query = "SELECT * FROM customers"; 

    db.query(query, [], (error, results) => {

        const customers = results.rows;

        return res.status(200).json({
            success: true,
            totalCustomers: customers.length,
            data: customers,
        });
    });
};