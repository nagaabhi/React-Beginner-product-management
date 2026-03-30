function ProductsCard({ products, addProductFun }) {
  return <>
    <div className="products-card-container">
      {/*RENDERING ALL THE LIST DATA ON THE UI BY USING THE MAP* */}
      {
        products.map((product) => {
          return <>
            <div key={product.id} className="product" >
              <p><strong>Name : </strong> {product.name}</p>{/*PRODUCT NAME* */}
              <p><strong>Price : </strong>{product.price}</p>{/*PRODUCTS PRICE* */}
              <p><strong>Quantity : </strong> {
                product.quantity === 0 && <span className="os">Out Of Stock</span> ||
                (product.quantity <= 5 && <span className="lp">Limited Products</span>)
                || (product.quantity > 5 && <span className="is">InStock</span>)
              }</p>{/*PRODUCT QUANTITY* */}
              <p><strong>Ratings : </strong>{
                product.rating === null ? <span>No Ratings Found</span> : product.rating
              }</p>{/*PRODUCTS RATINGS* */}
              <div className="user-options">
                <button className="buy-now-button" disabled={product.quantity === 0}>Buy Now</button>{/*BUY NOW BUTTON* */}
                <button className="add-to-cart-button" onClick={() => addProductFun(product.id)}>Add to Cart</button>
                {/*ADD TO CART BUTTON* */}
              </div>
            </div>
          </>
        })
      }

    </div>

  </>
}

export default ProductsCard;