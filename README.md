# ********************************************************************************
# Rutas FRONTEND
# ********************************************************************************

# Login para obtener el bearer token 

# Ruta login

http://localhost:5173

# Credenciales

Correo: rrsantos@uca.edu.sv
Contraseña: PW_DONE

# Ejercicio 2 - Obtener todos los customers

http://localhost:5173/customers

# Ejercicio 3 - Registrar una nueva venta con ID de cliente

http://localhost:5173/sales/new

# Ejercicio 4 - Mostrar todas las ventas con informacion del cliente

http://localhost:5173/sales

# Ejercicio 5 - Buscar cliente por codigo

http://localhost:5173/customers?code=CR003

# Ejercicio 6 - Reporte de ventas por cliente

http://localhost:5173/sales/report

# ********************************************************************************
# Endpoits Backend
# ********************************************************************************

# Ruta para obtener token

POST - http://localhost:3010/api/signin

# Credenciales body / JSON

{
  "email": "rrsantos@uca.edu.sv",
  "password": "PW_DONE"
}

# Ejercicio 2 - Obtener todos los customers

Bearer token
    +
GET - http://localhost:3010/api/customers

# Ejercicio 3 - Registrar una nueva venta con ID de cliente

Bearer token
    +
POST - http://localhost:3010/api/sales

# Ejercicio 4 - Mostrar todas las ventas con informacion del cliente

Bearer token
    +
GET - http://localhost:3010/api/sales

# Ejercicio 5 - Buscar cliente por codigo

Bearer token
    +
GET - http://localhost:3010/api/customers/search

# Ejercicio 6 - Reporte de ventas por cliente

Bearer token
    +
GET - Bearer token
    +
GET - http://localhost:3010/api/customers/search
