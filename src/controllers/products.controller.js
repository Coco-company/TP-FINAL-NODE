import * as productService from '../services/product.service.js'

export const getProducts = async (req, res) => {
    try {
        const categoryId = req.query.categoryId;
        const filteredProducts = await productService.listProducts(categoryId);
        res.json(filteredProducts);
    } catch (error){
        console.log(error);
        return res.status(500).json({ error: 'Error al obtener los productos'});
    }
};

export const getProductsById = async (req, res) => {
    try{
        const productId = req.params.id;
        const product = await productService.listProductById(productId);

        if(!product){
            return res.status(404).json({ message: 'Producto no encontrado'});
        }

        return res.json(product);
    } catch(error){
        console.error(error);
        return res.status(500).json({ error: 'Error al obtener el producto'}); //?
    }
};

export const createProduct = async (req, res) => {
    try {
        const { name, price, categoryId } = req.body ?? {};

        if ( !name || price === undefined || price < 0 || categoryId === undefined || categoryId < 0 ) {
            return res.status(422).json({ error: "Faltan datos del producto" });
        }
    
        const newProduct = await productService.addProduct({ name, price, categoryId });
        
        res.status(201).json(newProduct);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Error al crear el producto'});
    }
};

export const updateProduct = async (req, res) => {

    const { id } = req.params;    //Id a editar
    const { name, price, categoryId } = req.body ?? {};     // ?? -> operador de fusión nula

    if( !name || !price || !categoryId ){
        return res.status(422).json({ error: "Falta dato de producto" });
    }
    
    const updatedProduct = await productService.chageProduct(id, { name, price, categoryId });
    
    if (!updatedProduct){
        return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(updatedProduct);
};

export const deleteProduct = async (req, res) => {
    const {id} = req.params;    //Id a eliminar
    
    const removedProduct = await productService.erasePoduct(id);

    if(!removedProduct){
        return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json(removedProduct);
};
