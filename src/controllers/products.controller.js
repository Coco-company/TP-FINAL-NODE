import * as productModel from '../models/products.model.js'

export const getProducts = async (req, res) => {
    //res.status(200).json(productsService.getAllProducts());
    const categoryId = req.query.categoryId; // ???
    // const reqQuery = await req.query; //

    const filteredProducts = await productModel.findAll(categoryId);
    
    res.json(filteredProducts);
}

export const getProductsById = async (req, res) => {
    const productId = parseInt(req.params.id);

    if (isNaN(productId)){
        return res.status(400).json({ error: 'Id de producto no valido'});
    }
    
    const product = await productModel.findById(productId);

    if(!product){
        res.status(404).json({ message: 'Producto no encontrado'});
    }else{
        res.status(200).json(product);
   }
};

export const createProduct = async (req, res) => {
    const { name, price, categoryId } = req.body ?? {};     // ?? -> operador de fusión nula
    const newProduct = await productModel.create({ name, price, categoryId });
    res.status(201).json(newProduct);
}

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


