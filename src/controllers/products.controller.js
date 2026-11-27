import { getDocsFromServer } from 'firebase/firestore';
import * as productModel from '../models/products.model.js'

export const getProducts = async (req, res) => {
    try {
        const categoryId = req.query.categoryId; // ???
        
        const filteredProducts = await productModel.findAll(categoryId);
            
        //res.status(200).json(productsService.getAllProducts());
        res.json(filteredProducts);
    } catch (error){
        console.log(error);
        return res.status(500).json({ error: 'Error al obtener los productos'}); //?
    }
};

export const getProductsById = async (req, res) => {
    try{
        const productId = req.params.id;
        const product = await productModel.findById(productId);

        if(!product){
            res.status(404).json({ message: 'Producto no encontrado'});
        }

        res.json(product);
        
    } catch(error){
        console.error(error);
        return res.status(500).json({ error: 'Error al obtener el producto'}); //?
    }
};

export const createProduct = async (req, res) => {
    try {
        const { name, price, categoryId } = req.body ?? {};     // ?? -> operador de fusión nula
    
        if (
            !name || 
            price === undefined || 
            price < 0 ||
            categoryId === undefined ||
            categoryId < 0
        ) {
            return res.status(422).json({ error: "Faltan datos del producto" });
        }
    
        const newProduct = await productModel.create({ name, price, categoryId });
        
        res.status(201).json(newProduct);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Error al crear el producto'});
    }
};

export const deleteProduct = async (req, res) => {
    const {id} = req.params;    //Id a eliminar
    
    const removedProduct = await productModel.remove(id);

    if(!removedProduct){
        return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(removedProduct);
};

export const updateProduct = async (req, res) => {

    const {id} = req.params;    //Id a editar
    const { name, price, categoryId } = req.body ?? {};     // ?? -> operador de fusión nula

    if(!name || !price || !categoryId ){
        return res.status(422).json({ error: "Falta dato de producto" });
    }
    
    const updatedProduct = await productModel.update(id, { name, price, categoryId });
    
    if (!updatedProduct){
        return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(updatedProduct);
};


