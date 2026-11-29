import { type } from "node:os";
import { create, findByEmail } from "../models/users.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    const { email, password } = req.body || { }; 
    // Para que "req.body" funcione aqui, tiene que estar...
    // ...habilitado el middleware: app.use(express.json());
    // (Reemplaza al body parser)

    // Para validación se puede utilizar "Express-validato" ó "zod"
    if(typeof email !=="string" ||
        !email.trim() ||
        typeof password !=="string" ||
        !password
     ){
        if (password.length < 6 ){
            return res.status(400).send("Password muy corta, por favor mayor a 6 caracteres.");    
        }
        return res.status(400).send("Falta Email y/o Password");
    }

    const existingUser = await findByEmail(email);

    if(existingUser){
        return res.status(400).send("Email ya registrado");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await create({ email, password: hashedPassword } );

    res.status(201).send({ id: user.id, email: user.email });
    // Nunca voy a retornar el pass al usuario
}

//---------------------------------------------------------
export const login = async (req,res) => {
    const { email, password } = req.body || { }; 
    
    if(typeof email !== "string" || !email.trim()){
        return res.status(400).send("Email vacío ó inválido");
    }

    const user = await findByEmail(email); // { id: user.id, ...user.data() } || null;

    if( !user || typeof password !== "string" || !password ){
        return res.status(400).send("Contraseña ó Email inválido");    
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid) {
        return res.status(400).send("Contraseña inválida");
    }

    //Token de validez
    const token = jwt.sign({ id: user.id, email: user.mail }, process.env.JWT_SECRET, { expiresIn: "1h"});

 

    res.status(201).send({ token });
    // Nunca voy a retornar el pass al usuario
}

//---------------------------------------------------------
export const logout = (req,res) => {
    res.send('Logout route');
}