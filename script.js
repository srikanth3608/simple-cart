let totalAmount = 0;
let totalItems = 0;
let cartButton = document.querySelectorAll('.cart');
cartButton.forEach((button) => {
    button.addEventListener('click', () => {
        let product = button.closest('.item');
        console.log(product);
        let rawAmount = product.querySelector('.amount').textContent;
        let cleanAmount = rawAmount.replace(/,/g, '');
        let productAmount = Number(cleanAmount)
        console.log(productAmount);
        totalAmount += productAmount;
        console.log(totalAmount);
        totalItems++;
        console.log(totalItems);

        let cartItems = document.getElementById('cart-item');
        cartItems.innerText = totalItems;
        let totItem = document.getElementById('total-item');
        totItem.innerText = totalItems;
        let totAmt = document.getElementById('total-amount');
        totAmt.innerText = totalAmount;

        let cartClear = document.getElementById('cart-clear');
        cartClear.addEventListener('click', () => {
            totalAmount = 0;
            totAmt.innerText = totalAmount;
            totalItems = 0;
            totItem.innerText = totalItems;
            cartItems.innerText = totalItems;
        })
    })
})

let totalCart = document.getElementById('totalCart');
totalCart.addEventListener('click', () => {
    let cartPage = document.getElementById('cartPage');
    cartPage.style.display = 'block';
    let cartCloseBtn = document.getElementById('cart-close');
    cartCloseBtn.addEventListener('click', () => {
        cartPage.style.display = 'none';
    })
})

let buyButton = document.querySelectorAll('.buy');
buyButton.forEach((button) => {
    button.addEventListener('click', () => {
        let product = button.closest('.item');
        console.log(product);
        let productName = product.querySelector('h2').textContent;
        let productAmount = product.querySelector('.amount').textContent;
        let productImg = product.querySelector('img').src

        let DispName = document.getElementById('product-name');
        let DispImg = document.getElementById('product-img');
        let DispAmount = document.getElementById('product-amount');

        DispName.innerText = productName;
        DispImg.src = productImg;
        DispAmount.innerText = `Rs. ${productAmount}`;

        let productPage = document.querySelector('.product-page');
        productPage.style.display = 'block';

        let productPageClose = document.getElementById('productDisp-close');
        productPageClose.addEventListener('click', () => {
            productPage.style.display = 'none';
        })

        let paymentBtn1 = document.getElementById('payment-btn1');
        paymentBtn1.addEventListener('click', () => {
            let BuyPage = document.getElementById('buyPage');
            BuyPage.style.display = 'block';
        })

        let paymentBtn2 = document.getElementById('payment-btn2');
        paymentBtn2.addEventListener('click', () => {
            let BuyPageSuccess = document.querySelector('.product-buy-page');
            BuyPageSuccess.style.display = 'block';
        })

        let BuyPage = document.getElementById('buyPage');
        let buyPageClose = document.getElementById('payment-close');
        buyPageClose.addEventListener('click', () => {
            BuyPage.style.display = 'none';
        })
    })
})