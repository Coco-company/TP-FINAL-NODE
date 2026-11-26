import { readCatalog, writeCatalog } from "./models/catalog.js";

//Func AUX: Obtiene el id mas alto del catalogo
export const getHighId = async () => { // Eliminar durante impl de BD
    const { products } = await readCatalog();
    let idMax = 0;

    for (const product of products) {
        idMax = product.id > idMax ? product.id : idMax;
    }
   
    //* --Breve y Mejor--
    //* idMax = Math.max(0, ...products.map(p => p.id)) +1;
    return idMax+1;
}