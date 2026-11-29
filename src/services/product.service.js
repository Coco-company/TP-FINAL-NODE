import { findAll, findById, create, update, remove } from '../models/products.model.js'

export const listProducts = async (cat) => {
    return await findAll(cat);
}

export const listProductById = async (id) => {
    return await findById(id);
}

export const addProduct = async (obj) => {
    return await create(obj);
}

export const chageProduct = async (id, obj) => {
    return await update(id, obj);
}

export const erasePoduct = async (id) => {
    return await remove(id);
}