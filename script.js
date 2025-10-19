let htmlElement = document.children[0];
htmlElement.setAttribute('lang', 'en');

let headElem = document.querySelector('head');

let metaElem = document.createElement('meta');
metaElem.setAttribute('charset', 'UTF-8');

let titleElem = document.createElement('title');
titleElem.innerText = 'My homework 10';

let styleElem = document.createElement('style');

headElem.append(metaElem, titleElem, styleElem);

let bodyElem = document.body;

let priceElem = document.createElement('section');
priceElem.classList.add('price');

let priceHeader = document.createElement('div');
priceHeader.classList.add('price__header');

let priceTitle = document.createElement('h2');
priceTitle.classList.add('price__header_title');
priceTitle.innerText = 'Check our Price List';

let priceDesc = document.createElement('p');
priceDesc.classList.add('price__header_desc');
priceDesc.innerText = 'But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth';

priceHeader.append(priceTitle, priceDesc);

let priceList = document.createElement('ul');
priceList.classList.add('price__list');

function createCard({ name, price, popular = false }) {
    let item = document.createElement('li');
    item.classList.add('price__item');

    let nameWrapper = document.createElement('div');
    nameWrapper.classList.add('price__name_wrapper');

    if (popular) {
        let badge = document.createElement('div');
        badge.classList.add('price__badge');
        badge.innerText = 'POPULAR';
        nameWrapper.appendChild(badge);
    }

    let nameElem = document.createElement('h3');
    nameElem.classList.add('price__name');
    nameElem.innerText = name;

    nameWrapper.appendChild(nameElem);

    let priceElem = document.createElement('p');
    priceElem.classList.add('price__value');

    let currencyElem = document.createElement('span');
    currencyElem.classList.add('price__currency');
    currencyElem.innerText = '$';

    let amountElem = document.createElement('span');
    amountElem.classList.add('price__amount');
    amountElem.innerText = price;

    priceElem.append(currencyElem, amountElem);

    let features = document.createElement('ul');
    features.classList.add('price__features');

    ['Unlimited products', 'Unlimited downloads', '1000 GB'].forEach(text => {
        let li = document.createElement('li');
        li.classList.add('price__feature');
        li.innerText = text;
        features.appendChild(li);
    });

    let button = document.createElement('button');
    button.classList.add('price__btn');
    button.innerText = 'LEARN MORE';

    item.append(nameWrapper, priceElem, features, button);
    return item;
}

priceList.append(
    createCard({ name: 'Freelancer', price: 24 }),
    createCard({ popular: true, name: 'Agency', price: 39 }),
    createCard({ name: 'Corporation', price: 45 })
);

let radioWrapper = document.createElement('div');
radioWrapper.classList.add('price__radio');
let radioImg = document.createElement('img');
radioImg.classList.add('price__radio_img');
radioImg.src = 'img/r.png';
radioImg.alt = 'Radio';
radioWrapper.appendChild(radioImg);

priceElem.append(priceHeader, priceList, radioWrapper);
bodyElem.append(priceElem);

styleElem.innerHTML = `
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        font-family: 'Montserrat', sans-serif;
        padding: 40px;
    }

    .price {
        display: flex;
        max-width: 1280px;
        margin: 0 auto;
        background-color: #93B6B7;
        padding: 160px;
        border-radius: 20px;
        box-shadow: 0 0 20px rgba(0,0,0,0.1);
        text-align: center;
        flex-direction: column;
        align-items: center;
        position: relative;
    }

    .price__header {
        max-width: 540px;
        margin-bottom: 58px;
    }

    .price__header_title {
        font-family: "Arvo", serif;
        font-weight: bold;
        font-size: 42px;
        line-height: 48px;
        margin-bottom: 27px;
        color: #FFFFFF;
    }

    .price__header_desc {
        font-family: "Open Sans", sans-serif;
        font-size: 14px;
        color: #FFFFFF;
    }

    .price__list {
        display: flex;
        list-style: none;
        justify-content: center;
        flex-wrap: wrap;
        background-color: #ffffff;
        border-radius: 6px;
        gap: 10px;
        z-index: 2;
    }

    .price__item {
        flex: 1 1;
        padding: 60px 76px;
        position: relative;
        background-color: #ffffff;
        transition: background-color 0.3s ease;
        border-radius: 10px;
    }

    .price__item:hover {
        color: #fff;
    }

    .price__item:hover .price__btn {
        background-color: #ffda44;
        color: #333;
        border-color: #ffda44;
        cursor: pointer;
    }

    .price__name_wrapper {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        margin-bottom: 16px;
    }

    .price__badge {
        background-color: #8D76BE;
        color: #ffffff;
        padding: 5px 10px;
        font-size: 8px;
        font-weight: bold;
        border-radius: 4px;
        text-transform: uppercase;
    }

    .price__name {
        font-weight: bold;
        font-size: 12px;
        color: #757575;
        text-transform: uppercase;
    }

    .price__value {
        font-family: "Arvo", serif;
        font-size: 72px;
        margin-bottom: 20px;
        color: #212121;
        display: flex;
        justify-content: center;
        align-items: flex-start;
    }

    .price__currency {
        font-size: 24px;
        color: #818181;
        line-height: 1;
        margin-top: 15px;
    }

    .price__item:hover .price__value {
        color: #F05638;
    }

    .price__features {
        list-style: none;
        margin-bottom: 30px;
    }

    .price__feature {
        font-family: "Arvo", serif;
        font-weight: bold;
        font-size: 14px;
        color: #212121;
        margin-bottom: 9px;
    }

    .price__feature:last-child {
        font-weight: normal;
        padding-top: 3px;
        margin-bottom: 0;
    }

    .price__btn {
        font-size: 12px;
        font-weight: bold;
        padding: 16px 27px;
        border: 1px solid #999;
        border-radius: 100px;
        background-color: transparent;
        color: #525252;
        cursor: pointer;
        transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
    }

    .price__item:not(:last-child)::after {
        content: "";
        position: absolute;
        top: 20px;
        right: 0;
        width: 2px;
        height: calc(100% - 40px);
        background-color: #E4E4E4;
    }

    .price__radio {
        position: absolute;
        bottom: -3.8px;
        left: 0;
        z-index: 1;
    }


    @media (max-width: 1025px) {
        .price {
            padding-top: 80px;
        }

        .price__list {
            flex-wrap: wrap;
            align-items: center;
            background-color: transparent;
            gap: 20px;
        }

        .price__item {
            padding: 45px 60px; 
            width: 100%;
            max-width: 330px;
        }

        .price__item::after {
            display: none;
        }

        .price__radio {
            max-width: 100%;
            overflow: hidden;
        }
    }

    @media (max-width: 769px) {
        .price__item {
            padding: 40px 40px;
        }
    }

    @media (max-width: 426px) {
        .price__item {
            padding: 30px 20px;
        }
    }

    @media (max-width: 321px) {
        .price__item {
            padding: 20px 15px;
        }
    }
`;
