import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator, Alert, FlatList, Image, KeyboardAvoidingView, Modal,
  Platform, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput,
  TouchableOpacity, View
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { api, setSessionCookie, clearSessionCookie } from "./src/api";

const ORANGE = "#F97316";
const INK = "#28242B";
const MUTED = "#82766D";
const BG = "#FFF9F2";
const LINE = "#F0E4D8";

const DEMO_PRODUCTS = [
  { id: "demo-1", name: "Noise Cancelling Wireless Headphones", description: "Immersive audio with up to 40 hours of battery life.", price: 6499, originalPrice: 9999, rating: 4.7, imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900", category: { name: "Electronics" }, badge: "Bestseller" },
  { id: "demo-2", name: "Everyday Running Sneakers", description: "Lightweight comfort for everyday movement.", price: 2799, originalPrice: 4999, rating: 4.5, imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900", category: { name: "Fashion" }, badge: "Top deal" },
  { id: "demo-3", name: "Smart Watch Series", description: "Track your day, calls and daily activity.", price: 3999, originalPrice: 6999, rating: 4.4, imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900", category: { name: "Electronics" } },
  { id: "demo-4", name: "Minimal Table Lamp", description: "Warm ambient lighting for your favourite corner.", price: 1599, originalPrice: 2499, rating: 4.3, imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900", category: { name: "Home & Living" } },
  { id: "demo-5", name: "Daily Skincare Essentials", description: "A gentle everyday skincare set.", price: 1199, originalPrice: 1899, rating: 4.6, imageUrl: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900", category: { name: "Beauty" } },
  { id: "demo-6", name: "Insulated Sports Bottle", description: "Double-wall bottle for workouts and travel.", price: 699, originalPrice: 1199, rating: 4.2, imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900", category: { name: "Sports" } },
  { id: "demo-7", name: "Everyday Travel Backpack", description: "Smart storage and durable everyday design.", price: 2299, originalPrice: 3499, rating: 4.5, imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900", category: { name: "Fashion" } },
  { id: "demo-8", name: "Bluetooth Smart Speaker", description: "Compact speaker with rich room-filling sound.", price: 1899, originalPrice: 2999, rating: 4.3, imageUrl: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=900", category: { name: "Electronics" } },
  { id: "demo-9", name: "Ceramic Dinner Set", description: "Modern tableware for everyday dining.", price: 2499, originalPrice: 3999, rating: 4.4, imageUrl: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=900", category: { name: "Home & Living" } },
  { id: "demo-10", name: "Yoga Training Mat", description: "Comfortable grip and cushioning for workouts.", price: 1299, originalPrice: 1999, rating: 4.5, imageUrl: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=900", category: { name: "Sports" } },
  { id: "demo-11", name: "4K Ultra HD Smart Television", description: "Crisp 4K picture, streaming apps and vivid colours.", price: 28999, originalPrice: 42999, rating: 4.6, imageUrl: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=900", category: { name: "Electronics" }, badge: "Top rated" },
  { id: "demo-12", name: "Portable Bluetooth Earbuds", description: "Compact wireless earbuds with a clear balanced sound.", price: 1499, originalPrice: 2999, rating: 4.2, imageUrl: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=900", category: { name: "Electronics" }, badge: "Deal" },
];

const CATEGORIES = ["All", "Electronics", "Fashion", "Home & Living", "Beauty", "Sports", "Accessories"];
const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");
const productCategory = (p) => typeof p.category === "string" ? p.category : p.category?.name || "General";

function Button({ title, onPress, secondary, disabled, style }) {
  return <TouchableOpacity activeOpacity={0.85} disabled={disabled} onPress={onPress}
    style={[styles.button, secondary && styles.buttonSecondary, disabled && { opacity: 0.55 }, style]}>
    <Text style={[styles.buttonText, secondary && styles.buttonSecondaryText]}>{title}</Text>
  </TouchableOpacity>;
}

function Field({ label, value, onChangeText, placeholder, secureTextEntry, keyboardType, multiline }) {
  return <View style={styles.fieldWrap}>
    {!!label && <Text style={styles.fieldLabel}>{label}</Text>}
    <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder}
      placeholderTextColor="#A99B90" secureTextEntry={secureTextEntry}
      keyboardType={keyboardType || "default"} multiline={multiline}
      textAlignVertical={multiline ? "top" : "center"}
      style={[styles.input, multiline && { height: 100, paddingTop: 12 }]} />
  </View>;
}

function ProductCard({ item, onPress, onAdd }) {
  return <View style={styles.productCard}>
    <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
      <View style={styles.productImageWrap}>
        <Image source={{ uri: item.imageUrl }} style={styles.productImage} />
        {!!item.badge && <Text style={styles.badge}>{item.badge}</Text>}
      </View>
      <Text style={styles.productCategory}>{productCategory(item).toUpperCase()}</Text>
      <Text numberOfLines={2} style={styles.productName}>{item.name}</Text>
      <View style={styles.priceRow}>
        <Text style={styles.price}>{money(item.price)}</Text>
        {!!item.originalPrice && <Text style={styles.oldPrice}>{money(item.originalPrice)}</Text>}
      </View>
      <Text style={styles.rating}>★ {item.rating || "4.5"} <Text style={styles.ratingMuted}>· Popular choice</Text></Text>
    </TouchableOpacity>
    <TouchableOpacity style={styles.addButton} onPress={onAdd}>
      <Ionicons name="add" size={17} color="#fff" /><Text style={styles.addButtonText}> ADD TO CART</Text>
    </TouchableOpacity>
  </View>;
}

export default function App() {
  const [products, setProducts] = useState(DEMO_PRODUCTS);
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("Home");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [busy, setBusy] = useState(false);
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");
  const [profileName, setProfileName] = useState("");
  const [supportOpen, setSupportOpen] = useState(false);
  const [supportSubject, setSupportSubject] = useState("");
  const [supportMessage, setSupportMessage] = useState("");

  useEffect(() => { refreshProducts(); restoreSession(); }, []);

  async function refreshProducts() {
    setLoading(true);
    try {
      const response = await api.get("/products");
      if (Array.isArray(response.data) && response.data.length) {
        setProducts(response.data);
        setConnected(true);
      } else {
        setConnected(true);
      }
    } catch (e) {
      setConnected(false);
    } finally { setLoading(false); }
  }

  async function restoreSession() {
    try {
      const r = await api.get("/auth/me");
      setUser(r.data);
      setProfileName(r.data.name || "");
      loadOrders();
    } catch (_) {}
  }

  async function loadOrders() {
    try {
      const r = await api.get("/orders");
      setOrders(Array.isArray(r.data) ? r.data : []);
    } catch (_) {}
  }

  const filtered = useMemo(() => products.filter(p => {
    const matchCategory = category === "All" || productCategory(p).toLowerCase() === category.toLowerCase();
    const matchText = (p.name + " " + productCategory(p)).toLowerCase().includes(query.toLowerCase());
    return matchCategory && matchText;
  }), [products, category, query]);

  const cartCount = cart.reduce((s, x) => s + x.qty, 0);
  const total = cart.reduce((s, x) => s + Number(x.product.price) * x.qty, 0);

  function addToCart(product) {
    setCart(old => old.some(x => String(x.product.id) === String(product.id))
      ? old.map(x => String(x.product.id) === String(product.id) ? { ...x, qty: x.qty + 1 } : x)
      : [...old, { product, qty: 1 }]);
    Alert.alert("NAVIRA", "Added to your cart.");
  }

  function changeQty(id, amount) {
    setCart(old => old.map(x => String(x.product.id) === String(id) ? { ...x, qty: x.qty + amount } : x).filter(x => x.qty > 0));
  }

  async function authenticate() {
    const name = authName.trim();
    if (!authEmail.trim() || !authPassword) return Alert.alert("Missing details", "Enter your email and password.");
    if (authMode === "register" && !name) return Alert.alert("Missing details", "Enter your name.");
    setBusy(true);
    try {
      const path = authMode === "register" ? "/auth/register" : "/auth/login";
      const payload = authMode === "register"
        ? { name, email: authEmail.trim(), password: authPassword, role: "USER" }
        : { email: authEmail.trim(), password: authPassword };
      const response = await api.post(path, payload);
      setUser(response.data);
      setProfileName(response.data.name || "");
      setAuthOpen(false);
      setAuthPassword("");
      Alert.alert("Welcome to NAVIRA", authMode === "register" ? "Your account has been created." : "You are now logged in.");
      loadOrders();
    } catch (e) {
      Alert.alert("Sign in failed", e.response?.data?.message || e.response?.data?.detail || "Cannot reach NAVIRA server. Check the backend URL and make sure it is online.");
    } finally { setBusy(false); }
  }
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");

  async function logout() {
    try { await api.post("/auth/logout"); } catch (_) {}
    await clearSessionCookie();
    setUser(null); setOrders([]); setTab("Home");
    Alert.alert("NAVIRA", "You have been logged out.");
  }

  async function placeMyOrder() {
    if (!user) { setCheckoutOpen(false); setAuthMode("login"); setAuthOpen(true); return; }
    if (!address.trim() || !phone.trim()) return Alert.alert("Delivery details", "Enter your delivery address and phone number.");
    setBusy(true);
    try {
      const payload = {
        deliveryAddress: address.trim(), phone: phone.trim(), total,
        paymentMethod: payment,
        items: cart.map(x => ({ name: x.product.name, price: Number(x.product.price), qty: x.qty, imageUrl: x.product.imageUrl || "" }))
      };
      const response = await api.post("/orders", payload);
      setOrders(old => [response.data, ...old]);
      setCart([]);
      setCheckoutOpen(false);
      setTab("Orders");
      Alert.alert("Order placed", "Your NAVIRA order has been placed successfully.");
    } catch (e) {
      Alert.alert("Order not placed", e.response?.data?.message || "Could not place the order. Please check your login and server connection.");
    } finally { setBusy(false); }
  }

  async function saveProfile() {
    if (!user) return setAuthOpen(true);
    setBusy(true);
    try {
      const r = await api.put("/auth/profile", { name: profileName.trim(), phone, address });
      setUser(r.data);
      Alert.alert("Profile updated", "Your profile details have been saved.");
    } catch (e) {
      Alert.alert("Could not save", e.response?.data?.message || "Please check your connection.");
    } finally { setBusy(false); }
  }

  async function submitSupport() {
    if (!user) return Alert.alert("Login required", "Please log in before sending a support request.");
    if (!supportSubject.trim() || !supportMessage.trim()) return Alert.alert("Missing details", "Enter a subject and message.");
    setBusy(true);
    try {
      await api.post("/support", { name: user.name, email: user.email, subject: supportSubject.trim(), message: supportMessage.trim() });
      setSupportOpen(false); setSupportSubject(""); setSupportMessage("");
      Alert.alert("Request submitted", "NAVIRA support has received your message.");
    } catch (e) {
      Alert.alert("Support unavailable", e.response?.data?.message || "Could not send your request.");
    } finally { setBusy(false); }
  }

  const [showSearch, setShowSearch] = useState(false);

  function renderHome() {
    return <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>
      <View style={styles.promo}><Text style={styles.promoText}>WELCOME TO NAVIRA  ·  EVERYDAY FINDS, BETTER PRICES</Text></View>
      <View style={styles.header}>
        <View><Text style={styles.logo}>N<Text style={{ color: ORANGE }}>.</Text>NAVIRA</Text><Text style={styles.tagline}>A LITTLE MORE, FOR A LITTLE LESS.</Text></View>
        <TouchableOpacity style={styles.iconButton} onPress={() => setTab("Cart")}>
          <Ionicons name="bag-outline" size={23} color={INK} />
          {cartCount > 0 && <View style={styles.count}><Text style={styles.countText}>{cartCount}</Text></View>}
        </TouchableOpacity>
      </View>
      <View style={styles.hero}>
        <Text style={styles.heroEyebrow}>THE NAVIRA EDIT</Text>
        <Text style={styles.heroTitle}>Find your{`\n`}everyday favourite.</Text>
        <Text style={styles.heroSub}>Thoughtful picks across tech, style and home.</Text>
        <TouchableOpacity style={styles.heroButton} onPress={() => { setCategory("All"); setTab("Shop"); }}>
          <Text style={styles.heroButtonText}>EXPLORE COLLECTION  →</Text>
        </TouchableOpacity>
        <View style={styles.heroCircle} />
      </View>
      {!connected && <View style={styles.connectionNotice}><Ionicons name="cloud-offline-outline" size={17} color="#9A5B1B" /><Text style={styles.connectionText}>Showing preview products. Connect the NAVIRA backend to load live products and enable accounts and orders.</Text></View>}
      <View style={styles.sectionHeading}><View><Text style={styles.eyebrow}>CURATED FOR YOU</Text><Text style={styles.sectionTitle}>Shop by category</Text></View></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 18, gap: 9, paddingBottom: 6 }}>
        {CATEGORIES.map(c => <TouchableOpacity key={c} onPress={() => { setCategory(c); setTab("Shop"); }} style={[styles.categoryChip, category === c && styles.categoryChipActive]}><Text style={[styles.categoryText, category === c && styles.categoryTextActive]}>{c}</Text></TouchableOpacity>)}
      </ScrollView>
      <View style={styles.sectionHeading}><View><Text style={styles.eyebrow}>JUST FOR YOU</Text><Text style={styles.sectionTitle}>Popular picks</Text></View><TouchableOpacity onPress={() => setTab("Shop")}><Text style={styles.seeAll}>See all →</Text></TouchableOpacity></View>
      <View style={styles.grid}>{products.slice(0, 4).map(p => <ProductCard key={String(p.id)} item={p} onPress={() => setSelected(p)} onAdd={() => addToCart(p)} />)}</View>
      <View style={styles.trustRow}><Trust icon="shield-checkmark-outline" title="Secure shopping" /><Trust icon="car-outline" title="Easy delivery" /><Trust icon="headset-outline" title="Customer support" /></View>
    </ScrollView>;
  }

  function renderShop() {
    return <View style={{ flex: 1 }}>
      <View style={styles.pageHeader}><Text style={styles.pageTitle}>Shop</Text><Text style={styles.pageSub}>Find something you'll love.</Text></View>
      <View style={styles.searchBox}><Ionicons name="search-outline" size={19} color={MUTED} /><TextInput value={query} onChangeText={setQuery} placeholder="Search products..." placeholderTextColor="#A99B90" style={styles.searchInput} /><TouchableOpacity onPress={() => setQuery("")}><Ionicons name="close-circle" size={18} color={MUTED} /></TouchableOpacity></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 18, gap: 8, paddingBottom: 12 }}>
        {CATEGORIES.map(c => <TouchableOpacity key={c} onPress={() => setCategory(c)} style={[styles.categoryChip, category === c && styles.categoryChipActive]}><Text style={[styles.categoryText, category === c && styles.categoryTextActive]}>{c}</Text></TouchableOpacity>)}
      </ScrollView>
      <FlatList data={filtered} keyExtractor={x => String(x.id)} numColumns={2} contentContainerStyle={{ paddingHorizontal: 13, paddingBottom: 25 }} columnWrapperStyle={{ gap: 10 }} renderItem={({ item }) => <View style={{ flex: 1, maxWidth: "50%" }}><ProductCard item={item} onPress={() => setSelected(item)} onAdd={() => addToCart(item)} /></View>} ListEmptyComponent={<Text style={styles.emptyText}>No products found.</Text>} />
    </View>;
  }

  function renderCart() {
    return <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 35 }}>
      <Text style={styles.pageTitle}>Your cart</Text><Text style={styles.pageSub}>{cartCount} item(s) in your bag</Text>
      {cart.length === 0 ? <Empty icon="bag-handle-outline" title="Your cart is empty" subtitle="Explore the NAVIRA collection and add your favourites." action="Continue shopping" onAction={() => setTab("Shop")} /> :
        <>
          {cart.map(x => <View key={String(x.product.id)} style={styles.cartItem}>
            <Image source={{ uri: x.product.imageUrl }} style={styles.cartImage} />
            <View style={{ flex: 1 }}><Text style={styles.productName}>{x.product.name}</Text><Text style={styles.price}>{money(x.product.price)}</Text>
              <View style={styles.qtyRow}><TouchableOpacity style={styles.qtyButton} onPress={() => changeQty(x.product.id, -1)}><Ionicons name="remove" size={17} color={INK} /></TouchableOpacity><Text style={styles.qtyText}>{x.qty}</Text><TouchableOpacity style={styles.qtyButton} onPress={() => changeQty(x.product.id, 1)}><Ionicons name="add" size={17} color={INK} /></TouchableOpacity></View>
            </View>
            <Text style={styles.price}>{money(Number(x.product.price) * x.qty)}</Text>
          </View>)}
          <View style={styles.totalBox}><Text style={styles.totalLabel}>Subtotal</Text><Text style={styles.totalValue}>{money(total)}</Text></View>
          <Button title="PROCEED TO CHECKOUT" onPress={() => setCheckoutOpen(true)} />
        </>}
    </ScrollView>;
  }

  function renderOrders() {
    return <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 30 }}>
      <Text style={styles.pageTitle}>My orders</Text><Text style={styles.pageSub}>Track your NAVIRA purchases.</Text>
      {!user ? <Empty icon="person-outline" title="Login to view orders" subtitle="Your orders will appear here after you sign in." action="Login" onAction={() => { setAuthMode("login"); setAuthOpen(true); }} /> :
       orders.length === 0 ? <Empty icon="receipt-outline" title="No orders yet" subtitle="Your placed orders will be listed here." action="Start shopping" onAction={() => setTab("Shop")} /> :
       orders.map((o, i) => <View key={String(o.id || i)} style={styles.orderCard}><View style={styles.rowBetween}><Text style={styles.orderNumber}>{o.orderNumber || "NAVIRA ORDER"}</Text><Text style={styles.orderStatus}>{o.status || "PLACED"}</Text></View><Text style={styles.orderInfo}>{new Date(o.createdAt || Date.now()).toLocaleDateString("en-IN")}  ·  {money(o.total)}</Text><Text style={styles.orderInfo}>Payment: {o.paymentMethod || "—"}</Text></View>)}
      <Button title="REFRESH ORDERS" secondary onPress={loadOrders} style={{ marginTop: 10 }} />
    </ScrollView>;
  }

  function renderProfile() {
    return <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 35 }}>
      <Text style={styles.pageTitle}>My account</Text><Text style={styles.pageSub}>Your details and support.</Text>
      {!user ? <Empty icon="person-circle-outline" title="Welcome to NAVIRA" subtitle="Sign in or create an account to manage your orders." action="Login / Register" onAction={() => { setAuthMode("login"); setAuthOpen(true); }} /> :
        <View style={styles.panel}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{(user.name || "N").slice(0,1).toUpperCase()}</Text></View>
          <Text style={styles.profileName}>{user.name}</Text><Text style={styles.profileEmail}>{user.email}</Text>
          <Field label="Name" value={profileName} onChangeText={setProfileName} placeholder="Your name" />
          <Field label="Phone" value={phone || user.phone || ""} onChangeText={setPhone} placeholder="Phone number" keyboardType="phone-pad" />
          <Field label="Address" value={address || user.address || ""} onChangeText={setAddress} placeholder="Delivery address" multiline />
          <Button title="SAVE PROFILE" onPress={saveProfile} disabled={busy} />
          <Button title="CONTACT SUPPORT" secondary onPress={() => setSupportOpen(true)} style={{ marginTop: 10 }} />
          <TouchableOpacity onPress={logout} style={styles.logout}><Ionicons name="log-out-outline" size={18} color="#B94B35" /><Text style={styles.logoutText}>Log out</Text></TouchableOpacity>
        </View>}
      <Text style={styles.smallPrint}>NAVIRA · A LITTLE MORE, FOR A LITTLE LESS.</Text>
    </ScrollView>;
  }

  return <SafeAreaView style={styles.safe}>
    <StatusBar barStyle="dark-content" backgroundColor={BG} />
    <View style={styles.appBody}>
      {tab === "Home" ? renderHome() : tab === "Shop" ? renderShop() : tab === "Cart" ? renderCart() : tab === "Orders" ? renderOrders() : renderProfile()}
    </View>
    <View style={styles.bottomNav}>
      <NavItem icon="home-outline" activeIcon="home" label="Home" tab={tab} setTab={setTab} />
      <NavItem icon="grid-outline" activeIcon="grid" label="Shop" tab={tab} setTab={setTab} />
      <NavItem icon="bag-outline" activeIcon="bag" label="Cart" tab={tab} setTab={setTab} badge={cartCount} />
      <NavItem icon="receipt-outline" activeIcon="receipt" label="Orders" tab={tab} setTab={setTab} />
      <NavItem icon="person-outline" activeIcon="person" label="Account" tab={tab} setTab={setTab} />
    </View>

    <Modal visible={!!selected} animationType="slide" onRequestClose={() => setSelected(null)}>
      <SafeAreaView style={styles.modalSafe}>
        {selected && <ScrollView contentContainerStyle={{ paddingBottom: 35 }}>
          <TouchableOpacity style={styles.modalClose} onPress={() => setSelected(null)}><Ionicons name="close" size={25} color={INK} /></TouchableOpacity>
          <Image source={{ uri: selected.imageUrl }} style={styles.detailImage} />
          <View style={{ padding: 20 }}><Text style={styles.eyebrow}>{productCategory(selected).toUpperCase()}</Text><Text style={styles.detailTitle}>{selected.name}</Text><Text style={styles.detailPrice}>{money(selected.price)}</Text><Text style={styles.detailDescription}>{selected.description || "A thoughtful NAVIRA pick for everyday use."}</Text><Text style={styles.rating}>★ {selected.rating || "4.5"} · Customer favourite</Text><Button title="ADD TO CART" onPress={() => { addToCart(selected); setSelected(null); }} style={{ marginTop: 22 }} /></View>
        </ScrollView>}
      </SafeAreaView>
    </Modal>

    <Modal visible={authOpen} animationType="slide" transparent onRequestClose={() => setAuthOpen(false)}>
      <View style={styles.scrim}><KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.sheet}><View style={styles.sheetHandle} /><Text style={styles.sheetTitle}>{authMode === "login" ? "Welcome back" : "Create your account"}</Text><Text style={styles.pageSub}>Sign in to continue shopping with NAVIRA.</Text>
        {authMode === "register" && <Field label="Full name" value={authName} onChangeText={setAuthName} placeholder="Enter your name" />}
        <Field label="Email" value={authEmail} onChangeText={setAuthEmail} placeholder="you@example.com" keyboardType="email-address" />
        <Field label="Password" value={authPassword} onChangeText={setAuthPassword} placeholder="At least 8 characters" secureTextEntry />
        <Button title={busy ? "PLEASE WAIT..." : authMode === "login" ? "LOGIN" : "CREATE ACCOUNT"} onPress={authenticate} disabled={busy} />
        <TouchableOpacity onPress={() => setAuthMode(authMode === "login" ? "register" : "login")} style={{ padding: 16 }}><Text style={styles.switchText}>{authMode === "login" ? "New to NAVIRA? Create an account" : "Already have an account? Login"}</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => setAuthOpen(false)}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity>
      </KeyboardAvoidingView></View>
    </Modal>

    <Modal visible={checkoutOpen} animationType="slide" transparent onRequestClose={() => setCheckoutOpen(false)}>
      <View style={styles.scrim}><KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.sheet}><View style={styles.sheetHandle} /><Text style={styles.sheetTitle}>Delivery & checkout</Text>
        <Field label="Delivery address" value={address} onChangeText={setAddress} placeholder="House / street / city" multiline />
        <Field label="Phone number" value={phone} onChangeText={setPhone} placeholder="Mobile number" keyboardType="phone-pad" />
        <Text style={styles.fieldLabel}>PAYMENT METHOD</Text>
        <View style={styles.paymentRow}>{["Cash on Delivery", "UPI"].map(x => <TouchableOpacity key={x} onPress={() => setPayment(x)} style={[styles.paymentChip, payment === x && styles.paymentChipActive]}><Text style={[styles.paymentText, payment === x && { color: ORANGE }]}>{x}</Text></TouchableOpacity>)}</View>
        <View style={styles.rowBetween}><Text style={styles.totalLabel}>Total</Text><Text style={styles.totalValue}>{money(total)}</Text></View>
        <Button title={busy ? "PLACING ORDER..." : "PLACE ORDER"} onPress={placeMyOrder} disabled={busy} />
        <TouchableOpacity onPress={() => setCheckoutOpen(false)} style={{ padding: 14 }}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity>
      </KeyboardAvoidingView></View>
    </Modal>

    <Modal visible={supportOpen} animationType="slide" transparent onRequestClose={() => setSupportOpen(false)}>
      <View style={styles.scrim}><KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={styles.sheet}><View style={styles.sheetHandle} /><Text style={styles.sheetTitle}>Contact support</Text><Field label="Subject" value={supportSubject} onChangeText={setSupportSubject} placeholder="How can we help?" /><Field label="Message" value={supportMessage} onChangeText={setSupportMessage} placeholder="Write your message..." multiline /><Button title={busy ? "SENDING..." : "SEND REQUEST"} onPress={submitSupport} disabled={busy} /><TouchableOpacity onPress={() => setSupportOpen(false)} style={{ padding: 14 }}><Text style={styles.cancelText}>Cancel</Text></TouchableOpacity></KeyboardAvoidingView></View>
    </Modal>
  </SafeAreaView>;
}

function Trust({ icon, title }) { return <View style={styles.trustItem}><Ionicons name={icon} size={20} color={ORANGE} /><Text style={styles.trustText}>{title}</Text></View>; }
function Empty({ icon, title, subtitle, action, onAction }) { return <View style={styles.empty}><Ionicons name={icon} size={42} color="#D6BBA5" /><Text style={styles.emptyTitle}>{title}</Text><Text style={styles.emptySub}>{subtitle}</Text>{!!action && <Button title={action.toUpperCase()} onPress={onAction} secondary style={{ marginTop: 15 }} />}</View>; }
function NavItem({ icon, activeIcon, label, tab, setTab, badge }) { const active = tab === label || (label === "Account" && tab === "Account"); return <TouchableOpacity onPress={() => setTab(label)} style={styles.navItem}><View><Ionicons name={active ? activeIcon : icon} size={21} color={active ? ORANGE : MUTED} />{badge > 0 && <View style={styles.navBadge}><Text style={styles.navBadgeText}>{badge}</Text></View>}</View><Text style={[styles.navLabel, active && { color: ORANGE, fontWeight: "800" }]}>{label}</Text></TouchableOpacity>; }

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG }, appBody: { flex: 1 }, promo: { backgroundColor: ORANGE, paddingVertical: 8, alignItems: "center" }, promoText: { color: "#21150E", fontSize: 9, fontWeight: "900", letterSpacing: 1.1 },
  header: { height: 68, paddingHorizontal: 20, flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#FFFCF8" }, logo: { fontSize: 22, fontWeight: "900", letterSpacing: -1.1, color: INK }, tagline: { color: MUTED, fontSize: 8, letterSpacing: 1.3, marginTop: 1 }, iconButton: { width: 42, height: 42, borderRadius: 14, backgroundColor: "#FFF0E3", alignItems: "center", justifyContent: "center" }, count: { position: "absolute", right: -3, top: -3, backgroundColor: ORANGE, borderRadius: 9, minWidth: 18, height: 18, alignItems: "center", justifyContent: "center" }, countText: { color: "#fff", fontSize: 10, fontWeight: "800" },
  hero: { marginHorizontal: 16, marginTop: 12, borderRadius: 18, backgroundColor: "#28272F", padding: 24, minHeight: 230, overflow: "hidden", justifyContent: "center" }, heroEyebrow: { color: "#FFB17A", fontSize: 9, letterSpacing: 2, fontWeight: "900" }, heroTitle: { color: "#FFF8F0", fontSize: 32, lineHeight: 37, fontWeight: "900", marginTop: 12, letterSpacing: -1 }, heroSub: { color: "#D6C8BE", fontSize: 12, marginTop: 10, maxWidth: 220, lineHeight: 18 }, heroButton: { backgroundColor: ORANGE, alignSelf: "flex-start", paddingHorizontal: 15, paddingVertical: 12, borderRadius: 7, marginTop: 18 }, heroButtonText: { color: "#21150E", fontSize: 9, fontWeight: "900", letterSpacing: 0.5 }, heroCircle: { position: "absolute", width: 190, height: 190, borderRadius: 95, borderWidth: 28, borderColor: "#F9731620", right: -65, bottom: -60 },
  connectionNotice: { marginHorizontal: 18, marginTop: 14, padding: 12, backgroundColor: "#FFF0D9", borderRadius: 10, flexDirection: "row", gap: 8, alignItems: "center" }, connectionText: { color: "#80501E", fontSize: 10, flex: 1, lineHeight: 15 },
  sectionHeading: { paddingHorizontal: 19, marginTop: 23, marginBottom: 13, flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between" }, eyebrow: { color: ORANGE, fontSize: 9, letterSpacing: 1.8, fontWeight: "900" }, sectionTitle: { color: INK, fontSize: 20, fontWeight: "900", marginTop: 4, letterSpacing: -0.5 }, seeAll: { color: ORANGE, fontSize: 11, fontWeight: "800", paddingBottom: 3 },
  categoryChip: { borderWidth: 1, borderColor: LINE, backgroundColor: "#FFFCF8", paddingHorizontal: 15, paddingVertical: 10, borderRadius: 22 }, categoryChipActive: { borderColor: ORANGE, backgroundColor: "#FFF0E4" }, categoryText: { color: MUTED, fontSize: 11, fontWeight: "700" }, categoryTextActive: { color: ORANGE },
  grid: { flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 13, gap: 10 }, productCard: { backgroundColor: "#fff", borderRadius: 13, padding: 9, borderWidth: 1, borderColor: "#F1E8E0", marginBottom: 10, flex: 1 }, productImageWrap: { height: 135, borderRadius: 9, backgroundColor: "#F7F0E9", overflow: "hidden" }, productImage: { width: "100%", height: "100%", resizeMode: "cover" }, badge: { position: "absolute", left: 7, top: 7, backgroundColor: ORANGE, color: "#24170F", fontSize: 8, fontWeight: "900", paddingHorizontal: 7, paddingVertical: 4, borderRadius: 4 }, productCategory: { color: ORANGE, fontSize: 8, letterSpacing: 1, fontWeight: "900", marginTop: 9 }, productName: { color: INK, fontSize: 12, fontWeight: "800", lineHeight: 17, marginTop: 4, minHeight: 34 }, priceRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 5 }, price: { color: INK, fontSize: 13, fontWeight: "900" }, oldPrice: { color: "#A99B90", fontSize: 9, textDecorationLine: "line-through" }, rating: { color: "#C17A22", fontSize: 10, marginTop: 5, fontWeight: "700" }, ratingMuted: { color: MUTED, fontWeight: "400" }, addButton: { marginTop: 9, backgroundColor: INK, borderRadius: 7, paddingVertical: 9, flexDirection: "row", alignItems: "center", justifyContent: "center" }, addButtonText: { color: "#fff", fontSize: 9, fontWeight: "900", letterSpacing: 0.6 },
  trustRow: { margin: 18, borderTopWidth: 1, borderBottomWidth: 1, borderColor: LINE, paddingVertical: 15, flexDirection: "row", justifyContent: "space-around" }, trustItem: { alignItems: "center", gap: 5 }, trustText: { fontSize: 8, color: MUTED, fontWeight: "700" },
  bottomNav: { height: 64, borderTopWidth: 1, borderTopColor: LINE, backgroundColor: "#FFFCF8", flexDirection: "row", justifyContent: "space-around", alignItems: "center", paddingBottom: Platform.OS === "android" ? 4 : 0 }, navItem: { minWidth: 55, alignItems: "center", gap: 3 }, navLabel: { color: MUTED, fontSize: 9, fontWeight: "700" }, navBadge: { position: "absolute", top: -5, right: -8, minWidth: 15, height: 15, borderRadius: 8, backgroundColor: ORANGE, alignItems: "center", justifyContent: "center" }, navBadgeText: { color: "#fff", fontSize: 8, fontWeight: "900" },
  pageHeader: { padding: 18, paddingBottom: 8 }, pageTitle: { color: INK, fontSize: 26, fontWeight: "900", letterSpacing: -0.8 }, pageSub: { color: MUTED, fontSize: 12, marginTop: 5 }, searchBox: { marginHorizontal: 17, marginVertical: 10, height: 46, borderRadius: 9, backgroundColor: "#FFF0E3", flexDirection: "row", alignItems: "center", paddingHorizontal: 12, gap: 9 }, searchInput: { flex: 1, color: INK, fontSize: 12 }, emptyText: { textAlign: "center", color: MUTED, padding: 30 },
  cartItem: { flexDirection: "row", gap: 11, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: LINE, alignItems: "center" }, cartImage: { width: 76, height: 76, borderRadius: 9, backgroundColor: "#F5EDE5" }, qtyRow: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 8 }, qtyButton: { width: 27, height: 27, borderRadius: 7, backgroundColor: "#FFF0E3", alignItems: "center", justifyContent: "center" }, qtyText: { color: INK, fontWeight: "800", fontSize: 12 }, totalBox: { flexDirection: "row", justifyContent: "space-between", borderTopWidth: 1, borderColor: LINE, marginTop: 18, paddingVertical: 17 }, totalLabel: { color: INK, fontWeight: "800", fontSize: 14 }, totalValue: { color: INK, fontWeight: "900", fontSize: 18 },
  button: { backgroundColor: ORANGE, minHeight: 47, borderRadius: 8, alignItems: "center", justifyContent: "center", paddingHorizontal: 16 }, buttonText: { color: "#24170F", fontSize: 11, fontWeight: "900", letterSpacing: 0.7 }, buttonSecondary: { backgroundColor: "#FFF0E4", borderWidth: 1, borderColor: "#F6D9C2" }, buttonSecondaryText: { color: ORANGE },
  empty: { alignItems: "center", paddingHorizontal: 28, paddingVertical: 50 }, emptyTitle: { color: INK, fontSize: 17, fontWeight: "900", marginTop: 12 }, emptySub: { color: MUTED, fontSize: 12, lineHeight: 18, textAlign: "center", marginTop: 6 }, orderCard: { backgroundColor: "#fff", borderRadius: 12, borderWidth: 1, borderColor: LINE, padding: 14, marginTop: 12 }, rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginVertical: 8 }, orderNumber: { color: INK, fontSize: 12, fontWeight: "900" }, orderStatus: { color: "#23734C", backgroundColor: "#EAF7EF", overflow: "hidden", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 5, fontSize: 9, fontWeight: "900" }, orderInfo: { color: MUTED, fontSize: 11, marginTop: 6 },
  panel: { backgroundColor: "#fff", borderRadius: 14, padding: 16, borderWidth: 1, borderColor: LINE, marginTop: 17 }, avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: "#FFF0E4", alignItems: "center", justifyContent: "center", alignSelf: "center" }, avatarText: { color: ORANGE, fontSize: 24, fontWeight: "900" }, profileName: { textAlign: "center", color: INK, fontSize: 17, fontWeight: "900", marginTop: 10 }, profileEmail: { textAlign: "center", color: MUTED, fontSize: 11, marginTop: 4, marginBottom: 15 }, fieldWrap: { marginTop: 12 }, fieldLabel: { color: INK, fontSize: 10, fontWeight: "900", marginBottom: 6, letterSpacing: 0.5 }, input: { borderWidth: 1, borderColor: LINE, backgroundColor: "#FFFCF8", borderRadius: 8, paddingHorizontal: 12, height: 45, color: INK, fontSize: 12 }, logout: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 7, padding: 15, marginTop: 8 }, logoutText: { color: "#B94B35", fontSize: 12, fontWeight: "800" }, smallPrint: { color: "#B9A99C", fontSize: 8, textAlign: "center", letterSpacing: 1.3, marginTop: 25 },
  fieldWrap2: { marginTop: 10 }, scrim: { flex: 1, backgroundColor: "#1D1714A8", justifyContent: "flex-end" }, sheet: { backgroundColor: BG, borderTopLeftRadius: 22, borderTopRightRadius: 22, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 26 }, sheetHandle: { width: 42, height: 4, borderRadius: 2, backgroundColor: "#D7C9BE", alignSelf: "center", marginBottom: 16 }, sheetTitle: { color: INK, fontSize: 22, fontWeight: "900" }, switchText: { color: ORANGE, textAlign: "center", fontSize: 11, fontWeight: "800" }, cancelText: { color: MUTED, textAlign: "center", fontSize: 11, fontWeight: "700" }, paymentRow: { flexDirection: "row", gap: 8, marginVertical: 10 }, paymentChip: { borderWidth: 1, borderColor: LINE, borderRadius: 8, padding: 10 }, paymentChipActive: { borderColor: ORANGE, backgroundColor: "#FFF0E4" }, paymentText: { color: MUTED, fontSize: 10, fontWeight: "800" },
  modalSafe: { flex: 1, backgroundColor: BG }, modalClose: { alignSelf: "flex-end", padding: 14 }, detailImage: { width: "100%", height: 320, backgroundColor: "#F4EDE5" }, detailTitle: { color: INK, fontSize: 24, fontWeight: "900", marginTop: 7 }, detailPrice: { color: ORANGE, fontSize: 21, fontWeight: "900", marginTop: 9 }, detailDescription: { color: MUTED, fontSize: 13, lineHeight: 20, marginTop: 13 },
});
