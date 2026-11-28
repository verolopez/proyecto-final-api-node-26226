import {listProducts,findProduct, addProduct,removeProduct,modifyProduct
  } from "../services/products.service.js";

export const getProducts = async (req, res) => {

  try {

    const categoryId = req.query.categoryId;

    const filteredProducts = await listProducts(categoryId);

    res.json(filteredProducts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error getting products" });
  }
};



export const getProductById = async (req, res) => {
  try {
    const productId = req.params.id;

    const product = await findProduct(productId);

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error getting product" });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, price, categoryId } = req.body ?? {};

    if (
      !name ||
      price === undefined ||
      price < 0 ||
      categoryId === undefined ||
      categoryId < 0
    ) {
      return res.status(422).json({ error: "Data is missing to create the product." });
    }

    const newProduct = await addProduct({ name, price, categoryId });

    res.status(201).json(newProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error to create product" });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, categoryId } = req.body ?? {};

    if (
      !name ||
      price === undefined ||
      price < 0 ||
      categoryId === undefined ||
      categoryId < 0
    ) {
      return res.status(422).json({ error: "Faltan datos del producto" });
    }

    const updatedProduct = await modifyProduct(id, {
      name,
      price,
      categoryId,
    });

    if (!updatedProduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(updatedProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error to update the product" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const removedProduct = await removeProduct(id);

    if (!removedProduct) {
      return res.status(404).json({ error: "Product Not found" });
    }

    res.json(removedProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error to delete the product" });
  }
};
