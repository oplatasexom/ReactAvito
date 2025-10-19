import "./less/main.css";
import { useOutletContext, useParams } from "react-router-dom";

export const Product = () => {
    const {products} = useOutletContext()
    const { id } = useParams();

    const findProduct = products.find((p) => p.id === +id)

    return (
        <div className="container">

    {findProduct ? 
    <>
    <h1 className="main-title">{findProduct.title}</h1>

    <div className="main">
        <div className="product">
            <div className="product_preview">
                <div className="product_preview__img">
                    <img src={findProduct.img} alt="preview img" />
                </div>
                <div className="product_preview_desc">
                    <p className="product_preview__desc-text">
                        {findProduct.description}
                    </p>
                </div>
            </div>

            <div className="product_info">
                <div className="product_info__price">
                    <span id="price">{findProduct.price} &#8381;</span>
                </div>

                <div className="product_info__phone">
                    <button className="btn big-btn" id="sellerPhone">Показать телефон</button>
                </div>
            </div>
        </div>


    <div className="services">
        <div className="services-title">Сервисы и услуги</div>

            <div className="services-items">
                <div className="services-item">
                    <div className="services-item_logo">
                        <img src="/src/img/services/truck.svg" alt="truck" />
                    </div>
                    <div className="services-item-title">
                        Доставка
                    </div>
                    <div className="services-item-subtitle">
                        Проверка при получении и <br /> возможность бесплатно <br /> вернуть товар
                    </div>
                </div>

                <div className="services-item">
                    <div className="services-item_logo">
                        <img src="/src/img/services/auto.svg" alt="truck" />
                    </div>
                    <div className="services-item-title">
                        Автотека
                    </div>
                    <div className="services-item-subtitle">
                        Отчёт с историей авто: пробег, <br /> владельцы, сведения о залоге, <br /> ДТП и ремонтах
                    </div>
                </div>

                <div className="services-item">
                    <div className="services-item_logo">
                        <img src="/src/img/services/truck.svg" alt="truck" />
                    </div>
                    <div className="services-item-title">
                        Онлайн-бронирование жилья
                    </div>
                    <div className="services-item-subtitle">
                        Посуточная аренда квартир и <br /> домов: большой выбор вариантов <br /> для поездок по России
                    </div>
                </div>
            </div>

            <div className="copyright">
                &copy; ООО «Абито», 2011–2021 <br />
                <div className="copyright_links">
                    <a className="copyright_link" href="/">Политика конфиденциальности</a>
                    <a className="copyright_link" href="/">Обработка данных</a>
                </div>
            </div>

        </div>
    </div>
    </>
     :
    <h2 className="not-found">Такого товара не существует!</h2>
      }





</div>
    )
}