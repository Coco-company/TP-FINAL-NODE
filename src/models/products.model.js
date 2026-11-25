import { readFile, writeFile } from 'fs/promises';
import path from 'path';

const dataURL = new URL("../../data/catalog.json", import.meta.url);

export const readCatalog = async () => {
    const catalogJSON = await readFile(dataURL, "utf-8");   //llamo datos
    //const catalog = JSON.parse(catalogJSON);                //Parseo
    //return catalog;                                         //Devuelvo
    return JSON.parse(catalogJSON);                //Parseo y devolucion
};

//Func AUX: Escribe el catalogo
const writeCatalog = async (catalog) => {
    const catalogJSON = JSON.stringify(catalog, null, 2);
    await writeFile(dataURL, catalogJSON, "utf-8");
};

//Func AUX: Obtiene el id mas alto del catalogo
const getHighId = async () => { // Eliminar durante impl de BD
    const { products } = await readCatalog();
    let idMax = 0;

    for (const product of products) {
        idMax = product.id > idMax ? product.id : idMax;
    }
   
    //* --Breve y Mejor--
    //* idMax = Math.max(0, ...products.map(p => p.id)) +1;
    return idMax+1;
}

export const findAll = async (categoryId) => {
    const { products } = await readCatalog();
    
    if(!categoryId){    //no entriendo la utilidad de categoryId
        return products; //No esta (Convertido a string)
    }
}

export const findById = async (id) => {
    const { products } = await readCatalog();
    
    return products.find((product) => product.id === parseInt(id));
};

// Guardar producto en el JSON
export const create = async( {name, price, categoryId} ) => {
    
    const catalog = await readCatalog();
    const newProduct = {
        id: await getHighId(),
        name,
        price,
        categoryId,
    };
    catalog.products.push(newProduct);
    await writeCatalog(catalog);
    return newProduct;
};

export const update = async (id, {name, price, categoryId}) => {
    const catalog = await readCatalog();
    const product = catalog.products.find((prod) => prod.id === parseInt(id));
    if (!product) return null;
    
    // Editamos el producto en memoria
    product.name = name;
    product.price = price;
    product.categoryId = categoryId;
    
    await writeCatalog(catalog); // Reescribo el catalogo 
    return product;
}

// Metodo Eliminar producto x ID
export const remove = async (id) => {
    const catalog = await readCatalog();

    const index = catalog.products.findIndex((prod) => prod.id === parseInt(id));
    
    if (index === -1) return null;

    const [removedProduct] = catalog.products.splice(index, 1);

    await writeCatalog(catalog);    //reescribo archivo

    return removedProduct;

};