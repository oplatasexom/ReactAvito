import { Link } from "react-router-dom"

export const Card = ({id, title, price, address, date, img}) => {
    return (
        <div class="product-item">
            <div class="product-item_preview">
                <img src={img} alt="prodct img" />
            </div>
            <div class="product-item_name">
                <span class="product-item_name__text">
                    <Link to={`/product/${id}`}>{title}</Link>
                </span>
            </div>
            <div class="product-item_price">
                <span class="product-item_price__text">{price} &#8381;</span>
            </div>
            <div class="product-item_info">
                <span class="product-item_geolocation">{address}</span>
                <span class="product-item_date">{date}</span>
            </div>
        </div>
    )
}