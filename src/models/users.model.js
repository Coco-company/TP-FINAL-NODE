import { readCatalog, writeCatalog } from './catalog.js';  //Funciones auxiliares?
//import { getHighId } from "../../src/auxiliares.js"; //mod func auxiliar
import { collection, addDoc, getDoc, getDocs, doc, updateDoc, setDoc, deleteDoc, query } from 'firebase/firestore';
import { db } from "../config/firebase.js"
import { snapshot } from 'node:test';

const productsCollection = collection(db, "products");

export const findAll = async (categoryId) => {
    //const { products } = await readCatalog();

    /*/ EJEMPLO, CONSULTAR EXISTENCIA DE UNA COLECCION
    const usersRef = collection(db, "users");
    const snapshot = await getDocsFromServer(query(usersRef, limits(1)));
    console.log(snapshot.empty ? "No hay usuarios" : "Hay usuarios");
    //----*/

    const productsSnapshot = await getDocs(productsCollection);
    const products = productsSnapshot.docs.map(doc => ({id: doc.id, ...doc.data()}));

    console.log(productsSnapshot.empty ? "No hay productos" : "hay productos");

    if(!categoryId){    //no entriendo la utilidad de categoryId
        return products; //No esta (Convertido a string)
    }

    return products.filter((prod) => prod.categoryId === parseInt(categoryId));
}

export const findById = async (id) => {

    const docRef = doc(productsCollection, id);
    const docSnap = await getDoc(docRef);

    if(!docSnap.exists()) { return null; };

    return {id: docSnap.id, ...docSnap.data() };
};

// Guardar producto en el JSON
export const create = async( {name, price, categoryId} ) => {

    const productRef = await addDoc(productsCollection,{
        name,
        price,
        categoryId
    });

    return { id: productRef.id, name, price, categoryId };
};

export const update = async (id, { name, price, categoryId }) => {
    
    const docRef = doc(productsCollection, id);
    const docSnap = await getDoc(docRef);

    if(!docSnap.exists()) { return null; };
    
    //opc PATCH
    //await setDoc(docRef, { name, price, categoryId }, { merge: true });
    
    //opc PUT
    await updateDoc(docRef, { name, price, categoryId });

    return { id: docSnap.id, name, price, categoryId };
}

// Metodo Eliminar producto x ID
export const remove = async (id) => {

    const docRef = doc(productsCollection, id);
    const docSnap = await getDoc(docRef);
    
    if(!docSnap.exists()) { return null; };

    await deleteDoc(docRef);

    return { id: docSnap.id, ...docSnap.data() }

};