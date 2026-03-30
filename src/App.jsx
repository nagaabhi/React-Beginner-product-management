import './App.css'
import ProductListData from './Components/ProductList'
import AppTitle from './Components/AppTitle'

function App() {

  // THIS FUNCTION WILL DISPLAY AS THE POP UP ON THE WEB PAGE
  function addProductToCart(productId) {
    alert(`Product With the id : [ ${productId} ] added to cart`)
  }

  return (
    <>

      {/*THIS COMPONENT WILL DISPLAY THE APPLICATION NAME */}
      <AppTitle />
      <ProductListData addProductFun={addProductToCart} />
      {/* THIS COMPONENT WILL RENDER ALL THE LIST OF PRODUCTS ON THE WEB PAGE */}
    </>
  )
}

export default App
