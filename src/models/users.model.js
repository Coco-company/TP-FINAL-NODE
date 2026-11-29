import { db } from "../config/firebase.js"
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';

const usersCollection = collection(db, "users");

// Revisamos que el email no esté repetido
export const findByEmail = async (email) => {
    const querySnapshot = await getDocs(query(usersCollection, where("email","==", email)));
    if (querySnapshot.empty) return null;
    const userDoc = querySnapshot.docs[0];
    return { id: userDoc.id, ...userDoc.data() };
}

export const create = async ({ email, password }) => {

    const userRef = await addDoc(usersCollection,{ email, password });

    // Tomo el Id del resultado de "addDoc"
    return { id: userRef.id, email, password } // Nunca voy a retornar el pass al usuario
};

