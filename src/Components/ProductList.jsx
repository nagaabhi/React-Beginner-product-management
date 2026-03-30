import ProductsCard from "./ProductCard";
function ProductListData({addProductFun}) {

  {/*PRODUCTS LIST WHICH WILL CONTAINS ALL THE DETAILS OF THE PRODUCT* */}
  const products = [
    {
      id: 1,
      name: "Nike Running Shoes",
      price: 500,
      quantity: 10,
      rating: 4.5
    },
    {
      id: 2,
      name: "Adidas T-Shirt",
      price: 200,
      quantity: 3,
      rating: 3.8
    },
    {
      id: 3,
      name: "Puma Hoodie",
      price: 350,
      quantity: 0,
      rating: 4.2
    },
    {
      id: 4,
      name: "Levi's Jeans",
      price: 800,
      quantity: 2,
      rating: 4.7
    },
    {
      id: 5,
      name: "Apple AirPods",
      price: 1200,
      quantity: 15,
      rating: 4.9
    },
    {
      id: 6,
      name: "Samsung Smart Watch",
      price: 900,
      quantity: 1,
      rating: 3.5
    },
    {
      id: 7,
      name: "Backpack",
      price: 150,
      quantity: 0,
      rating: null
    },
    {
      id: 8,
      name: "Gaming Mouse",
      price: 300,
      quantity: 7,
      rating: 4.3
    },
    {
      id: 9,
      name: "Keyboard",
      price: 450,
      quantity: 4,
      rating: null
    },
    {
      id: 10,
      name: "Water Bottle",
      price: 50,
      quantity: 20,
      rating: 2
    }
  ];

  return <>
    <ProductsCard products={products} addProductFun={addProductFun} />
  </>


}

export default ProductListData;