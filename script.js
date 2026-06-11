// CART DATA
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// Add To Cart
function addToCart(id, name, price, image){

let product = {
id:id,
name:name,
price:price,
image:image,
qty:1
};

let existing = cart.find(item => item.id === id);

if(existing){
existing.qty++;
}else{
cart.push(product);
}

localStorage.setItem("cart", JSON.stringify(cart));

updateCartCount();

alert("Product Added To Cart");
}

// Wishlist
function addToWishlist(id,name,price,image){

let product = {
id:id,
name:name,
price:price,
image:image
};

let exists = wishlist.find(item => item.id === id);

if(!exists){
wishlist.push(product);

localStorage.setItem(
"wishlist",
JSON.stringify(wishlist)
);

alert("Added To Wishlist ❤️");
}

}

// Cart Count
function updateCartCount(){

let count = 0;

cart.forEach(item=>{
count += item.qty;
});

let cartCount =
document.getElementById("cartCount");

if(cartCount){
cartCount.innerHTML = count;
}

}

updateCartCount();
function filterProducts(){

let value =
document.getElementById("categoryFilter").value;

let cards =
document.querySelectorAll(".product");

cards.forEach(card=>{

let category =
card.dataset.category;

if(value=="all" || category==value){
card.style.display="block";
}else{
card.style.display="none";
}

});

}