import { Link } from 'react-router'
import Ratting from '../components/Ratting'

const ProductCard = ({gridList, products}) => {
  return (
    <div className={` shop-product row justify-content-center ${gridList ? "grid" : "list" }`}>
      {
        products.map((product, i) => (
          <div key={i} className='col-lg-4 col-md-6 col-sm-12'>
            <div className="product-list-item">
              {/* Product images */}
              <div className="product-thumb">
                <div className="pro-thumb">
                  <img src="placeholder.jpg" alt="" />
                </div>

                {/* Product action links */}
                <div className="product-action-link">
                  <Link to={`/shop/${product.id}`}>
                    <i className='icofont-eye'></i>
                  </Link>
                  <a href="#"><i className='icofont-heart'></i></a>
                  <Link to="/cart-page"><i className='icofont-cart-alt'></i></Link>
                </div>
              </div>

              {/* Product content */}
              <div className="product-content">
                <h5>
                  <Link to="/cart-page">{product.name}</Link>
                </h5>
                <p className='productRating'>
                  <Ratting />
                </p>
                <h4>Ksh. {product.price}</h4>
              </div>
            </div>
          </div>
        ))
      }
    </div>
  )
}

export default ProductCard