import { create, findByEmail } from "../models/users.model.js";
import bcrypt from "bcryptjs";

export const register = async (req, res) => {
    const { email, password } = req.body || { }; 
    // Para que "req.body" funcione aqui, tiene que estar...
    // ...habilitado el middleware: app.use(express.json());
    // (Reemplaza al body parser)

    if(typeof email !=="string" ||
        !email.trim() ||
        typeof password !=="string" ||
        !password
     ){
        return res.status(400).send("Falta Email y/o Password");
    }

    const existingUser = await findByEmail(email);

    if(existingUser){
        return res.status(400).send("Email ya registrado");
    }


    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await create({ email, password: hashedPassword } );

    res.status(201).send(user);
}

export const login = (req,res) => {
    res.send('Login route');
}

export const logout = (req,res) => {
    res.send('Logout route');
}