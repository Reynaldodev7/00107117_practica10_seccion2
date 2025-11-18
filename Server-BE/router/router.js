import express from "express";

// imports de módulos para validaciones
import { verifyToken } from "../utils/middleware/index.js";

// Módulos controladores importados
import { SingIn } from "../controllers/signin.js";
import { SingUp } from "../controllers/signup.js";
import { displayHome } from "../controllers/displayHome.js";
import { getUserById, getUsers, getUsersDesc } from "../controllers/getUsers.js";
import { updateUser } from "../controllers/updateUser.js";
import { deleteUser } from "../controllers/deleteUser.js";
import { getCustomers } from "../controllers/customer.js";
import { registerSale } from "../controllers/registerSale.js";
import { getSales } from "../controllers/sales.js";
import { searchCustomer } from "../controllers/searchConsumer.js";
import { getSalesReport } from "../controllers/salesReport.js";

// creación del enrutador 
const router = express.Router();

// Routes
router.get("/", displayHome);
router.post("/signin", SingIn);
router.post("/signup", SingUp);
router.get("/users", verifyToken, getUsers);
router.get("/users/:id", verifyToken, getUserById);
router.put("/users/:id", verifyToken, updateUser);
router.delete('/users/:id', verifyToken, deleteUser);
router.get("/customers", verifyToken, getCustomers);
router.post("/sales", verifyToken, registerSale);
router.get("/sales", verifyToken, getSales);
router.get("/customers/search", verifyToken, searchCustomer);
router.get("/sales/report", verifyToken, getSalesReport);

export default router;