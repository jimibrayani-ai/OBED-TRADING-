// Hindura numero ya WhatsApp hano. Koresha format mpuzamahanga, nta + cyangwa utwatuzo.
const WHATSAPP_NUMBER = "2507XXXXXXXX";
const products = [
  {id:1,name:"Igicuruzwa cya mbere",description:"Andika ibisobanuro by'iki gicuruzwa hano.",price:15000,icon:"🛍️"},
  {id:2,name:"Igicuruzwa cya kabiri",description:"Andika ibisobanuro by'iki gicuruzwa hano.",price:22000,icon:"🎧"},
  {id:3,name:"Igicuruzwa cya gatatu",description:"Andika ibisobanuro by'iki gicuruzwa hano.",price:18000,icon:"⌚"},
  {id:4,name:"Igicuruzwa cya kane",description:"Andika ibisobanuro by'iki gicuruzwa hano.",price:30000,icon:"👟"},
  {id:5,name:"Igicuruzwa cya gatanu",description:"Andika ibisobanuro by'iki gicuruzwa hano.",price:12000,icon:"🎒"},
  {id:6,name:"Igicuruzwa cya gatandatu",description:"Andika ibisobanuro by'iki gicuruzwa hano.",price:25000,icon:"📱"}
];
let cart = JSON.parse(localStorage.getItem("obedMarketCart") || "[]");
const money = n => new Intl.NumberFormat("en-US").format(n) + " RWF";
const grid = document.getElementById("product-grid");
function renderProducts(list=products){
  if(!grid) return;
  grid.innerHTML = list.length ? list.map(p=>`<article class="product-card"><div class="product-image" aria-hidden="true">${p.icon}</div><div class="product-info"><h3>${p.name}</h3><p>${p.description}</p><div class="product-row"><span class="price">${money(p.price)}</span><button class="add-button" onclick="addToCart(${p.id})">Ongeramo +</button></div></div></article>`).join("") : '<p>Nta bicuruzwa bibonetse.</p>';
}
function saveCart(){localStorage.setItem("obedMarketCart",JSON.stringify(cart));renderCart()}
function addToCart(id){const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});saveCart()}
function removeFromCart(id){cart=cart.filter(x=>x.id!==id);saveCart()}
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0), countEl=document.getElementById("cart-count");
 if(countEl)countEl.textContent=count;
 const area=document.getElementById("cart-items"), totalEl=document.getElementById("cart-total");
 if(!area)return;
 let total=0;
 area.innerHTML=cart.length?cart.map(item=>{const p=products.find(x=>x.id===item.id);if(!p)return "";total+=p.price*item.qty;return `<div class="cart-line"><div><strong>${p.name}</strong><small>${item.qty} × ${money(p.price)}</small></div><button class="remove-item" onclick="removeFromCart(${p.id})">Kuraho</button></div>`}).join(""):'<p class="empty">Ntacyo urashyiramo.</p>';
 totalEl.textContent=money(total);
}
function toggleCart(open){document.body.classList.toggle("cart-open",open)}
document.getElementById("open-cart")?.addEventListener("click",()=>toggleCart(true));
document.getElementById("close-cart")?.addEventListener("click",()=>toggleCart(false));
document.getElementById("cart-backdrop")?.addEventListener("click",()=>toggleCart(false));
document.getElementById("checkout-button")?.addEventListener("click",()=>{
 if(!cart.length){alert("Banza ushyire igicuruzwa mu igare.");return}
 if(WHATSAPP_NUMBER.includes("X")){alert("Banza ushyire numero ya WhatsApp ya OBED MARKET muri script.js.");return}
 const lines=cart.map(i=>{const p=products.find(x=>x.id===i.id);return `${p.name} x ${i.qty} = ${money(p.price*i.qty)}`});
 const total=cart.reduce((s,i)=>s+products.find(p=>p.id===i.id).price*i.qty,0);
 const msg=encodeURIComponent("Muraho OBED MARKET, ndifuza gutumiza:\n"+lines.join("\n")+"\nIgiteranyo: "+money(total));
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`,"_blank");
});
document.getElementById("search")?.addEventListener("input",e=>{const q=e.target.value.toLowerCase();renderProducts(products.filter(p=>(p.name+" "+p.description).toLowerCase().includes(q)))});
document.getElementById("year") && (document.getElementById("year").textContent=new Date().getFullYear());
renderProducts();renderCart();
