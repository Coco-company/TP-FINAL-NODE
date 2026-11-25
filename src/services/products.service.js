//UNIFICO TODAS LAS IMPORTACIONES CON UN ALIAS?
import * as productService from "../models/products.model.js";

// //AUX: Obtiene el id mas alto 
// const getHighId = async (req,res) => {
//     const highId = products.max(product.id);
//     return highId+1;
// }

export const getAllProducts = () => {
    return productService.readCatalog();
}

export const getProductById = async (id) => {
    return productService.getProductById(id);
}

export const createProduct = async (productData) => {
    const { name, price } = productData;
    return productService.saveProduct( name, price );
};

export const deleteProduct = async (id) => {
    return productService.deleteProduct(id);
}

// TODO LO DE ARRIBA NO HACE NADA...
// VER QUE HAGO CON ESTO CUANDO INCORPORE LA BD