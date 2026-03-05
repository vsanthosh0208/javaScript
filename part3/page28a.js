let products = [
    {id:1,name:"product 1",price:25},
    {id:2,name:"product 2",price:50},
    {id:3,name:"product 3",price:45}
];

let cart = [];

function displayProducts(){
    products.forEach((product)=>{
        console.log(product);
    });
}

function addToCart(id){
    let res = products.find((product)=>product.id === id);
    res = {...res, quantity:1}; 
    cart.push(res);
    console.log(cart);
}

function displayCart(){
    cart.forEach(item => {
        console.log(item);
    });
}

displayProducts();
addToCart(2);
displayCart();
addToCart(1);
displayCart();