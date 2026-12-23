// Supabase browser connection. Publishable key is designed for browser use.
const SUPABASE_URL = "https://utnqjuyoessjxnfyemwt.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_wl4-h99ex8is07IiX3g76Q_i6QLEE1f";
const supabaseClient = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY) : null;

async function checkSupabaseConnection() {
  const status = document.getElementById("dbStatus");
  if (!status) return;
  if (!supabaseClient) { status.textContent = "Library belum termuat"; return; }
  try {
    const { error } = await supabaseClient.from("products").select("id").limit(1);
    if (error) { status.textContent = "Koneksi aktif; tabel/policy perlu dicek"; console.warn("Supabase products check:", error.message); }
    else { status.textContent = "Terhubung"; }
  } catch (err) { status.textContent = "Belum terhubung"; console.warn("Supabase connection check:", err); }
}

// Heliaa Store starter storefront.
// Demo catalog and cart only. Connect a secure backend before accepting real orders.
const ADMIN_WHATSAPP = "6281288393381"; // GANTI dengan nomor WhatsApp admin, format internasional tanpa +
let products = [];

async function loadProducts() {
  try {
    const response = await fetch("/api/products");
    const result = await response.json();

    if (!response.ok || !result.success || !Array.isArray(result.data)) {
      throw new Error("Gagal mengambil katalog Omnisaku");
    }

    products = result.data.map(p => ({
      id: String(p.variant_id),
      name: p.name || p.product,
      category: p.type === "game"
        ? "Top Up All Game"
        : "Aplikasi Premium",
      desc: p.note || p.product,
      price: Number(p.price),
      stock: Number(p.stock || 0),
      image: p.detail?.image_url || p.image_url || "",
      original: p
    }));

    renderProducts();
  } catch (error) {
    console.error(error);
    toast("Katalog produk gagal dimuat");
  }
}
let cart = JSON.parse(localStorage.getItem("heliaa_cart") || "[]");
let activeCategory = "Semua";
const rupiah = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
const $ = id => document.getElementById(id);
function save(){localStorage.setItem("heliaa_cart",JSON.stringify(cart));renderCart();$("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0)}
function renderProducts(){
  const q=$("searchInput").value.trim().toLowerCase();
  const list=products.filter(p=>(activeCategory==="Semua"||p.category===activeCategory)&&(`${p.name} ${p.category} ${p.desc}`.toLowerCase().includes(q)));
  $("productGrid").innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-art">${p.mark}</div><div class="product-category">${p.category.toUpperCase()}</div><h3>${p.name}</h3><p>${p.desc}</p><div class="product-foot"><span class="price">${rupiah(p.price)}</span><button class="add-btn" data-add="${p.id}">+ Keranjang</button></div></article>`).join(""):`<p>Produk tidak ditemukan.</p>`;
  document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>add(b.dataset.add)));
}
function add(id){const p=products.find(x=>x.id===id);const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({...p,qty:1});save();toast("Produk ditambahkan ke keranjang")}
function change(id,d){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=d;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);save()}
function renderCart(){
  $("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
  $("cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><div><b>${x.name}</b><small>${rupiah(x.price)} × ${x.qty}</small></div><div class="qty-controls"><button data-change="${x.id}" data-d="-1">−</button><span>${x.qty}</span><button data-change="${x.id}" data-d="1">+</button></div></div>`).join(""):`<div class="empty-cart">Keranjangmu masih kosong.</div>`;
  document.querySelectorAll("[data-change]").forEach(b=>b.addEventListener("click",()=>change(b.dataset.change,Number(b.dataset.d))));
  $("cartTotal").textContent=rupiah(cart.reduce((s,x)=>s+x.price*x.qty,0));
}
function openCart(){$("overlay").classList.add("show");$("cartDrawer").classList.add("show")}
function closeCart(){$("overlay").classList.remove("show");$("cartDrawer").classList.remove("show")}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),1900)}
$("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
$("searchInput").addEventListener("input",renderProducts);
$("cartOpen").addEventListener("click",openCart);$("cartClose").addEventListener("click",closeCart);$("overlay").addEventListener("click",closeCart);
$("checkoutBtn").addEventListener("click",()=>{
  if(!cart.length){toast("Keranjang masih kosong");return}
  if(ADMIN_WHATSAPP==="6281234567890"){toast("Atur nomor WhatsApp admin di app.js terlebih dahulu");return}
  const lines=cart.map(x=>`- ${x.name} x${x.qty}: ${rupiah(x.price*x.qty)}`).join("\n");
  const total=rupiah(cart.reduce((s,x)=>s+x.price*x.qty,0));
  const msg=`Halo admin Heliaa Store, saya ingin konfirmasi pesanan:\n${lines}\nTotal sementara: ${total}\nMohon konfirmasi ketersediaan, lisensi, dan instruksi pembayaran.`;
  window.open(`https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(msg)}`,"_blank");
});
$("helpWhatsApp").href=`https://wa.me/${ADMIN_WHATSAPP}`;
$("year").textContent=new Date().getFullYear();
$("searchToggle").addEventListener("click",()=>{$("searchInput").focus();$("produk").scrollIntoView({behavior:"smooth"})});
renderProducts();save();checkSupabaseConnection();
