import {getAllProducts, getProductById, createProduct, updateProduct, deleteProduct} from "../controllers/product.controller.js";

export const listProducts = async () => {
  return await getAllProducts();
};

export const findProduct = async (id) => {
  return await getProductById(id);
}

export const addProduct = async (data) => {
  return await createProduct(data);
}   

export const modifyProduct = async (id, data) => {
  return await updateProduct(id, data);
}
export const removeProduct = async (id) => {
  return await deleteProduct(id);
}
