import React, { useState } from 'react'
import Banner from '../components/Banner'
import Data from '../products.json'
import ProductCard from './ProductCard'

const showResults = "Showing 01 - 12 of 139 Results"

const Shop = () => {
  const [gridList, setGridList] = useState(true);
  const [products, setProducts] = useState(Data);

  return (
    <div>
      <Banner title="Our Shop Page" curPage="Shop" />

      {/* Shop Page */}
      <div className="shop-page padding-tb">
        <div className="container">
          <div className="row justify-content-center">

            {/* Left Side */}
            <div className="col-lg-8 col-sm-12">
              <article>
                {/* Layout and title */}
                <div className="shop-title d-flex flex-warp justify-content-between">
                  <p>{showResults}</p>
                  <div className={`product-view-mode ${gridList ? "gridActive" : "listActive" }`}>
                    <a className='grid' onClick={() => setGridList(!gridList)}>
                      <i className='icofont-ghost'></i>
                    </a>
                    <a className='list' onClick={() => setGridList(!gridList)}>
                      <i className='icofont-listine-dots'></i>
                    </a>
                  </div>
                </div>

                <div>
                  <ProductCard gridList={gridList} products={products} />
                </div>
              </article>
            </div>

            {/* Right Side */}
            <div className="col-lg-4 col-sm-12">
              Right side
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Shop