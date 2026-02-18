let divContent = document.querySelector(".block");

let cards = [
    {
        img: "imgs/460.webp",
        title: "Lexus LX460",
        descryption: "оснащён бензиновым двигателем V8 с рабочим объёмом 4,6 литра. Некоторые модификации:370 л.с. — полный привод (4WD);388 л.с. — задний привод (FR).",
        price: 7200000,
        buy: "Купить"
    },
    {
        img: "imgs/i.webp",
        title: "Lexus LS 460",
        descryption: "Lexus LS 460 — модель седана четвёртого поколения, выпускавшаяся с 2006 по 2017 год. Некоторые характеристики автомобиля:",
        price: 1200000,
        buy: "Купить"
    },
    {
        img: "https://avatars.mds.yandex.net/get-autoru-vos/18046040/162bb998c61930fe9c407bbb5a8d2ba8/584x438",
        title: "Lexus 460",
        descryption: "Lexus IS 500 — среднеразмерный седан четвёртого поколения. Это единственный в мире серийный автомобиль с атмосферным V8, а именно с 5,0-литровым 2UR-GSE. В спецификации для японского рынка двигатель выдаёт 481 л. с. и 535 Нм",
        price: 2200000,
        buy: "Купить"
    },
]

function AddToCart() {
    let cartItem =document.createElement
    `
        <img src="${element.img}" alt="lexus">
        <p class="title">${element.title}</p>
        <p class="descryption">${element.descryption}</p>
        <p class="price">${element.price}</p>
        <button onclick="AddToCart()">Купить</button>
    `
}

cards.forEach(element => {
    let item = document.createElement('div');
    item.innerHTML = `
        <img src="${element.img}" alt="lexus">
        <p class="title">${element.title}</p>
        <p class="descryption">${element.descryption}</p>
        <p class="price">${element.price}</p>
        <button onclick="AddToCart()">Купить</button>
    `
    item.classList.add("item");
    divContent.appendChild(item);
});
