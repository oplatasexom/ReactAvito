import "./less/main.css";
import { Card } from "../companents/card/Card";
import { useOutletContext } from "react-router-dom";
import { useState } from "react";

export const Home = () => {
    const [ text ] = useState('Рекомендации для вас')
    const {products} = useOutletContext()

    return (
        <div className="page">
        <div className="container">

    <h1 className="main-title">{text}</h1>

    <div className="main">
        <div className="products">
        {products.length > 0 ? (
                        products.map((card) => (
                <Card 
                    id={card.id}
                    key={card.id}
                    title = {card.title}
                    price = {card.price}
                    address = {card.address}
                    date = {card.date}
                    img = {card.img}
                 />
            ))
        ) : (
            <h2 className="not-found">Ничего не найдено</h2>
        )}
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
</div>

</div>
    )
}
