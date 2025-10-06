import axios from "axios";

const getProducts = async () => {
  try {
    const data = await axios.get("https://dummyjson.com/products");

    const products = data?.data?.products;

    return products;
  } catch (error) {
    console.log(error);
  }
};

export { getProducts };
