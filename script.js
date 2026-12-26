const products = [
  {id:1,name:"Studio Headphones",category:"Tech",price:2499,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80"},
  {id:2,name:"Everyday Sneakers",category:"Fashion",price:3199,tag:"NEW",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"},
  {id:3,name:"Minimal Desk Lamp",category:"Home",price:1899,tag:"POPULAR",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80"},
  {id:4,name:"Classic Wrist Watch",category:"Fashion",price:2799,tag:"",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80"},
  {id:5,name:"Wireless Speaker",category:"Tech",price:2299,tag:"NEW",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80"},
  {id:6,name:"Ceramic Table Vase",category:"Home",price:999,tag:"",image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=80"},
  {id:7,name:"Canvas Tote",category:"Fashion",price:799,tag:"EASY PICK",image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80"},
  {id:8,name:"Smart Watch",category:"Tech",price:3999,tag:"",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80"}
];
let cart = [];
const money = n => "₹" + n.toLocaleString("en-IN");
const grid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
let toastTimer;

function renderProducts(filter="All"){
  grid.innerHTML = products.filter(p=>filter==="All"||p.category===filter).map(p=>`
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy">${p.tag?`<span class="tag">${p.tag}</span>`:""}<button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div>
      <div class="product-info"><div><h3>${p.name}</h3><p>${p.category}</p></div><span class="price">${money(p.price)}</span></div>
    </article>`).join("");
}
function renderCart(){
  const count=cart.reduce((sum,item)=>sum+item.qty,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("drawerCount").textContent=`(${count})`;
  document.getElementById("subtotal").textContent=money(cart.reduce((sum,item)=>sum+item.price*item.qty,0));
  document.getElementById("cartItems").innerHTML=cart.length?cart.map(item=>`
    <div class="cart-row"><img src="${item.image}" alt=""><div><h4>${item.name}</h4><p>${money(item.price)} × ${item.qty}</p><button class="remove-btn" data-remove="${item.id}">Remove</button></div><strong>${money(item.price*item.qty)}</strong></div>`).join(""):`<p class="empty-cart">Your bag is taking a little break.<br>Find something you love.</p>`;
}
function showToast(message){
  const toast=document.getElementById("toast");toast.textContent=message;toast.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);
}
function openCart(){cartDrawer.classList.add("open");overlay.classList.add("show");cartDrawer.setAttribute("aria-hidden","false");}
function closeCart(){cartDrawer.classList.remove("open");overlay.classList.remove("show");cartDrawer.setAttribute("aria-hidden","true");}
grid.addEventListener("click",e=>{
  const btn=e.target.closest("[data-add]");if(!btn)return;
  const product=products.find(p=>p.id===Number(btn.dataset.add));
  const existing=cart.find(item=>item.id===product.id);
  existing?existing.qty++:cart.push({...product,qty:1});
  renderCart();showToast(`${product.name} added to your bag`);
});
document.getElementById("cartItems").addEventListener("click",e=>{
  const btn=e.target.closest("[data-remove]");if(!btn)return;
  cart=cart.filter(item=>item.id!==Number(btn.dataset.remove));renderCart();
});
document.getElementById("filters").addEventListener("click",e=>{
  const btn=e.target.closest("[data-filter]");if(!btn)return;
  document.querySelectorAll(".filter").forEach(el=>el.classList.toggle("active",el===btn));
  renderProducts(btn.dataset.filter);
});
document.querySelectorAll(".category-card").forEach(card=>card.addEventListener("click",()=>{
  const filter=card.dataset.filter;document.querySelectorAll(".filter").forEach(el=>el.classList.toggle("active",el.dataset.filter===filter));renderProducts(filter);
}));
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",()=>showToast(cart.length?"Demo only — checkout is not connected yet.":"Your bag is empty."));
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("nav").classList.toggle("show"));
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("show")));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart();});
renderProducts();renderCart();
