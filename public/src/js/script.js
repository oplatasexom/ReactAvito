const products = document.querySelector(".products");
const searchBtn = document.getElementById('searchBtn')
const searchInput = document.getElementById('searchInput')

const productsArr = [
    {
        id: 0, 
        title: "Пвх материал 2й сорт",
        price: "170",
        address: "Казань, р-н Вахитовский",
        date: "10 июля 11:39",
        img: "src/img/tovari/plenka.png",
    },
    {
        id: 1, 
        title: "Пвх материал 1й сорт",
        price: "160",
        address: "Казань, р-н Вахитовский",
        date: "10 июля 11:39",
        img: "src/img/tovari/plenka.png",
    },
    {
        id: 2, 
        title: "Пвх материал 2й сорт",
        price: "130",
        address: "Казань, р-н Вахитовский",
        date: "10 июля 11:39",
        img: "src/img/tovari/plenka.png",
    },
    {
        id: 3, 
        title: "Пвх материал 2й сорт",
        price: "220",
        address: "Казань, р-н Вахитовский",
        date: "10 июля 11:39",
        img: "src/img/tovari/plenka.png",
    },
    {
        id: 4, 
        title: "Пвх материал 2й сорт",
        price: "110",
        address: "Казань, р-н Вахитовский",
        date: "10 июля 11:39",
        img: "src/img/tovari/plenka.png",
    },
    {
        id: 5, 
        title: "Пвх материал 2й сорт",
        price: "170",
        address: "Казань, р-н Вахитовский",
        date: "10 июля 11:39",
        img: "src/img/tovari/plenka.png",
    },
    {
        id: 6, 
        title: "Пвх материал 2й сорт",
        price: "190",
        address: "Казань, р-н Вахитовский",
        date: "10 июля 11:39",
        img: "src/img/tovari/plenka.png",
    },
    {
        id: 7, 
        title: "Пвх материал 2й сорт",
        price: "200",
        address: "Казань, р-н Вахитовский",
        date: "10 июля 11:39",
        img: "src/img/tovari/plenka.png",
    },
    {
        id: 8, 
        title: "Пвх материал 2й сорт",
        price: "177",
        address: "Казань, р-н Вахитовский",
        date: "10 июля 11:39",
        img: "src/img/tovari/plenka.png",
    },
]


function render(cardList) {
    products.innerHTML = ""


    cardList.forEach((item, i) => {
        products.insertAdjacentHTML("beforeend", 
            `
            <div class="product-item">
            <div class="product-item_preview">
                <img src="${item.img}" alt="prodct img">
            </div>
            <div class="product-item_name">
                <span class="product-item_name__text">
                    <a href="single.html">${item.title}</a>
                </span>
            </div>
            <div class="product-item_price">
                <span class="product-item_price__text">${item.price} &#8381;</span>
            </div>
            <div class="product-item_info">
                <span class="product-item_geolocation">${item.address}</span>
                <span class="product-item_date">${item.date}</span>
            </div>
        </div>
        `
        )
    })
}

function filerArr(array, value) {
    console.log(array);
    console.log(value);

    return array.filter((item) => {
        return item.title.includes(value)
    })
}

render(productsArr)

    searchBtn.addEventListener('click', () => {
        render(filerArr(productsArr, searchInput.value))
})
