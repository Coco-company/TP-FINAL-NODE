import jwt from "jsonwebtoken";

export const autenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;

    const prefix = "Bearer ";

    if(!authHeader || !authHeader.startsWith(prefix)){
        // Si no hay header ó no empieza con "Bearer "
        return res.status(401).send("No autorizado Fallo de encabezado");
    }

    const token = authHeader.slice(prefix.length);

    try { // Probamos la verificación
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next(); // Damos continuidad desde el middleware
    } catch (error) {
        return res.status(403).send("No autorizado Fallo de verificación");
    }
}
