import {findAll, findById,createProduct,updateProduct,removeProductById} from "../models/products.model.js"

export const listProducts = async () => {
   return await findAll();
};

export const findProduct = async (id) => {
  return await findById(id);
}

export const addProduct = async (data) => {
  return await createProduct(data);
}   

export const modifyProduct = async (id, data) => {
  return await updateProduct(id, data);
}

export const removeProduct = async (id) => {
  return await removeProductById(id);
}


