const cart={};let cat="todo";
const $=id=>document.getElementById(id);
const money=n=>"$ "+n.toLocaleString("es-CO");
const tabs=[["todo","Todo"],["almuerzos","Almuerzos"],["sopas","Sopas y caldos"],["bebidas","Bebidas"]];
function render(){
  $("tabs").innerHTML=tabs.map(([k,l])=>`<button data-k="${k}" aria-pressed="${cat==k}">${l}</button>`).join("");
  $("list").innerHTML=MENU.map((x,i)=>cat!="todo"&&x.c!=cat?"":`<article><img src="${x.i}" alt="${x.n}"><div class="b"><h2>${x.n}</h2><p class="s">${x.s}</p><p class="d">${x.d}</p><div class="r"><span class="p">${money(x.p)}${x.o?`<s>${money(x.o)}</s>`:""}</span>${cart[i]?`<span class="qty"><button data-m="${i}" aria-label="Quitar uno">−</button>${cart[i]}<button data-a="${i}" aria-label="Agregar uno">+</button></span>`:`<button class="add" data-a="${i}">Agregar</button>`}</div></div></article>`).join("");
  let n=0,t=0;for(const i in cart){n+=cart[i];t+=cart[i]*MENU[i].p}
  $("bar").classList.toggle("on",n>0);
  $("cnt").textContent=n+(n==1?" plato":" platos");
  $("tot").textContent=money(t)+" · Pedir por WhatsApp";
  const msg="Hola Pasen Pues, quiero pedir:\n"+Object.keys(cart).map(i=>`${cart[i]} x ${MENU[i].n}`).join("\n")+"\nTotal: "+money(t)+" (sin domicilio)";
  $("send").href="https://wa.me/"+PAGE_CONFIG.whatsapp+"?text="+encodeURIComponent(msg);
}
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.k)cat=b.dataset.k;
  if(b.dataset.a!=null)cart[b.dataset.a]=(cart[b.dataset.a]||0)+1;
  if(b.dataset.m!=null){const i=b.dataset.m;if(--cart[i]<=0)delete cart[i]}
  render();
});
render();
