// const cartButtons = document.querySelectorAll('.cart');

// // const { Children } = require("react");

// let totalAmount = 0;
// let totalItems = 0;

// cartButtons.forEach(button => {
//     button.addEventListener('click', () => {
//         const product = button.closest('.item');
//         const amountSpan = product.querySelector('.amount');
//         let rawAmount = amountSpan.textContent;

//         // Remove commas
//         let cleanAmount = rawAmount.replace(/,/g, '');

//         // Convert to number
//         let numericAmount = Number(cleanAmount);

//         // Add to totals
//         totalAmount += numericAmount; 
//         totalItems++;

//         // Update total amount and items on page
//         // document.getElementById('total-amount').textContent = totalAmount.toLocaleString();
//         document.getElementById('tot-cart').textContent = totalItems;

//         console.log(`Added: Rs.${numericAmount}, Total: Rs.${totalAmount}`);
//     });
// });


// let a = [1,2,3,4,5]
// a.forEach((val)=>{
//     console.log(val*5)
// })
// console.log(a);

// arr = ['ram','durai','subash']
// arr.forEach(print)
// function print(val){
//     console.log(val);
// }

// for(let vl of arr){
//     console.log(vl);
// }