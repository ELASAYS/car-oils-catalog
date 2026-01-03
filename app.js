const WHATSAPP='201019388501';
let products=[];
fetch('oil_shop_complete.json').then(r=>r.json()).then(d=>{products=d.products;render(products);});

function render(list){
document.getElementById('productsBody').innerHTML=list.map(p=>`
<tr>
<td>${p.product_name}</td>
<td>${p.liters} لتر</td>
<td>${p.wholesale_price} ج.م</td>
<td><button class="btn primary" onclick="order(${p.id})">طلب</button></td>
</tr>`).join('');
}

function applyFilters(){
const q=document.getElementById('searchInput').value;
const pack=document.getElementById('packFilter').value;
let list=[...products];
if(q) list=list.filter(p=>p.product_name.includes(q));
if(pack!=='all') list=list.filter(p=>String(p.liters)===pack);
render(list);
}

function order(id){
const p=products.find(x=>x.id===id);
const msg=`أنا موزع معتمد
أرغب في:
${p.product_name}
عبوة: ${p.liters} لتر
سعر الجملة؟`;
window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`);
}

function bulkInquiry(){
window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('أنا موزع معتمد وأرغب في قائمة أسعار الجملة')}`);
}
