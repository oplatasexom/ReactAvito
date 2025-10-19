import { Outlet } from "react-router-dom";
import { Header } from "../companents/header/Header";
import { productsArr } from "../constansts";
import { useEffect, useState } from "react";

export const Layout = () => {
    const [searchProduct, setSearchProduct] = useState('')
    const [products, setProducts] = useState([])

    const handleSearch = (e) => {
        setSearchProduct(e.target.value)
    }

    const handleSearchArr = () => {
       const filtered = productsArr.filter((item) => 
        item.title.toLowerCase().includes(searchProduct.toLowerCase())
    );
    setProducts(filtered);
    }

    useEffect(() => {
        setProducts(productsArr)
    }, [])

  return (
    <>
      <div className="container">
        <Header />

        <div className="search">
          <div className="search_input__div">
            <input
              className="search_input"
              type="text"
              value={searchProduct}
              onChange={handleSearch}
              placeholder="Поиск по объявлениям"
            />
            <button className="btn search_input__btn" onClick={handleSearchArr}>
              <img src="/src/img/search/search.svg" alt="search" />
              Найти
            </button>
          </div>
        </div>

            <Outlet context={{products}} />
      </div>
    </>
  );
};
