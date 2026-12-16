"use client";
import { useState, useEffect } from "react";

const RESTOS = [
  { id: "kyass", name: "Kyass Grill", quartier: "ACI 2000", time: "20-30 min", rating: "4.9", lat: 12.639, lng: -8.002, img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80" },
  { id: "savane", name: "Maquis La Savane", quartier: "Hippodrome", time: "25-35 min", rating: "4.7", lat: 12.645, lng: -7.992, img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80" },
  { id: "chezami", name: "Chez Ami Burger", quartier: "Badalabougou", time: "15-25 min", rating: "4.8", lat: 12.625, lng: -7.985, img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80" },
];

const LIVREURS = [
  { name: "Moussa Diallo", phone: "70 12 34 56", moto: "Moto - DK 1234 BM", rating: "4.9", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" },
  { name: "Ibrahim Traoré", phone: "76 98 76 54", moto: "Moto - DK 5678 BM", rating: "4.8", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80" },
  { name: "Abdoulaye Koné", phone: "65 45 32 10", moto: "Moto - DK 9012 BM", rating: "5.0", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80" },
];

const DISHES = [
  { id: 1, resto: "kyass", name: "Bucket 9pcs Poulet", desc: "9 morceaux poulet, frites, 2 boissons", price: 12000, cat: "Poulet", isPoulet: true, img: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600&q=80" },
  { id: 2, resto: "kyass", name: "Poulet Frit Epice", desc: "Poulet frit epice, sauce piquante", price: 6500, cat: "Poulet", isPoulet: true, img: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=600&q=80" },
  { id: 3, resto: "kyass", name: "Menu 2 Morceaux", desc: "2 morceaux poulet + frites", price: 3500, cat: "Poulet", isPoulet: true, img: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=600&q=80" },
  { id: 4, resto: "kyass", name: "Poulet Braisé Grillé", desc: "Poulet grillé, marinade épicée", price: 7000, cat: "Poulet", isPoulet: true, img: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=600&q=80" },
  { id: 5, resto: "kyass", name: "Tenders Poulet 6pcs", desc: "6 tenders croustillants, sauce au choix", price: 4500, cat: "Poulet", isPoulet: true, img: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=600&q=80" },
  { id: 6, resto: "kyass", name: "Wings Poulet Piquant", desc: "Ailes de poulet piquantes, frites", price: 5500, cat: "Poulet", isPoulet: true, img: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600&q=80" },
  { id: 7, resto: "kyass", name: "Poulet Entier Grillé", desc: "Poulet entier grillé, frites, salade", price: 10000, cat: "Poulet", isPoulet: true, img: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600&q=80" },
  { id: 8, resto: "kyass", name: "Brochettes Poulet", desc: "Brochettes poulet, oignon, poivron", price: 5000, cat: "Poulet", isPoulet: true, img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80" },
  { id: 9, resto: "kyass", name: "Frites Maison", desc: "Frites croustillantes, sauce", price: 2000, cat: "Snacks", isPoulet: false, img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" },
  { id: 10, resto: "kyass", name: "Alloco + Poulet", desc: "Banane plantain, poulet", price: 4500, cat: "Poulet", isPoulet: true, img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80" },
  { id: 11, resto: "savane", name: "Attiéké au Poisson", desc: "Attiéké, poisson grillé, oignon", price: 4500, cat: "Attiéké", isPoulet: false, img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&q=80" },
  { id: 12, resto: "savane", name: "Jollof Rice", desc: "Riz, tomates & epices", price: 2500, cat: "Riz", isPoulet: false, img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600&q=80" },
  { id: 13, resto: "savane", name: "Riz Gras", desc: "Riz gras, viande", price: 2800, cat: "Riz", isPoulet: false, img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80" },
  { id: 14, resto: "savane", name: "Attiéké Poulet", desc: "Attiéké, poulet braisé", price: 5000, cat: "Attiéké", isPoulet: true, img: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600&q=80" },
  { id: 15, resto: "savane", name: "Poisson Braisé", desc: "Poisson braisé, attieké, oignon", price: 6000, cat: "Attiéké", isPoulet: false, img: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=600&q=80" },
  { id: 16, resto: "savane", name: "Sauce Arachide + Riz", desc: "Sauce arachide, riz blanc, viande", price: 3500, cat: "Riz", isPoulet: false, img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&q=80" },
  { id: 17, resto: "savane", name: "Tô + Sauce Gombo", desc: "Tô, sauce gombo, viande", price: 3000, cat: "Riz", isPoulet: false, img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80" },
  { id: 18, resto: "savane", name: "Alloco", desc: "Banane plantain frite, piment", price: 2500, cat: "Snacks", isPoulet: false, img: "https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?w=600&q=80" },
  { id: 19, resto: "savane", name: "Brochettes Boeuf", desc: "Brochettes boeuf, oignon", price: 4000, cat: "Grillés", isPoulet: false, img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=600&q=80" },
  { id: 20, resto: "savane", name: "Capitaine Braisé", desc: "Capitaine braisé, attieké", price: 8000, cat: "Attiéké", isPoulet: false, img: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=600&q=80" },
  { id: 21, resto: "chezami", name: "Burger Poulet Epice", desc: "Poulet epice, salade, mayo", price: 5500, cat: "Burger", isPoulet: true, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80" },
  { id: 22, resto: "chezami", name: "Burger Bangui", desc: "Boeuf, fromage & sauce", price: 4000, cat: "Burger", isPoulet: false, img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=80" },
  { id: 23, resto: "chezami", name: "Double Burger", desc: "Double boeuf, double fromage", price: 6500, cat: "Burger", isPoulet: false, img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&q=80" },
  { id: 24, resto: "chezami", name: "Burger Poisson", desc: "Poisson pané, salade, sauce", price: 5000, cat: "Burger", isPoulet: false, img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80" },
  { id: 25, resto: "chezami", name: "Cheese Burger", desc: "Boeuf, cheddar, salade", price: 4500, cat: "Burger", isPoulet: false, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80" },
  { id: 26, resto: "chezami", name: "Burger + Frites + Boisson", desc: "Menu complet burger", price: 7000, cat: "Burger", isPoulet: false, img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&q=80" },
  { id: 27, resto: "chezami", name: "Nuggets 8pcs", desc: "8 nuggets poulet, sauce", price: 4000, cat: "Snacks", isPoulet: true, img: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600&q=80" },
  { id: 28, resto: "chezami", name: "Shawarma Poulet", desc: "Shawarma poulet, sauce blanche", price: 4500, cat: "Snacks", isPoulet: true, img: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&q=80" },
  { id: 29, resto: "chezami", name: "Pizza Poulet", desc: "Pizza poulet, fromage, tomate", price: 8000, cat: "Snacks", isPoulet: true, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80" },
  { id: 30, resto: "chezami", name: "Milkshake Vanille", desc: "Milkshake vanille, glace", price: 2500, cat: "Boisson", isPoulet: false, img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80" },
];

const OPTIONS = [
  { id: "ketchup", label: "Ketchup", price: 0 },
  { id: "blackpepper", label: "black pepper", price: 0 },
  { id: "extraketchup", label: "extra ketchup", price: 910 },
  { id: "extrachicken", label: "Extra Chicken", price: 3500 },
  { id: "extrawings", label: "Extra Wings", price: 4200 },
];

export default function Home() {
  const [restoId, setRestoId] = useState("kyass");
  const [cat, setCat] = useState("Tout");
  const [cart, setCart] = useState<any>({});
  const [showCart, setShowCart] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [promoMsg, setPromoMsg] = useState("");
  const [selected, setSelected] = useState<any>(null);
  const [qty, setQty] = useState(1);
  const [selectedOpt, setSelectedOpt] = useState("ketchup");
  const [note, setNote] = useState("");
  const [orders, setOrders] = useState<any[]>([]);
  const [showOrders, setShowOrders] = useState(false);
  const [showMenuBook, setShowMenuBook] = useState(false);
  const [showAccount, setShowAccount] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [fNom, setFNom] = useState(""); const [fPrenom, setFPrenom] = useState("");
  const [fEmail, setFEmail] = useState(""); const [fPhone, setFPhone] = useState("");
  const [fAddr, setFAddr] = useState(""); const [fQuartier, setFQuartier] = useState("ACI 2000");
  const [fPass, setFPass] = useState(""); const [fPass2, setFPass2] = useState("");
  const [clientName, setClientName] = useState(""); const [clientPhone, setClientPhone] = useState(""); const [clientAddr, setClientAddr] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);
  const [trackingOrder, setTrackingOrder] = useState<any>(null);
  const [courierProgress, setCourierProgress] = useState(0);
  const [clientLoc, setClientLoc] = useState<any>(null);
  const [payMethod, setPayMethod] = useState("Cash");
  const [showLivreur, setShowLivreur] = useState(false);
  const [chatMsgs, setChatMsgs] = useState<any[]>([{ from: "livreur", text: "Bonjour ! Je suis ton livreur 🛵 Je suis en route !" }]);
  const [chatInput, setChatInput] = useState("");
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    if (!trackingOrder) return;
    setCourierProgress(0);
    const interval = setInterval(() => { setCourierProgress(p => p >= 100 ? 100 : p + 2); }, 1000);
    return () => clearInterval(interval);
  }, [trackingOrder]);

  const resto = RESTOS.find(r => r.id === restoId)!;
  const cats = ["Tout", "Poulet", "Burger", "Riz", "Attiéké", "Snacks", "Grillés", "Boisson"];
  const filtered = DISHES.filter(d => d.resto === restoId && (cat === "Tout" || d.cat === cat));

  let count = 0; let subtotal = 0; let pouletTotal = 0;
  for (const key in cart) { const d = DISHES.find(x => x.id === Number(key)); if (d) { count += cart[key].qty; subtotal += cart[key].total; if (d.isPoulet) pouletTotal += cart[key].total; } }
  let discount = 0;
  if (promoCode === "KYASS20") discount = Math.round(pouletTotal * 0.2);
  if (promoCode === "PROMO200") discount = 200;
  if (promoCode === "BIENVENUE") discount = 500;
  const delivery = subtotal > 0 ? 1000 : 0;
  const total = Math.max(0, subtotal + delivery - discount);

  const openDetail = (d: any) => { setSelected(d); setQty(1); setSelectedOpt("ketchup"); setNote(""); };
  const addFromDetail = () => { if (!selected) return; const opt = OPTIONS.find(o => o.id === selectedOpt); const dt = (selected.price + (opt?.price || 0)) * qty; const n: any = { ...cart }; if (n[selected.id]) { n[selected.id].qty += qty; n[selected.id].total += dt; } else { n[selected.id] = { qty, total: dt, name: selected.name, opt: opt?.label }; } setCart(n); setSelected(null); };
  const changeCart = (id: number, delta: number) => { const n: any = { ...cart }; if (!n[id]) return; n[id].qty += delta; if (n[id].qty <= 0) delete n[id]; setCart(n); };
  const applyPromo = () => { const v = promoInput.trim().toUpperCase(); if (v === "KYASS20") { setPromoCode(v); setPromoMsg("✅ KYASS20 appliqué ! -20% sur Poulet"); } else if (v === "PROMO200") { setPromoCode(v); setPromoMsg("✅ PROMO200 appliqué ! -200 FCFA"); } else if (v === "BIENVENUE") { setPromoCode(v); setPromoMsg("✅ BIENVENUE appliqué ! -500 FCFA"); } else { setPromoCode(""); setPromoMsg("❌ Code invalide. Essaie KYASS20"); } };
  const shareLocation = () => {
    if (!navigator.geolocation) { alert("Ton téléphone ne supporte pas la localisation"); return; }
    navigator.geolocation.getCurrentPosition((pos) => {
      setClientLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      setClientAddr(`Position GPS : ${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`);
      alert("✅ Position partagée ! Le livreur voit où tu es 📍");
    }, () => { alert("Active la localisation et réessaie"); });
  };
  const sendChat = (text: string) => {
    if (!text) return;
    setChatMsgs(prev => [...prev, { from: "moi", text }]);
    setChatInput("");
    setTimeout(() => { setChatMsgs(prev => [...prev, { from: "livreur", text: "Ok compris 👍 J'arrive !" }]); }, 1000);
  };
  const confirmOrder = () => {
    if (count === 0) return;
    const num = "KYASS-" + Math.floor(100000 + Math.random() * 900000);
    const livreur = LIVREURS[Math.floor(Math.random() * LIVREURS.length)];
    const newOrder = { id: num, resto: resto.name, restoId: resto.id, items: Object.keys(cart).map(k => cart[k].name + " x" + cart[k].qty).join(", "), total, payMethod, name: clientName || (user ? user.prenom + " " + user.nom : "Client"), phone: clientPhone || (user ? user.phone : ""), addr: clientAddr || (user ? user.addr : resto.quartier), status: "En préparation", date: new Date().toLocaleTimeString(), livreur };
    setOrders([newOrder, ...orders]); setCart({}); setPromoCode(""); setShowCart(false); setShowCheckout(false); setShowOrders(true); alert("Commande confirmée ! " + num + " - Livreur : " + livreur.name);
  };
  const advanceOrder = (id: string) => { setOrders(orders.map(o => { if (o.id !== id) return o; if (o.status === "En préparation") return { ...o, status: "En livraison 🚴" }; if (o.status === "En livraison 🚴") return { ...o, status: "Livré ✅" }; return o; })); };
  const createAccount = () => {
    if (!fNom || !fPrenom || !fEmail || !fPhone || !fAddr) { alert("Remplis tous les champs avec *"); return; }
    if (!fEmail.includes("@")) { alert("Mets un vrai email"); return; }
    if (fPass.length < 6) { alert("Mot de passe trop court, min 6"); return; }
    if (fPass !== fPass2) { alert("Les 2 mots de passe ne sont pas pareils"); return; }
    setUser({ nom: fNom, prenom: fPrenom, email: fEmail, phone: fPhone, addr: fAddr, quartier: fQuartier });
    setClientName(fPrenom + " " + fNom); setClientPhone(fPhone); setClientAddr(fAddr);
    alert("Compte créé ! Bienvenue " + fPrenom); setShowAccount(false);
  };

  const plusStyle: any = { width: 44, height: 44, borderRadius: "50%", border: "none", background: "#e11d2e", color: "#fff", fontSize: 26, fontWeight: 900, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 };
  const minusStyle: any = { ...plusStyle, width: 34, height: 34, fontSize: 20 };
  const trackResto = trackingOrder ? RESTOS.find(r => r.id === trackingOrder.restoId) || RESTOS[0] : RESTOS[0];
  const etaMin = Math.max(0, Math.round(25 * (1 - courierProgress / 100)));
  const distKm = (2.5 * (1 - courierProgress / 100)).toFixed(1);

  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh", paddingBottom: 170 }}>
      <div style={{ padding: 16 }}><div style={{ fontSize: 27, fontWeight: 900 }}>🔥 Kyass <span style={{ color: "#e11d2e" }}>Food</span></div><div style={{ color: "#aaa", fontSize: 13 }}>📍 Bamako {user ? `• Bonjour ${user.prenom}` : ""}</div></div>
      <div style={{ background: "#e11d2e", margin: "0 16px", padding: 14, borderRadius: 14 }}><b>-20% Poulet ce week-end 🔥</b><p style={{ fontSize: 13 }}>Code <b style={{ background: "#fff", color: "#e11d2e", padding: "2px 8px", borderRadius: 6 }}>KYASS20</b></p></div>

      <h2 style={{ padding: "16px 16px 8px" }}>🍽️ Restaurants à Bamako</h2>
      <div style={{ display: "flex", gap: 12, overflowX: "auto", padding: "0 16px 8px" }}>
        {RESTOS.map(r => (
          <div key={r.id} onClick={() => { setRestoId(r.id); setCat("Tout"); }} style={{ minWidth: 220, background: r.id === restoId ? "#e11d2e" : "#111", border: r.id === restoId ? "2px solid #fff" : "1px solid #222", borderRadius: 16, overflow: "hidden", cursor: "pointer" }}>
            <img src={r.img} alt={r.name} style={{ width: "100%", height: 90, objectFit: "cover" }} />
            <div style={{ padding: 10 }}><b>{r.name}</b><p style={{ fontSize: 12, color: r.id === restoId ? "#fff" : "#aaa" }}>📍 {r.quartier} • ⭐ {r.rating} • {r.time}</p></div>
          </div>
        ))}
      </div>

      <div style={{ background: "#111", margin: "8px 16px", padding: 14, borderRadius: 14, border: "1px solid #222" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}><b>Menu - {resto.name}</b><span style={{ color: "#e11d2e" }}>{resto.quartier}</span></div>
        <button onClick={() => setShowMenuBook(true)} style={{ background: "#e11d2e", color: "#fff", border: "none", width: "100%", padding: 12, borderRadius: 12, fontWeight: 900, marginTop: 10 }}>📖 Ouvrir le Livre de Menu complet</button>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", marginTop: 10 }}>{cats.map(c => (<button key={c} onClick={() => setCat(c)} style={{ whiteSpace: "nowrap", background: c === cat ? "#e11d2e" : "#222", color: "#fff", border: "none", padding: "8px 14px", borderRadius: 999 }}>{c}</button>))}</div>
      </div>

      {filtered.map(d => {
        const q = cart[d.id] ? cart[d.id].qty : 0;
        return (
          <div key={d.id} style={{ background: "#111", border: "1px solid #222", margin: "10px 16px", borderRadius: 18, padding: 12, display: "flex", gap: 12, alignItems: "center" }}>
            <img src={d.img} alt={d.name} style={{ width: 105, height: 105, objectFit: "cover", borderRadius: 14 }} />
            <div style={{ flex: 1 }}><h3 style={{ fontSize: 16 }}>{d.name}</h3><p style={{ color: "#aaa", fontSize: 13 }}>{d.desc}</p><div style={{ color: "#e11d2e", fontWeight: 900 }}>{d.price.toLocaleString()} FCFA</div></div>
            {q === 0 ? (<button onClick={() => openDetail(d)} style={plusStyle}>+</button>) : (<div style={{ display: "flex", gap: 8, alignItems: "center" }}><button onClick={() => changeCart(d.id, -1)} style={minusStyle}>−</button><b>{q}</b><button onClick={() => openDetail(d)} style={minusStyle}>+</button></div>)}
          </div>
        );
      })}

      {showMenuBook && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.9)", zIndex: 200, display: "flex", alignItems: "flex-end" }}>
          <div style={{ background: "#fff", color: "#111", width: "100%", maxHeight: "92vh", overflow: "auto", borderRadius: "24px 24px 0 0", padding: 20 }}>
            <button onClick={() => setShowMenuBook(false)} style={{ float: "right", background: "#111", color: "#fff", border: "none", width: 36, height: 36, borderRadius: "50%" }}>✕</button>
            <h1 style={{ textAlign: "center" }}>📖 Livre de Menu</h1><p style={{ textAlign: "center", color: "#666" }}>Kyass Food - Bamako</p>
            {RESTOS.map(r => (
              <div key={r.id} style={{ marginTop: 24 }}>
                <div style={{ background: "#111", color: "#fff", padding: 14, borderRadius: 12 }}><h2>🍽️ {r.name}</h2><p style={{ color: "#aaa", fontSize: 13 }}>📍 {r.quartier} • ⭐ {r.rating}</p></div>
                {DISHES.filter(d => d.resto === r.id).map((d, i) => (
                  <div key={d.id} style={{ display: "flex", justifyContent: "space-between", padding: "14px 12px", borderBottom: "1px solid #eee", background: i % 2 === 0 ? "#fff" : "#f9f9f9", cursor: "pointer" }} onClick={() => { setShowMenuBook(false); setRestoId(r.id); openDetail(d); }}>
                    <div><b>{d.name}</b><p style={{ color: "#666", fontSize: 12, margin: 0 }}>{d.desc}</p></div><b style={{ color: "#e11d2e", whiteSpace: "nowrap", marginLeft: 10 }}>{d.price.toLocaleString()} FCFA</b>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {selected && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.7)", zIndex: 200, display: "flex", alignItems: "flex-end" }}>
          <div style={{ background: "#fff", color: "#111", width: "100%", maxHeight: "92vh", overflow: "auto", borderRadius: "24px 24px 0 0", padding: "0 0 16px" }}>
            <div style={{ position: "relative" }}><img src={selected.img} alt={selected.name} style={{ width: "100%", height: 220, objectFit: "cover", borderRadius: "24px 24px 0 0" }} /><button onClick={() => setSelected(null)} style={{ position: "absolute", top: 12, right: 12, background: "#fff", border: "none", width: 32, height: 32, borderRadius: "50%" }}>✕</button></div>
            <div style={{ padding: "14px 16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><h2>{selected.name}</h2><div style={{ fontWeight: 900 }}>{selected.price.toLocaleString()} FCFA</div></div>
              <p style={{ color: "#666", fontSize: 14 }}>{selected.desc}</p>
              <div style={{ marginTop: 10 }}>{OPTIONS.map(o => (<label key={o.id} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid #eee" }}><span><input type="radio" name="opt" checked={selectedOpt === o.id} onChange={() => setSelectedOpt(o.id)} /> {o.label}</span><span>{o.price === 0 ? "+0 FCFA" : `+${o.price.toLocaleString()} FCFA`}</span></label>))}</div>
              <div style={{ marginTop: 16 }}><b>Add a note</b><input value={note} onChange={e => setNote(e.target.value)} placeholder="Ex: Pas trop piquant..." style={{ width: "100%", border: "1px solid #ddd", padding: 12, borderRadius: 12, marginTop: 8 }} /></div>
              <div style={{ display: "flex", gap: 10, marginTop: 18, alignItems: "center" }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center", background: "#f5f5f5", padding: "10px 12px", borderRadius: 999 }}><button onClick={() => setQty(Math.max(1, qty - 1))} style={{ border: "none", background: "none", fontSize: 20 }}>-</button><b>{qty}</b><button onClick={() => setQty(qty + 1)} style={{ border: "none", background: "none", fontSize: 20 }}>+</button></div>
                <button onClick={addFromDetail} style={{ flex: 1, background: "#16a34a", color: "#fff", border: "none", padding: 15, borderRadius: 999, fontWeight: 900 }}>Add • {((selected.price + (OPTIONS.find(o => o.id === selectedOpt)?.price || 0)) * qty).toLocaleString()} FCFA</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {count > 0 && (<div style={{ position: "fixed", left: 12, right: 12, bottom: 68, zIndex: 100 }}><button onClick={() => setShowCart(true)} style={{ width: "100%", background: "#e11d2e", color: "#fff", border: "none", padding: 16, borderRadius: 16, fontWeight: 900, display: "flex", justifyContent: "space-between" }}><span>🛒 Voir panier</span><span>{total.toLocaleString()} FCFA</span></button></div>)}

      {showCart && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.85)", zIndex: 150, display: "flex", alignItems: "flex-end" }}>
          <div style={{ background: "#141414", width: "100%", maxHeight: "92vh", overflow: "auto", borderRadius: "24px 24px 0 0", padding: 16 }}>
            <button onClick={() => setShowCart(false)} style={{ float: "right", background: "#222", color: "#fff", border: "none", width: 36, height: 36, borderRadius: "50%" }}>✕</button>
            <h2>🛒 Mon Panier - {resto.name}</h2>
            {Object.keys(cart).map(key => { const d = DISHES.find(x => x.id === Number(key)); if (!d) return null; const it = cart[key]; return (<div key={key} style={{ background: "#1c1c1c", borderRadius: 14, padding: 10, display: "flex", gap: 10, margin: "10px 0", alignItems: "center" }}><img src={d.img} alt={d.name} style={{ width: 70, height: 70, objectFit: "cover", borderRadius: 10 }} /><div style={{ flex: 1 }}><b>{d.name}</b><div style={{ color: "#aaa", fontSize: 12 }}>{it.opt}</div><b style={{ color: "#e11d2e" }}>{it.total.toLocaleString()} FCFA</b></div><b>x {it.qty}</b></div>); })}
            <h3 style={{ marginTop: 14 }}>🎟️ Code promo</h3>
            <div style={{ display: "flex", gap: 8 }}><input value={promoInput} onChange={e => setPromoInput(e.target.value)} placeholder="Ex: KYASS20" style={{ flex: 1, background: "#1f1f1f", border: "1px solid #333", color: "#fff", padding: 13, borderRadius: 12 }} /><button onClick={applyPromo} style={{ background: "#222", color: "#fff", border: "1px solid #333", padding: "0 16px", borderRadius: 12 }}>Appliquer</button></div>
            {promoMsg && <div style={{ fontSize: 13, marginTop: 6, fontWeight: 800 }}>{promoMsg}</div>}
            <div style={{ background: "#1c1c1c", borderRadius: 14, padding: 14, marginTop: 12 }}><div style={{ display: "flex", justifyContent: "space-between" }}><span>Sous-total</span><b>{subtotal.toLocaleString()} FCFA</b></div><div style={{ display: "flex", justifyContent: "space-between", marginTop: 7 }}><span>Livraison</span><b>{delivery.toLocaleString()} FCFA</b></div><div style={{ display: "flex", justifyContent: "space-between", marginTop: 7 }}><span>Réduction</span><b style={{ color: "#22c55e" }}>-{discount.toLocaleString()} FCFA</b></div><div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 20, fontWeight: 900 }}><span>Total</span><span style={{ color: "#e11d2e" }}>{total.toLocaleString()} FCFA</span></div></div>
            {!showCheckout ? (<button onClick={() => setShowCheckout(true)} style={{ background: "#e11d2e", color: "#fff", border: "none", width: "100%", padding: 15, borderRadius: 14, fontWeight: 900, marginTop: 10 }}>Commander • {total.toLocaleString()} FCFA</button>) : (<>
              <input value={clientName} onChange={e => setClientName(e.target.value)} placeholder="Ton nom" style={{ width: "100%", background: "#1f1f1f", border: "1px solid #333", color: "#fff", padding: 13, borderRadius: 12, marginTop: 10 }} />
              <input value={clientPhone} onChange={e => setClientPhone(e.target.value)} placeholder="Ton numéro" style={{ width: "100%", background: "#1f1f1f", border: "1px solid #333", color: "#fff", padding: 13, borderRadius: 12, marginTop: 7 }} />
              <input value={clientAddr} onChange={e => setClientAddr(e.target.value)} placeholder="Ton adresse à Bamako" style={{ width: "100%", background: "#1f1f1f", border: "1px solid #333", color: "#fff", padding: 13, borderRadius: 12, marginTop: 7 }} />
              <button onClick={shareLocation} style={{ background: "#2563eb", color: "#fff", border: "none", width: "100%", padding: 13, borderRadius: 12, fontWeight: 900, marginTop: 7 }}>📍 Utiliser ma localisation exacte</button>
              {clientLoc && <p style={{ color: "#22c55e", fontSize: 13, marginTop: 6 }}>✅ Position envoyée : {clientLoc.lat.toFixed(5)}, {clientLoc.lng.toFixed(5)}</p>}
              <h3 style={{ marginTop: 14 }}>💰 Comment tu veux payer ?</h3>
              <div style={{ display: "flex", gap: 8 }}>
                {["Cash", "Orange Money", "Wave"].map(m => (
                  <button key={m} onClick={() => setPayMethod(m)} style={{ flex: 1, background: payMethod === m ? "#e11d2e" : "#222", color: "#fff", border: "none", padding: 12, borderRadius: 12, fontWeight: 900 }}>{m === "Cash" ? "💵 Cash" : m === "Orange Money" ? "🟠 Orange Money" : "🔵 Wave"}</button>
                ))}
              </div>
              <button onClick={confirmOrder} style={{ background: "#16a34a", color: "#fff", border: "none", width: "100%", padding: 15, borderRadius: 14, fontWeight: 900, marginTop: 10 }}>Confirmer • {total.toLocaleString()} FCFA</button>
            </>)}
          </div>
        </div>
      )}

      {showOrders && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.85)", zIndex: 150, display: "flex", alignItems: "flex-end" }}>
          <div style={{ background: "#141414", width: "100%", maxHeight: "92vh", overflow: "auto", borderRadius: "24px 24px 0 0", padding: 16 }}>
            <button onClick={() => setShowOrders(false)} style={{ float: "right", background: "#222", color: "#fff", border: "none", width: 36, height: 36, borderRadius: "50%" }}>✕</button>
            <h2>📦 Mes Commandes</h2>
            {orders.length === 0 && <p style={{ color: "#888", textAlign: "center", padding: 20 }}>Tu n'as pas encore de commande.</p>}
            {orders.map(o => (
              <div key={o.id} style={{ background: "#1c1c1c", borderRadius: 14, padding: 14, margin: "12px 0" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}><b>{o.id}</b><b style={{ color: "#e11d2e" }}>{o.total.toLocaleString()} FCFA</b></div>
                <p style={{ color: "#aaa", fontSize: 13, marginTop: 6 }}>🍽️ {o.resto} • {o.items}</p>
                <p style={{ fontSize: 13 }}>📍 {o.addr} • 👤 {o.name}</p>
                <p style={{ fontSize: 13, color: "#22c55e", fontWeight: 800 }}>💰 Payé par : {o.payMethod || "Cash"}</p>
                <div style={{ marginTop: 10, background: "#222", padding: 10, borderRadius: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}><b>{o.status}</b>{o.status !== "Livré ✅" && <button onClick={() => advanceOrder(o.id)} style={{ background: "#e11d2e", color: "#fff", border: "none", padding: "8px 12px", borderRadius: 999, fontWeight: 800 }}>Suivant ➜</button>}</div>
                {o.livreur && (
                  <div style={{ marginTop: 12, background: "#0f0f0f", border: "1px solid #333", padding: 12, borderRadius: 12, display: "flex", gap: 12, alignItems: "center" }}>
                    <img src={o.livreur.img} alt={o.livreur.name} style={{ width: 55, height: 55, borderRadius: "50%", objectFit: "cover" }} />
                    <div style={{ flex: 1 }}><b>🛵 {o.livreur.name}</b><p style={{ color: "#aaa", fontSize: 12, margin: 0 }}>⭐ {o.livreur.rating} • {o.livreur.moto}</p><p style={{ color: "#aaa", fontSize: 12, margin: 0 }}>📞 {o.livreur.phone}</p></div>
                    <button onClick={() => alert("Appel " + o.livreur.name + " : " + o.livreur.phone)} style={{ background: "#16a34a", color: "#fff", border: "none", padding: "8px 12px", borderRadius: 999, fontWeight: 800 }}>📞</button>
                  </div>
                )}
                <button onClick={() => { setTrackingOrder(o); setShowOrders(false); }} style={{ background: "#e11d2e", color: "#fff", border: "none", width: "100%", padding: 12, borderRadius: 12, fontWeight: 900, marginTop: 10 }}>📍 Suivre mon livreur en live</button>
                <button onClick={() => { setTrackingOrder(o); setShowOrders(false); setShowChat(true); }} style={{ background: "#fff", color: "#111", border: "none", width: "100%", padding: 12, borderRadius: 12, fontWeight: 900, marginTop: 8 }}>💬 Chatter avec le livreur - comme Uber</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {trackingOrder && (
        <div style={{ position: "fixed", inset: 0, background: "#000", zIndex: 300, overflow: "auto", paddingBottom: 20 }}>
          <div style={{ padding: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <button onClick={() => setTrackingOrder(null)} style={{ background: "#222", color: "#fff", border: "none", padding: "8px 14px", borderRadius: 999 }}>← Retour</button>
            <b>Suivi {trackingOrder.id}</b><span style={{ background: "#e11d2e", padding: "4px 10px", borderRadius: 999, fontSize: 12 }}>{trackingOrder.status}</span>
          </div>
          <div style={{ margin: "0 16px", borderRadius: 18, overflow: "hidden", border: "2px solid #222", position: "relative", height: 300, background: "#ddd" }}>
            <iframe title="Carte Bamako" src={`https://www.openstreetmap.org/export/embed.html?bbox=${trackResto.lng - 0.03},${trackResto.lat - 0.02},${trackResto.lng + 0.03},${trackResto.lat + 0.02}&layer=map&marker=${trackResto.lat},${trackResto.lng}`} style={{ width: "100%", height: "100%", border: 0 }} />
            <div style={{ position: "absolute", top: 12, left: 12, background: "#fff", color: "#111", padding: "8px 12px", borderRadius: 12, fontSize: 12, fontWeight: 800 }}>🍽️ {trackResto.name} - {trackResto.quartier}</div>
            <div style={{ position: "absolute", bottom: 12, left: 12, background: "#fff", color: "#111", padding: "8px 12px", borderRadius: 12, fontSize: 12, fontWeight: 800 }}>🏠 Toi : {trackingOrder.addr}</div>
            <div style={{ position: "absolute", top: `${20 + courierProgress * 0.5}%`, left: `${15 + courierProgress * 0.6}%`, background: "#e11d2e", color: "#fff", padding: "10px 12px", borderRadius: "50%", fontSize: 22 }}>🛵</div>
          </div>
          <div style={{ margin: "16px", background: "#111", padding: 16, borderRadius: 16, border: "1px solid #222" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><b>🛵 Livreur en route</b><b style={{ color: "#22c55e" }}>{courierProgress}%</b></div>
            <div style={{ background: "#222", height: 10, borderRadius: 999, overflow: "hidden", marginTop: 8 }}><div style={{ width: `${courierProgress}%`, background: "#e11d2e", height: "100%" }} /></div>
            <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
              <div style={{ flex: 1, background: "#1c1c1c", padding: 12, borderRadius: 12, textAlign: "center" }}><div style={{ fontSize: 18, fontWeight: 900 }}>{distKm} km</div><div style={{ fontSize: 12, color: "#aaa" }}>Distance</div></div>
              <div style={{ flex: 1, background: "#1c1c1c", padding: 12, borderRadius: 12, textAlign: "center" }}><div style={{ fontSize: 18, fontWeight: 900 }}>{etaMin} min</div><div style={{ fontSize: 12, color: "#aaa" }}>Arrivée</div></div>
              <button onClick={() => setShowChat(true)} style={{ flex: 1, background: "#fff", color: "#111", border: "none", padding: 12, borderRadius: 12, fontWeight: 900 }}>💬 Chat</button>
            </div>
          </div>
          <button onClick={shareLocation} style={{ background: "#2563eb", color: "#fff", border: "none", width: "calc(100% - 32px)", margin: "0 16px", padding: 14, borderRadius: 14, fontWeight: 900 }}>📍 Partager ma localisation exacte avec le livreur</button>
          {clientLoc && <p style={{ textAlign: "center", color: "#22c55e", fontSize: 13 }}>✅ Position envoyée : {clientLoc.lat.toFixed(5)}, {clientLoc.lng.toFixed(5)}</p>}
          <p style={{ textAlign: "center", color: "#aaa", fontSize: 12, marginTop: 12 }}>Le client voit la position du livreur ici 👆 • Clique sur Chat pour parler</p>
        </div>
      )}

      {/* ===== CHAT UBER STYLE - LIVREUR <-> CLIENT ===== */}
      {showChat && trackingOrder && (
        <div style={{ position: "fixed", inset: 0, background: "#fff", color: "#111", zIndex: 400, display: "flex", flexDirection: "column" }}>
          {/* Header comme ta vidéo Uber - Photo + Nom + Moto + Appel */}
          <div style={{ padding: 12, display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid #eee", background: "#fff" }}>
            <button onClick={() => setShowChat(false)} style={{ background: "none", border: "none", fontSize: 22 }}>✕</button>
            <img src={trackingOrder.livreur?.img} alt={trackingOrder.livreur?.name} style={{ width: 48, height: 48, borderRadius: "50%", objectFit: "cover" }} />
            <div style={{ flex: 1 }}>
              <b style={{ fontSize: 16 }}>{trackingOrder.livreur?.name || "Livreur"}</b>
              <p style={{ fontSize: 12, color: "#666", margin: 0 }}>{trackingOrder.livreur?.moto || "Moto"} • ⭐ {trackingOrder.livreur?.rating}</p>
              <p style={{ fontSize: 11, color: "#22c55e", margin: 0 }}>● En ligne - à {distKm} km de toi - {etaMin} min</p>
            </div>
            <button onClick={() => alert("Appel " + trackingOrder.livreur?.name + " : " + trackingOrder.livreur?.phone)} style={{ background: "#111", color: "#fff", border: "none", width: 44, height: 44, borderRadius: "50%", fontSize: 18 }}>📞</button>
          </div>

          {/* Petite carte en haut comme Uber - pour voir où est le livreur */}
          <div style={{ height: 110, position: "relative", overflow: "hidden", background: "#ddd" }}>
            <iframe title="Mini carte" src={`https://www.openstreetmap.org/export/embed.html?bbox=${trackResto.lng - 0.02},${trackResto.lat - 0.015},${trackResto.lng + 0.02},${trackResto.lat + 0.015}&layer=map&marker=${trackResto.lat},${trackResto.lng}`} style={{ width: "100%", height: "100%", border: 0 }} />
            <div style={{ position: "absolute", top: 8, left: 8, background: "#fff", padding: "6px 10px", borderRadius: 999, fontSize: 11, fontWeight: 800, boxShadow: "0 2px 8px rgba(0,0,0,.2)" }}>🛵 Livreur à {distKm} km • {etaMin} min</div>
            <div style={{ position: "absolute", bottom: 8, right: 8, background: "#111", color: "#fff", padding: "6px 10px", borderRadius: 999, fontSize: 11, fontWeight: 800 }}>📍 {trackingOrder.addr}</div>
          </div>

          {/* Message jaune traduction - comme ta vidéo */}
          <div style={{ background: "#FEF3C7", padding: "12px 16px", fontSize: 13, color: "#111" }}>
            You can now chat in any language, and we'll translate it.<br />
            <b>Tu peux écrire en Bambara, Français, Anglais - on traduit pour le livreur.</b>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflow: "auto", padding: 16, background: "#fff" }}>
            <p style={{ textAlign: "center", color: "#888", fontSize: 12 }}>Start your conversation with {trackingOrder.livreur?.name}</p>
            {chatMsgs.map((m, i) => (
              <div key={i} style={{ textAlign: m.from === "moi" ? "right" : "left", margin: "8px 0" }}>
                <span style={{ display: "inline-block", background: m.from === "moi" ? "#000" : "#F3F4F6", color: m.from === "moi" ? "#fff" : "#111", padding: "10px 14px", borderRadius: 18, fontSize: 15, maxWidth: "80%" }}>{m.text}</span>
              </div>
            ))}
          </div>

          {/* Boutons rapides comme Uber - I'm here / On my way / Where are you */}
          <div style={{ padding: "8px 16px", display: "flex", gap: 8, overflowX: "auto", background: "#fff" }}>
            <button onClick={() => sendChat("👋 I'm here - N bɛ yan - Je suis là")} style={{ whiteSpace: "nowrap", background: "#E5E7EB", border: "none", padding: "10px 16px", borderRadius: 999, fontWeight: 700 }}>👋 I'm here - Je suis là</button>
            <button onClick={() => sendChat("N bɛ ka na - On my way - J'arrive")} style={{ whiteSpace: "nowrap", background: "#E5E7EB", border: "none", padding: "10px 16px", borderRadius: 999, fontWeight: 700 }}>On my way - J'arrive</button>
            <button onClick={() => sendChat("Where are you ? - I bɛ min ? - Tu es où ?")} style={{ whiteSpace: "nowrap", background: "#E5E7EB", border: "none", padding: "10px 16px", borderRadius: 999, fontWeight: 700 }}>Where are you ? - Tu es où ?</button>
            <button onClick={() => sendChat("N bɛ da la - Je suis à la porte")} style={{ whiteSpace: "nowrap", background: "#E5E7EB", border: "none", padding: "10px 16px", borderRadius: 999, fontWeight: 700 }}>🏠 N bɛ da la - À la porte</button>
            <button onClick={() => sendChat("I ka n wélé - Appelle-moi")} style={{ whiteSpace: "nowrap", background: "#E5E7EB", border: "none", padding: "10px 16px", borderRadius: 999, fontWeight: 700 }}>📞 I ka n wélé - Appelle-moi</button>
            <button onClick={() => sendChat("I ni cé - Merci")} style={{ whiteSpace: "nowrap", background: "#E5E7EB", border: "none", padding: "10px 16px", borderRadius: 999, fontWeight: 700 }}>🙏 I ni cé - Merci</button>
          </div>

          {/* Gros boutons pour celui qui ne sait pas écrire */}
          <div style={{ padding: "0 16px 8px", display: "flex", gap: 8 }}>
            <button onClick={() => alert("Appel " + trackingOrder.livreur?.name + " : " + trackingOrder.livreur?.phone)} style={{ flex: 1, background: "#16a34a", color: "#fff", border: "none", padding: 13, borderRadius: 999, fontWeight: 900 }}>📞 APPELER</button>
            <button onClick={() => { sendChat("🎤 Message vocal du client - Écoute-moi"); alert("🎤 Parle maintenant... Vocal envoyé !"); }} style={{ flex: 1, background: "#e11d2e", color: "#fff", border: "none", padding: 13, borderRadius: 999, fontWeight: 900 }}>🎤 VOCAL - Parler</button>
            <button onClick={() => { shareLocation(); sendChat("📍 Je t'ai partagé ma position exacte - Regarde la carte"); }} style={{ flex: 1, background: "#2563eb", color: "#fff", border: "none", padding: 13, borderRadius: 999, fontWeight: 900 }}>📍 MA POSITION</button>
          </div>

          {/* Barre écrire comme Uber */}
          <div style={{ padding: "8px 16px 16px", display: "flex", gap: 8, alignItems: "center", borderTop: "1px solid #eee", background: "#fff" }}>
            <button style={{ background: "none", border: "none", fontSize: 22 }}>📷</button>
            <input value={chatInput} onChange={e => setChatInput(e.target.value)} placeholder="Type your message - Écris ici..." style={{ flex: 1, background: "#F3F4F6", border: "none", padding: 13, borderRadius: 999 }} />
            <button onClick={() => sendChat(chatInput)} style={{ background: "#111", color: "#fff", border: "none", width: 42, height: 42, borderRadius: "50%", fontSize: 16 }}>➤</button>
          </div>
        </div>
      )}

      {showLivreur && (
        <div style={{ position: "fixed", inset: 0, background: "#000", zIndex: 300, overflow: "auto", padding: 16 }}>
          <button onClick={() => setShowLivreur(false)} style={{ background: "#222", color: "#fff", border: "none", padding: "8px 14px", borderRadius: 999 }}>← Retour</button>
          <h2 style={{ marginTop: 12 }}>🛵 App Livreur - Kyass Food</h2>
          <p style={{ color: "#aaa", fontSize: 13 }}>Tu es livreur ? Tu vois ici toutes les commandes à livrer.</p>
          {orders.length === 0 && <p style={{ color: "#888", textAlign: "center", padding: 20 }}>Aucune commande pour le moment.</p>}
          {orders.map(o => (
            <div key={o.id} style={{ background: "#111", border: "1px solid #222", borderRadius: 14, padding: 14, margin: "12px 0" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><b>{o.id}</b><b style={{ color: "#e11d2e" }}>{o.total.toLocaleString()} FCFA</b></div>
              <p style={{ color: "#aaa", fontSize: 13, marginTop: 6 }}>🍽️ {o.resto} • {o.items}</p>
              <p style={{ fontSize: 13 }}>👤 {o.name} - 📞 {o.phone}</p>
              <p style={{ fontSize: 13 }}>📍 {o.addr}</p>
              <p style={{ fontSize: 13 }}>💰 {o.payMethod || "Cash"} • Statut : <b>{o.status}</b></p>
              {o.livreur && <p style={{ fontSize: 13 }}>🛵 Livreur : {o.livreur.name} - {o.livreur.phone}</p>}
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                <button onClick={() => { setOrders(orders.map(x => x.id === o.id ? { ...x, status: "En livraison 🚴" } : x)); alert("Tu as pris la commande " + o.id); }} style={{ flex: 1, background: "#2563eb", color: "#fff", border: "none", padding: 12, borderRadius: 12, fontWeight: 900 }}>✅ J'ai pris</button>
                <button onClick={() => { setOrders(orders.map(x => x.id === o.id ? { ...x, status: "Livré ✅" } : x)); alert("Livraison terminée !"); }} style={{ flex: 1, background: "#16a34a", color: "#fff", border: "none", padding: 12, borderRadius: 12, fontWeight: 900 }}>🏠 Je suis arrivé</button>
              </div>
              <button onClick={() => alert("Appel client : " + o.phone)} style={{ background: "#222", color: "#fff", border: "1px solid #333", width: "100%", padding: 12, borderRadius: 12, marginTop: 8, fontWeight: 900 }}>📞 Appeler le client</button>
              <button onClick={() => { setTrackingOrder(o); setShowChat(true); }} style={{ background: "#fff", color: "#111", border: "none", width: "100%", padding: 12, borderRadius: 12, marginTop: 8, fontWeight: 900 }}>💬 Chatter avec le client</button>
            </div>
          ))}
        </div>
      )}

      {showAccount && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.85)", zIndex: 150, display: "flex", alignItems: "flex-end" }}>
          <div style={{ background: "#141414", width: "100%", maxHeight: "92vh", overflow: "auto", borderRadius: "24px 24px 0 0", padding: 16 }}>
            <button onClick={() => setShowAccount(false)} style={{ float: "right", background: "#222", color: "#fff", border: "none", width: 36, height: 36, borderRadius: "50%" }}>✕</button>
            <h2>👤 Créer mon compte</h2>
            {user ? (
              <div style={{ background: "#1c1c1c", padding: 16, borderRadius: 14, marginTop: 12 }}><p>✅ Connecté</p><p style={{ marginTop: 8 }}><b>Nom :</b> {user.prenom} {user.nom}</p><p><b>Email :</b> {user.email}</p><p><b>Tél :</b> {user.phone}</p><p><b>Adresse :</b> {user.addr}</p><p><b>Quartier :</b> {user.quartier}</p><button onClick={() => setUser(null)} style={{ background: "#222", color: "#fff", border: "1px solid #333", width: "100%", padding: 12, borderRadius: 12, marginTop: 12 }}>Se déconnecter</button></div>
            ) : (
              <>
                <label style={{ display: "block", marginTop: 14, fontSize: 13, fontWeight: 800 }}>Nom *</label><input value={fNom} onChange={e => setFNom(e.target.value)} placeholder="Ex: Diallo" style={{ width: "100%", background: "#1f1f1f", border: "1px solid #333", color: "#fff", padding: 13, borderRadius: 12, marginTop: 4 }} />
                <label style={{ display: "block", marginTop: 10, fontSize: 13, fontWeight: 800 }}>Prénom *</label><input value={fPrenom} onChange={e => setFPrenom(e.target.value)} placeholder="Ex: Moussa" style={{ width: "100%", background: "#1f1f1f", border: "1px solid #333", color: "#fff", padding: 13, borderRadius: 12, marginTop: 4 }} />
                <label style={{ display: "block", marginTop: 10, fontSize: 13, fontWeight: 800 }}>Adresse e-mail *</label><input value={fEmail} onChange={e => setFEmail(e.target.value)} placeholder="Ex: moussa@gmail.com" type="email" style={{ width: "100%", background: "#1f1f1f", border: "1px solid #333", color: "#fff", padding: 13, borderRadius: 12, marginTop: 4 }} />
                <label style={{ display: "block", marginTop: 10, fontSize: 13, fontWeight: 800 }}>Numéro de téléphone *</label><input value={fPhone} onChange={e => setFPhone(e.target.value)} placeholder="Ex: 70 00 00 00" style={{ width: "100%", background: "#1f1f1f", border: "1px solid #333", color: "#fff", padding: 13, borderRadius: 12, marginTop: 4 }} />
                <label style={{ display: "block", marginTop: 10, fontSize: 13, fontWeight: 800 }}>Adresse complète *</label><input value={fAddr} onChange={e => setFAddr(e.target.value)} placeholder="Ex: Rue 123, ACI 2000" style={{ width: "100%", background: "#1f1f1f", border: "1px solid #333", color: "#fff", padding: 13, borderRadius: 12, marginTop: 4 }} />
                <label style={{ display: "block", marginTop: 10, fontSize: 13, fontWeight: 800 }}>Quartier *</label><select value={fQuartier} onChange={e => setFQuartier(e.target.value)} style={{ width: "100%", background: "#1f1f1f", border: "1px solid #333", color: "#fff", padding: 13, borderRadius: 12, marginTop: 4 }}><option>ACI 2000</option><option>Hippodrome</option><option>Badalabougou</option><option>Hamdalaye</option><option>Kalaban</option><option>Autre</option></select>
                <label style={{ display: "block", marginTop: 10, fontSize: 13, fontWeight: 800 }}>Mot de passe *</label><input value={fPass} onChange={e => setFPass(e.target.value)} placeholder="Mot de passe" type="password" style={{ width: "100%", background: "#1f1f1f", border: "1px solid #333", color: "#fff", padding: 13, borderRadius: 12, marginTop: 4 }} />
                <label style={{ display: "block", marginTop: 10, fontSize: 13, fontWeight: 800 }}>Confirmer mot de passe *</label><input value={fPass2} onChange={e => setFPass2(e.target.value)} placeholder="Retape le mot de passe" type="password" style={{ width: "100%", background: "#1f1f1f", border: "1px solid #333", color: "#fff", padding: 13, borderRadius: 12, marginTop: 4 }} />
                <button onClick={createAccount} style={{ background: "#e11d2e", color: "#fff", border: "none", width: "100%", padding: 15, borderRadius: 14, fontWeight: 900, marginTop: 14 }}>Créer mon compte</button>
              </>
            )}
          </div>
        </div>
      )}

      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#0a0a0a", borderTop: "1px solid #222", display: "flex", justifyContent: "space-around", padding: "12px 0", zIndex: 90 }}>
        <button style={{ background: "none", border: "none", color: "#e11d2e" }}>🏠<br />Home</button>
        <button onClick={() => setShowMenuBook(true)} style={{ background: "none", border: "none", color: "#888" }}>📖<br />Menu</button>
        <button onClick={() => setShowOrders(true)} style={{ background: "none", border: "none", color: "#888" }}>🛒<br />Orders {orders.length > 0 ? `(${orders.length})` : ""}</button>
        <button onClick={() => setShowAccount(true)} style={{ background: "none", border: "none", color: "#888" }}>👤<br />Account</button>
        <button onClick={() => setShowLivreur(true)} style={{ background: "none", border: "none", color: "#888" }}>🛵<br />Livreur</button>
      </div>
    </div>
  );
}