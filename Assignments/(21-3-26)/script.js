const products = [
{
name: "Laptop",
category: "electronics",
price: "$900",
image: "https://via.placeholder.com/200"
},
{
name: "T-Shirt",
category: "clothing",
price: "$20",
image: "https://via.placeholder.com/200"
},
{
name: "Headphones",
category: "electronics",
price: "$120",
image: "https://via.placeholder.com/200"
},
{
name: "Novel Book",
category: "books",
price: "$15",
image: "https://via.placeholder.com/200"
}
];

const container = document.getElementById("productContainer");
const filter = document.getElementById("categoryFilter");

function displayProducts(list){

container.innerHTML = "";

list.forEach(product => {

const card = document.createElement("div");
card.className = "card";

card.innerHTML = `
<img src="${product.image}">
<h3>${product.name}</h3>
<p class="price">${product.price}</p>
<button>Add to Cart</button>
`;

container.appendChild(card);

});

}

displayProducts(products);

filter.addEventListener("change", () => {

const category = filter.value;

if(category === "all"){
displayProducts(products);
}
else{
const filtered = products.filter(p => p.category === category);
displayProducts(filtered);
}

});