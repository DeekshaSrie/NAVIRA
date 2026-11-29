import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useMemo, useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, ShoppingCart, Heart, UserRound, Menu, X, Star, SlidersHorizontal, Plus, Minus, PackageCheck, Truck, ShieldCheck, Headphones, ChevronDown, LogOut } from 'lucide-react';
import { api, loadProducts, placeOrder } from './api';
const demo = [
    { id: 1, name: 'Noise Cancelling Wireless Headphones', description: 'Immersive audio with up to 40 hours of battery life.', price: 6499, originalPrice: 9999, rating: 4.7, imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900', category: { name: 'Electronics' }, badge: 'Bestseller' },
    { id: 2, name: 'Everyday Running Sneakers', description: 'Lightweight comfort for everyday movement.', price: 2799, originalPrice: 4999, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900', category: { name: 'Fashion' }, badge: 'Top deal' },
    { id: 3, name: 'Smart Watch Series', description: 'Track your day, calls and daily activity.', price: 3999, originalPrice: 6999, rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900', category: { name: 'Electronics' } },
    { id: 4, name: 'Minimal Table Lamp', description: 'Warm ambient lighting for your favourite corner.', price: 1599, originalPrice: 2499, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900', category: { name: 'Home & Living' } },
    { id: 5, name: 'Daily Skincare Essentials', description: 'A gentle everyday skincare set.', price: 1199, originalPrice: 1899, rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900', category: { name: 'Beauty' } },
    { id: 6, name: 'Insulated Sports Bottle', description: 'Double-wall bottle for workouts and travel.', price: 699, originalPrice: 1199, rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900', category: { name: 'Sports' } },
    { id: 7, name: 'Everyday Travel Backpack', description: 'Smart storage and durable everyday design.', price: 2299, originalPrice: 3499, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900', category: { name: 'Fashion' } },
    { id: 8, name: 'Bluetooth Smart Speaker', description: 'Compact speaker with rich room-filling sound.', price: 1899, originalPrice: 2999, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?w=900', category: { name: 'Electronics' } },
    { id: 9, name: 'Ceramic Dinner Set', description: 'Modern tableware for everyday dining.', price: 2499, originalPrice: 3999, rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=900', category: { name: 'Home & Living' } },
    { id: 11, name: 'Face Care Gift Kit', description: 'A refreshing set for your daily routine.', price: 899, originalPrice: 1399, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=900', category: { name: 'Beauty' } },
    { id: 12, name: 'Yoga Training Mat', description: 'Comfortable grip and cushioning for workouts.', price: 1299, originalPrice: 1999, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=900', category: { name: 'Sports' } },
    { id: 13, name: '4K Ultra HD Smart Television', description: 'Crisp 4K picture, streaming apps and vivid colours.', price: 28999, originalPrice: 42999, rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=900', category: { name: 'Electronics' }, badge: 'Top rated' },
    { id: 14, name: 'Slim Laptop for Work & Study', description: 'A lightweight everyday laptop for work and learning.', price: 52999, originalPrice: 64999, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900', category: { name: 'Electronics' } },
    { id: 15, name: 'Portable Bluetooth Earbuds', description: 'Compact wireless earbuds with a clear balanced sound.', price: 1499, originalPrice: 2999, rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=900', category: { name: 'Electronics' }, badge: 'Deal' },
    { id: 16, name: 'Mechanical Gaming Keyboard', description: 'Tactile keys and a clean setup for gaming and work.', price: 3299, originalPrice: 4999, rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=900', category: { name: 'Electronics' } },
    { id: 17, name: 'Men’s Casual Denim Jeans', description: 'A versatile layer with a timeless everyday fit.', price: 2199, originalPrice: 3599, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=900', category: { name: 'Fashion' } },
    { id: 18, name: 'Women’s Everyday Handbag', description: 'A practical everyday bag with a polished finish.', price: 1899, originalPrice: 2999, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900', category: { name: 'Fashion' } },
    { id: 19, name: 'Classic Analog Wristwatch', description: 'A minimal watch for everyday and occasion wear.', price: 2499, originalPrice: 3999, rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900', category: { name: 'Accessories' } },
    { id: 20, name: 'Polarised Sunglasses', description: 'A lightweight frame with a clean modern silhouette.', price: 899, originalPrice: 1599, rating: 4.1, imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900', category: { name: 'Accessories' } },
    { id: 21, name: 'Soft Cotton Bedsheet Set', description: 'Comfortable cotton bedding for a restful night.', price: 1799, originalPrice: 2799, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900', category: { name: 'Home & Living' } },
   
    { id: 23, name: 'Modern Wall Clock', description: 'A simple statement piece for your living space.', price: 799, originalPrice: 1299, rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=900', category: { name: 'Home & Living' } },
    { id: 24, name: 'Hydrating Face Moisturiser', description: 'A lightweight daily moisturiser for soft-feeling skin.', price: 549, originalPrice: 899, rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=900', category: { name: 'Beauty' } },
    { id: 25, name: 'Perfume Gift Collection', description: 'A selection of fresh everyday fragrance notes.', price: 1599, originalPrice: 2499, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=900', category: { name: 'Beauty' } },
    { id: 26, name: 'Professional Makeup Brush Set', description: 'A versatile brush set for everyday makeup routines.', price: 699, originalPrice: 1199, rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900', category: { name: 'Beauty' } },
    { id: 27, name: 'Adjustable Dumbbell Pair', description: 'Space-saving strength training equipment for home.', price: 3499, originalPrice: 5499, rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=900', category: { name: 'Sports' } },
    { id: 28, name: 'Cricket Practice Ball', description: 'A dependable practice ball for weekend games.', price: 1299, originalPrice: 1999, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=900', category: { name: 'Sports' } },
    { id: 29, name: 'Outdoor Hiking Backpack', description: 'Roomy storage for day hikes and outdoor trips.', price: 2799, originalPrice: 4299, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1622260614153-03223fb72052?w=900', category: { name: 'Sports' } },
    { id: 30, name: 'Organic Almonds 500g', description: 'A pantry essential for snacks and breakfast bowls.', price: 499, originalPrice: 699, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=900', category: { name: 'Grocery' } },
    { id: 31, name: 'Premium Green Tea Pack', description: 'A refreshing tea selection for your daily break.', price: 299, originalPrice: 449, rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=900', category: { name: 'Grocery' } },
    { id: 32, name: 'Books', description: 'Old and traditional books.', price: 249, originalPrice: 349, rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=900', category: { name: 'Books' } },
    { id: 33, name: 'Milk and Honey', description: 'An inspiring read on habits, focus and everyday life.', price: 399, originalPrice: 599, rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=900', category: { name: 'Books' } },
    { id: 34, name: 'Beginner’s Guide to Technology', description: 'A friendly introduction to modern technology concepts.', price: 549, originalPrice: 799, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=900', category: { name: 'Books' } },
    { id: 35, name: 'Minimal Gold-tone Necklace', description: 'A delicate accessory for everyday styling.', price: 799, originalPrice: 1299, rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900', category: { name: 'Accessories' } },
    { id: 36, name: 'Everyday Leather Wallet', description: 'A compact wallet with practical card storage.', price: 699, originalPrice: 1099, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=900', category: { name: 'Accessories' } },
    { id: 37, name: 'USB-C Fast Charging Adapter', description: 'A compact fast-charging adapter for compatible devices.', price: 999, originalPrice: 1499, rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=900', category: { name: 'Electronics' } },
    { id: 38, name: 'Women’s Everyday Sneakers', description: 'Versatile sneakers designed for daily comfort.', price: 2399, originalPrice: 3699, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900', category: { name: 'Fashion' } },
    { id: 39, name: 'Kitchen Storage Container Set', description: 'Keep pantry essentials organised and easy to reach.', price: 899, originalPrice: 1399, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=900', category: { name: 'Home & Living' } },
    { id: 40, name: 'Cleanser', description: 'Everyday sun protection in a lightweight formula.', price: 449, originalPrice: 699, rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=900', category: { name: 'Beauty' } },
    { id: 41, name: 'Resistance Bands Set', description: 'A compact set for stretching and strength exercises.', price: 499, originalPrice: 799, rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=900', category: { name: 'Sports' } },
   
];
const categories = [
    { name: 'All', icon: '✦' }, { name: 'Electronics', icon: '⌁' }, { name: 'Fashion', icon: '◇' }, { name: 'Home & Living', icon: '⌂' },
    { name: 'Beauty', icon: '✿' }, { name: 'Sports', icon: '↗' }, { name: 'Grocery', icon: '▤' }, { name: 'Books', icon: '▧' }, { name: 'Accessories', icon: '✧' }
];
const rupee = (n) => '₹' + Number(n).toLocaleString('en-IN');
export default function App() {
    const [products, setProducts] = useState(demo), [adminProducts, setAdminProducts] = useState([]), [category, setCategory] = useState('All'), [query, setQuery] = useState(''), [sort, setSort] = useState('featured'), [priceRange, setPriceRange] = useState('all'), [minRating, setMinRating] = useState(false), [dealsOnly, setDealsOnly] = useState(false);
    const [cart, setCart] = useState([]), [wish, setWish] = useState([]), [cartOpen, setCartOpen] = useState(false);
    const [authOpen, setAuthOpen] = useState(false), [authMode, setAuthMode] = useState('register'), [user, setUser] = useState(null);
    const [fullName, setFullName] = useState(''), [email, setEmail] = useState(''), [password, setPassword] = useState(''), [authError, setAuthError] = useState(''), [authBusy, setAuthBusy] = useState(false), [selectedRole, setSelectedRole] = useState('USER'), [adminRegistrationCode, setAdminRegistrationCode] = useState('');
    const [notice, setNotice] = useState(''), [checkoutOpen, setCheckoutOpen] = useState(false), [payment, setPayment] = useState('COD');
    const [address, setAddress] = useState(''), [phone, setPhone] = useState('');
    const [supportOpen, setSupportOpen] = useState(false), [supportName, setSupportName] = useState(''), [supportEmail, setSupportEmail] = useState(''), [supportSubject, setSupportSubject] = useState(''), [supportMessage, setSupportMessage] = useState(''), [supportBusy, setSupportBusy] = useState(false), [supportSuccess, setSupportSuccess] = useState('');
    const [workspace, setWorkspace] = useState(null), [orders, setOrders] = useState([]), [admin, setAdmin] = useState(false), [adminEmail, setAdminEmail] = useState(''), [adminPassword, setAdminPassword] = useState(''), [adminError, setAdminError] = useState(''), [editingProduct, setEditingProduct] = useState(null), [profileName, setProfileName] = useState(''), [profilePhone, setProfilePhone] = useState(''), [profileAddress, setProfileAddress] = useState('');
  const [supportRequests, setSupportRequests] = useState([]), [supportLoading, setSupportLoading] = useState(false);
const [mySupportRequests, setMySupportRequests] = useState([]);
const [mySupportLoading, setMySupportLoading] = useState(false);
    
const [selectedSupportRequest, setSelectedSupportRequest] = useState(null);
    const [supportReplies, setSupportReplies] = useState([]);
    const [supportReplyText, setSupportReplyText] = useState('');
    const [replyLoading, setReplyLoading] = useState(false);

    const overlayHistoryRef = useRef(false);

const overlayOpen = Boolean(
    cartOpen ||
    authOpen ||
    checkoutOpen ||
    supportOpen ||
    workspace ||
    editingProduct
);

useEffect(() => {
    const handlePopState = () => {
        if (!overlayHistoryRef.current) return;

        overlayHistoryRef.current = false;

        if (editingProduct) {
            setEditingProduct(null);
        } else if (checkoutOpen) {
            setCheckoutOpen(false);
        } else if (supportOpen) {
            setSupportOpen(false);
        } else if (authOpen) {
            setAuthOpen(false);
        } else if (cartOpen) {
            setCartOpen(false);
        } else if (workspace) {
            setWorkspace(null);
        }
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
        window.removeEventListener('popstate', handlePopState);
    };
}, [
    editingProduct,
    checkoutOpen,
    supportOpen,
    authOpen,
    cartOpen,
    workspace
]);

useEffect(() => {
    if (overlayOpen && !overlayHistoryRef.current) {
        window.history.pushState({ naviraOverlay: true }, '');
        overlayHistoryRef.current = true;
    } else if (!overlayOpen && overlayHistoryRef.current) {
        overlayHistoryRef.current = false;
        window.history.back();
    }
}, [overlayOpen]);
    useEffect(() => { loadProducts().then(d => { if (d?.length) {
        const normalised = d.map((p) => ({ ...p, name: p.name === 'Carry-On Weekender' ? 'Everyday Travel Backpack' : p.name, originalPrice: Number(p.originalPrice ?? p.original_price ?? p.price), imageUrl: p.imageUrl ?? p.image_url ?? p.image ?? demo[0].imageUrl, rating: Number(p.rating ?? 4.2), category: typeof p.category === 'string' ? { name: p.category } : p.category ?? { name: p.categoryName ?? p.category_name ?? 'Other' } }));
        const ids = new Set(normalised.map((p) => String(p.id)));
        setProducts([...normalised, ...demo.filter(p => !ids.has(String(p.id)))]);
    } }); api.get('/auth/me').then(async (r) => { setUser(r.data); setPhone(r.data.phone || ''); setAddress(r.data.address || ''); if (r.data.role === 'USER') {
        const o = await api.get('/orders');
        setOrders(o.data.map((x) => ({ ...x, id: x.id, items: JSON.parse(x.itemsJson || '[]') })));
        await loadMySupportRequests();
    }
    else if (r.data.role === 'ADMIN') {
        setAdmin(true);
        await loadAdminProducts();
    } }).catch(() => { }); }, []);
    const filtered = useMemo(() => { let a = products.filter(p => { const cat = typeof p.category === 'string' ? p.category : p.category?.name || ''; const text = `${p.name} ${p.description} ${cat}`.toLowerCase(); const priceOk = priceRange === 'all' || (priceRange === 'under1000' && p.price < 1000) || (priceRange === '1000to3000' && p.price >= 1000 && p.price <= 3000) || (priceRange === '3000plus' && p.price > 3000); const dealOk = !dealsOnly || Number(p.originalPrice || p.price) > p.price; return (category === 'All' || cat === category) && text.includes(query.toLowerCase()) && priceOk && (!minRating || Number(p.rating) >= 4.5) && dealOk; }); if (sort === 'low')
        a.sort((x, y) => x.price - y.price); if (sort === 'high')
        a.sort((x, y) => y.price - x.price); if (sort === 'rating')
        a.sort((x, y) => y.rating - x.rating); if (sort === 'discount')
        a.sort((x, y) => (1 - x.price / (x.originalPrice || x.price)) - (1 - y.price / (y.originalPrice || y.price))); return a; }, [products, category, query, sort, priceRange, minRating, dealsOnly]);
    const count = cart.reduce((s, x) => s + x.qty, 0), total = cart.reduce((s, x) => s + x.qty * x.product.price, 0);
    const toast = (s) => { setNotice(s); window.setTimeout(() => setNotice(''), 2400); };
    const add = (p) => { setCart(old => old.some(x => x.product.id === p.id) ? old.map(x => x.product.id === p.id ? { ...x, qty: x.qty + 1 } : x) : [...old, { product: p, qty: 1 }]); toast('Added to your cart'); };
   const loadAdminProducts = async () => {
        const response = await api.get('/products');
        const rows = Array.isArray(response.data) ? response.data : [];

        const normalised = rows.map(p => ({
            ...p,
            originalPrice: Number(p.originalPrice ?? p.original_price ?? p.price),
            imageUrl: p.imageUrl ?? p.image_url ?? p.image ?? demo[0].imageUrl,
            rating: Number(p.rating ?? 4.2),
            category: typeof p.category === 'string'
                ? { name: p.category }
                : p.category ?? { name: p.categoryName ?? p.category_name ?? 'Other' }
        }));

        // Only real database products are manageable in the admin dashboard.
        setAdminProducts(normalised);

        // Keep demo products visible in the customer storefront.
        const databaseIds = new Set(normalised.map(p => String(p.id)));
        setProducts([
            ...normalised,
            ...demo.filter(p => !databaseIds.has(String(p.id)))
        ]);

        return normalised;
    };
    const authenticate = async () => { setAuthError(''); setAuthBusy(true); try {
        const url = authMode === 'register' ? '/auth/register' : '/auth/login';
        const payload = authMode === 'register' ? { name: fullName, email, password, role: selectedRole, adminRegistrationCode } : { email, password };
        const r = await api.post(url, payload);
        setUser(r.data);
        setAuthOpen(false);
        setPassword('');
        setAdminRegistrationCode('');
        if (r.data.role === 'ADMIN') {
            setAdmin(true);
            await loadAdminProducts();
            const data = await api.get('/orders/admin/all');
            setOrders(data.data.map((x) => ({ ...x, items: JSON.parse(x.itemsJson || '[]') })));
            setWorkspace('admin');
            await loadSupportRequests();
        }
        else {
            setAdmin(false);
            const data = await api.get('/orders');
            setOrders(data.data.map((x) => ({ ...x, items: JSON.parse(x.itemsJson || '[]') })));
            setWorkspace('orders');
            await loadMySupportRequests();
        }
        toast(authMode === 'register' ? 'Account created successfully' : 'Welcome back to NAVIRA');
    }
    catch (e) {
        console.error('Authentication error:', e.response?.data || e);
        setAuthError(
            e.response?.data?.message ||
            e.response?.data?.error ||
            (e.response?.status ? `Login failed (${e.response.status}). Check the email, password and backend admin account.` : null) ||
            (e.message === 'Network Error'
                ? 'Cannot connect to NAVIRA server. Check whether the backend is running.'
                : 'Registration or login failed. Please try again.')
        );
    }
    finally {
        setAuthBusy(false);
    } };
    const logout = async () => { try {
        await api.post('/auth/logout');
    }
    catch { } setUser(null); setAdmin(false); setWorkspace(null); setOrders([]); toast('You have been logged out'); };
    const checkout = async () => { if (!user) {
        setCheckoutOpen(false);
        setAuthMode('register');
        setAuthOpen(true);
        toast('Please create an account or log in to continue');
        return;
    } if (!address.trim() || !phone.trim()) {
        toast('Enter delivery address and phone number');
        return;
    } try {
        const result = await placeOrder({ deliveryAddress: address, phone, total, paymentMethod: payment, items: cart.map(x => ({ name: x.product.name, price: x.product.price, qty: x.qty, imageUrl: x.product.imageUrl })) });
        const order = { ...result, items: cart.map(x => ({ name: x.product.name, price: x.product.price, qty: x.qty, imageUrl: x.product.imageUrl })) };
        setOrders(old => [order, ...old]);
        setCart([]);
        setCheckoutOpen(false);
        toast('Order placed! Your tracking ID is ' + order.orderNumber);
    }
   catch (e) {
    console.error('Order checkout error:', e.response?.data || e);

    const status = e.response?.status || 'No response';
    const details =
        e.response?.data?.message ||
        e.response?.data?.error ||
        e.message ||
        'Unknown error';
document
    toast(`Order failed (${status}): ${details}`);

    } };
    const loadMySupportRequests = async () => {
        setMySupportLoading(true);
        try {
            const response = await api.get('/support/my');
            setMySupportRequests(Array.isArray(response.data) ? response.data : []);
        } catch (e) {
            console.error('My support requests error:', e.response?.data || e);
            toast(e?.response?.data?.message || 'Unable to load your support requests');
        } finally {
            setMySupportLoading(false);
        }
    };
    const loadSupportConversation = async (request) => {
        try {
            setSelectedSupportRequest(request);
            setSupportReplyText('');
            const response = await api.get(`/support/${request.id}/replies`);
            setSupportReplies(Array.isArray(response.data) ? response.data : []);
        } catch (e) {
            console.error('Support conversation error:', e.response?.data || e);
            toast(e?.response?.data?.message || 'Unable to load conversation');
        }
    };
    const sendSupportReply = async () => {
        if (!selectedSupportRequest || !supportReplyText.trim()) {
            toast('Enter a message first');
            return;
        }
        setReplyLoading(true);
        try {
            await api.post(`/support/${selectedSupportRequest.id}/replies`, {
                message: supportReplyText.trim()
            });
            setSupportReplyText('');
            const response = await api.get(`/support/${selectedSupportRequest.id}/replies`);
            setSupportReplies(Array.isArray(response.data) ? response.data : []);
            if (admin) {
                await loadSupportRequests();
            } else {
                await loadMySupportRequests();
            }
            toast('Reply sent successfully');
        } catch (e) {
            console.error('Send support reply error:', e.response?.data || e);
            toast(e?.response?.data?.message || 'Unable to send reply');
        } finally {
            setReplyLoading(false);
        }
    };
    const updateSupportStatus = async (requestId, status) => {
        try {
            const response = await api.patch(`/support/admin/${requestId}/status`, { status });
            setSupportRequests(old => old.map(item =>
                item.id === requestId ? { ...item, ...response.data } : item
            ));
            if (selectedSupportRequest?.id === requestId) {
                setSelectedSupportRequest(old => old ? { ...old, ...response.data } : old);
            }
            toast('Support status updated');
        } catch (e) {
            console.error('Support status update error:', e.response?.data || e);
            toast(e?.response?.data?.message || 'Unable to update support status');
        }
    };
    const submitSupport = async () => {
        if (!supportName.trim() || !supportEmail.trim() || !supportSubject.trim() || !supportMessage.trim()) { toast('Please complete all support fields'); return; }
        setSupportBusy(true); setSupportSuccess('');
        try { const r = await api.post('/support', { name: supportName.trim(), email: supportEmail.trim(), subject: supportSubject.trim(), message: supportMessage.trim() }); setSupportSuccess(r.data?.message || 'Your support request has been submitted.'); setSupportName(user?.name || supportName.trim()); setSupportEmail(user?.email || supportEmail.trim()); setSupportSubject(''); setSupportMessage(''); if (user?.role === 'USER') { await loadMySupportRequests(); toast('Your support request was sent to the admin and saved.'); } else { toast(r.data?.message || 'Support request submitted.'); } }
        catch (e) { toast(e?.response?.data?.message || 'Could not submit your request. Please check the backend connection.'); }
        finally { setSupportBusy(false); }
    };
    const saveOrders = (next) => setOrders(next);
    const loadSupportRequests = async () => {
        setSupportLoading(true);
        try {
            const response = await api.get('/support/admin/all');
            setSupportRequests(Array.isArray(response.data) ? response.data : []);
        } catch (e) {
            console.error('Support request loading error:', e.response?.data || e);
            toast(e?.response?.data?.message || 'Unable to load customer support requests');
        } finally {
            setSupportLoading(false);
        }
    };
    const adminLogin = async () => { try {
        const r = await api.post('/auth/login', { email: adminEmail, password: adminPassword });
        if (r.data.role !== 'ADMIN') {
            await api.post('/auth/logout');
            throw new Error('This account is not an administrator');
        }
        setUser(r.data);
        setAdmin(true);
        await loadAdminProducts();
        setAdminError('');
        const data = await api.get('/orders/admin/all');
        setOrders(data.data.map((x) => ({ ...x, items: JSON.parse(x.itemsJson || '[]') })));
        setWorkspace('admin');
        await loadSupportRequests();
    }
    catch (e) {
        setAdminError(e?.response?.data?.message || e.message || 'Invalid admin credentials');
    } };
    const saveProduct = async () => { if (!editingProduct?.name || !Number(editingProduct.price)) {
        toast('Enter product name and valid price');
        return;
    } try {
        const payload = {
    ...editingProduct,
    price: Number(editingProduct.price),
    originalPrice: Number(editingProduct.originalPrice || editingProduct.price),
    rating: Number(editingProduct.rating || 4.3),
    imageUrl: editingProduct.imageUrl || demo[0].imageUrl,
    category: editingProduct.category
        ? { name: String(
            typeof editingProduct.category === 'object'
                ? editingProduct.category.name
                : editingProduct.category
          ).trim() }
        : null
};
        const r = editingProduct.id ? await api.put('/products/' + editingProduct.id, payload) : await api.post('/products', payload);
        const p = { ...r.data, category: typeof r.data.category === 'string' ? { name: r.data.category } : r.data.category };
        await loadAdminProducts();
        setEditingProduct(null);
        toast('Product saved to database');
    }
    catch (e) {
        console.error('Product save failed:', e.response?.status, e.response?.data || e);
        const serverMessage = e?.response?.data?.message || e?.response?.data?.error;
        toast(serverMessage || (e?.response?.status ? `Could not save product (HTTP ${e.response.status}). Check the browser console.` : `Network error: ${e.message}`));
    } };
    const cancelOrder = async (id) => { try {
        const o = orders.find(x => String(x.id) === String(id) || x.orderNumber === id);
        const r = await api.patch(`/orders/${o?.id}/cancel`);
        setOrders(old => old.map(x => x.id === o?.id ? r.data : x));
        toast('Order cancelled');
    }
    catch (e) {
        toast(e?.response?.data?.message || 'Unable to cancel this order');
    } };
    return _jsxs("div", { className: "store", children: [_jsxs("div", { className: "topline", children: ["NAVIRA BIG SAVINGS FESTIVAL ", _jsx("b", { children: "UP TO 60% OFF" }), _jsx("span", { children: "Free delivery on orders above \u20B9999" })] }), _jsx("div", { className: "nc-scroll-progress", children: _jsx("span", {}) }), _jsx("div", { className: "nc-marquee", children: _jsx("div", { className: "nc-marquee-track", children: Array.from({length: 8}, (_,i) => _jsx("span", { children: "✦ NAVIRA · LIVE CART SYNC · NEW ARRIVALS · EXPRESS SHIPPING · SHOP SMART · " }, i)) }) }), _jsxs("header", { className: "main-header", children: [_jsxs("a", { className: "logo", href: "#", children: [_jsx("span", { className: "logo-icon", children: "N" }), _jsxs("span", { children: ["NAVI", _jsx("span", { className: "orange", children: "RA" }), _jsx("small", { children: "SHOP SMART. LIVE BETTER." })] })] }), _jsxs("div", { className: "searchbar", children: [_jsx(Search, { size: 19 }), _jsx("input", { value: query, onChange: e => setQuery(e.target.value), placeholder: "Search for products, brands and more" }), _jsx("button", { onClick: () => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }), children: "Search" })] }), _jsxs("div", { className: "header-actions", children: [user ? _jsxs("div", { className: "user-menu", children: [_jsx(UserRound, { size: 18 }), _jsxs("span", { children: ["Hello, ", user.name?.split(' ')[0] || 'User'] }), _jsx("button", { title: "Customer portal", onClick: async () => { if (user.role === 'ADMIN') {
                                            setWorkspace('admin');
                                            return;
                                        } setWorkspace('orders'); try {
                                            const r = await api.get('/orders');
                                            setOrders(r.data.map((x) => ({ ...x, items: JSON.parse(x.itemsJson || '[]') })));
                                            await loadMySupportRequests();
                                        }
                                        catch (e) {
                                            toast(e?.response?.data?.message || 'Could not load your account');
                                        } }, children: user.role === 'ADMIN' ? 'Admin dashboard' : 'My account' }), _jsx("button", { title: "Logout", onClick: logout, children: _jsx(LogOut, { size: 16 }) })] }) : _jsxs("button", { className: "header-login", onClick: () => { setAuthMode('register'); setAuthOpen(true); }, children: [_jsx(UserRound, { size: 18 }), " ", _jsx("span", { children: "Register / Login" })] }), _jsxs("button", { className: "head-icon", onClick: () => toast(`${wish.length} saved products`), children: [_jsx(Heart, {}), _jsx("span", { children: "Wishlist" }), _jsx("b", { children: wish.length })] }), _jsxs("button", { className: "head-icon", onClick: () => setCartOpen(true), children: [_jsx(ShoppingCart, {}), _jsx("span", { children: "Cart" }), _jsx("b", { children: count })] })] })] }), _jsxs("nav", { className: "category-nav", children: [_jsxs("button", { className: "nav-all", onClick: () => { setCategory("All"); document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }, children: [_jsx(Menu, { size: 17 }), " All categories ", _jsx(ChevronDown, { size: 14 })] }), categories.slice(1).map(c => _jsx("button", { className: category === c.name ? 'selected' : '', onClick: () => { setCategory(c.name); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }); }, children: c.name }, c.name)), _jsx("span", { className: "nav-deal", children: "Today's Deals" }), _jsx("button", { className: "admin-entry", onClick: () => setWorkspace('admin'), children: "Admin portal" })] }), _jsxs("main", { children: [_jsxs("section", { className: "market-hero", children: [_jsxs("div", { className: "hero-copy", children: [_jsx("span", { className: "hero-kicker", children: "THE NAVIRA MEGA SALE IS LIVE" }), _jsxs("h1", { children: ["Everything you love.", _jsx("br", {}), _jsx("em", { children: "All in one place." })] }), _jsx("p", { children: "Discover great deals across electronics, fashion, home, beauty and more. Your next favourite find is just a search away." }), _jsxs("button", { onClick: () => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }), children: ["Shop deals ", _jsx("span", { children: "\u2192" })] }), _jsxs("div", { className: "hero-points", children: [_jsx("span", { children: "\u2713 Easy returns" }), _jsx("span", { children: "\u2713 Secure shopping" }), _jsx("span", { children: "\u2713 Great prices" })] })] }), _jsxs("div", { className: "hero-art nc-hero-stage", children: [_jsx("div", { className: "nc-3d-scene", children: _jsxs("div", { className: "nc-core-wrap", children: [_jsx("div", { className: "nc-orbit nc-orbit-a" }), _jsx("div", { className: "nc-orbit nc-orbit-b" }), _jsx("div", { className: "nc-orbit nc-orbit-c" }), _jsxs("div", { className: "nc-metal-core", children: [_jsx("span", { children: "N" }), _jsx("small", { children: "NAVIRA" })] }), _jsx("i", { className: "nc-particle nc-p1" }), _jsx("i", { className: "nc-particle nc-p2" }), _jsx("i", { className: "nc-particle nc-p3" }), _jsx("i", { className: "nc-particle nc-p4" })] }) }), _jsx("div", { className: "nc-3d-caption", children: "ROTATE THE FUTURE · NAVIRA" })] })] }), _jsxs("section", { className: "service-strip", children: [_jsxs("div", { children: [_jsx(Truck, {}), _jsxs("span", { children: [_jsx("b", { children: "Free delivery" }), _jsx("small", { children: "On orders over \u20B9999" })] })] }), _jsxs("div", { children: [_jsx(ShieldCheck, {}), _jsxs("span", { children: [_jsx("b", { children: "Secure payments" }), _jsx("small", { children: "UPI, cards & COD" })] })] }), _jsxs("div", { children: [_jsx(PackageCheck, {}), _jsxs("span", { children: [_jsx("b", { children: "Easy returns" }), _jsx("small", { children: "Simple return process" })] })] }), _jsx("button", { type: "button", className: "support-strip-action", onClick: () => { setSupportOpen(true); setSupportSuccess(''); }, children: [_jsx(Headphones, {}), _jsxs("span", { children: [_jsx("b", { children: "Customer support" }), _jsx("small", { children: "We're here to help · Contact us" })] })] })] }), _jsxs("section", { className: "shop-categories", children: [_jsxs("div", { className: "section-title", children: [_jsxs("div", { children: [_jsx("small", { children: "SHOP BY CATEGORY" }), _jsx("h2", { children: "What are you looking for?" })] }), _jsx("span", { children: "Explore the NAVIRA collection" })] }), _jsx("div", { className: "category-pills", children: categories.map(c => _jsxs("button", { onClick: () => { setCategory(c.name); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }); }, className: category === c.name ? 'active' : '', children: [_jsx("i", { children: c.icon }), c.name] }, c.name)) })] }), _jsxs("section", { className: "deal-banner", children: [_jsxs("div", { children: [_jsx("small", { children: "LIMITED TIME OFFERS" }), _jsxs("h2", { children: ["Deals you don't want", _jsx("br", {}), "to miss."] }), _jsx("p", { children: "Fresh offers. Fantastic prices. Shop before they're gone." }), _jsx("button", { onClick: () => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }), children: "Explore deals \u2192" })] }), _jsxs("div", { className: "deal-bubble", children: ["HOT", _jsx("br", {}), _jsx("b", { children: "DEALS" }), _jsx("span", { children: "EVERY DAY" })] })] }), _jsxs("section", { className: "products-section", id: "products", children: [_jsxs("div", { className: "section-title", children: [_jsxs("div", { children: [_jsx("small", { children: "HANDPICKED FOR YOU" }), _jsx("h2", { children: category === 'All' ? 'Popular products' : category }), _jsxs("p", { children: [filtered.length, " products found \u00B7 Find what you need at prices you'll love."] })] }), _jsxs("div", { className: "sort-box", children: [_jsx(SlidersHorizontal, { size: 17 }), _jsxs("select", { value: sort, onChange: e => setSort(e.target.value), children: [_jsx("option", { value: "featured", children: "Featured" }), _jsx("option", { value: "low", children: "Price: Low to High" }), _jsx("option", { value: "high", children: "Price: High to Low" }), _jsx("option", { value: "rating", children: "Top Rated" }), _jsx("option", { value: "discount", children: "Biggest discount" })] })] })] }), _jsxs("div", { className: "catalog-filters", children: [_jsxs("label", { children: ["Price range ", _jsxs("select", { value: priceRange, onChange: e => setPriceRange(e.target.value), children: [_jsx("option", { value: "all", children: "All prices" }), _jsx("option", { value: "under1000", children: "Under \u20B91,000" }), _jsx("option", { value: "1000to3000", children: "\u20B91,000 \u2013 \u20B93,000" }), _jsx("option", { value: "3000plus", children: "Above \u20B93,000" })] })] }), _jsxs("label", { className: "filter-check", children: [_jsx("input", { type: "checkbox", checked: minRating, onChange: e => setMinRating(e.target.checked) }), " 4.5\u2605 & above"] }), _jsxs("label", { className: "filter-check", children: [_jsx("input", { type: "checkbox", checked: dealsOnly, onChange: e => setDealsOnly(e.target.checked) }), " Deals only"] }), _jsx("button", { onClick: () => { setPriceRange('all'); setMinRating(false); setDealsOnly(false); setQuery(''); setSort('featured'); setCategory('All'); }, children: "Clear filters" })] }), _jsx("div", { className: "product-grid", children: filtered.map((p, i) => _jsxs(motion.article, { className: "product-card", initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: (i % 4) * .045 }, children: [_jsxs("div", { className: "product-photo", children: [_jsx("img", { src: p.imageUrl, alt: p.name }), p.badge && _jsx("span", { className: "product-badge", children: p.badge }), _jsx("button", { className: 'wish ' + (wish.includes(p.id) ? 'on' : ''), onClick: () => setWish(w => w.includes(p.id) ? w.filter(x => x !== p.id) : [...w, p.id]), children: _jsx(Heart, { size: 17, fill: wish.includes(p.id) ? 'currentColor' : 'none' }) }), _jsxs("button", { className: "quick-add", onClick: () => add(p), children: [" ", _jsx(Plus, { size: 16 }), " ", (cart.find(x => x.product.id === p.id)?.qty || 0) > 0 ? `IN CART · ${cart.find(x => x.product.id === p.id).qty}` : "ADD TO CART"] })] }), _jsxs("div", { className: "product-info", children: [_jsx("small", { children: (typeof p.category === 'string' ? p.category : p.category?.name) || 'NAVIRA' }), _jsx("h3", { children: p.name }), _jsxs("div", { className: "rating", children: [_jsx(Star, { size: 13, fill: "currentColor" }), " ", p.rating || 4.3, " ", _jsx("span", { children: "\u2022 1,240 ratings" })] }), _jsxs("div", { className: "prices", children: [_jsx("b", { children: rupee(p.price) }), _jsx("del", { children: rupee(p.originalPrice || p.price * 1.3) }), _jsxs("strong", { children: [Math.max(0, Math.round((1 - p.price / (p.originalPrice || p.price)) * 100)), "% off"] })] }), _jsx("button", { className: "add-mobile", onClick: () => add(p), children: "Add to cart" })] })] }, p.id)) }), filtered.length === 0 && _jsx("div", { className: "no-results", children: "No products found. Try another search or category." })] }), _jsxs("section", { className: "trust-banner", children: [_jsxs("div", { children: [_jsx("b", { children: "Shopping made simple." }), _jsx("span", { children: "Great products, honest prices and a smooth experience \u2014 all in one place." })] }), _jsx("button", { onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }), children: "Back to top \u2191" })] })] }), _jsxs("footer", { children: [_jsxs("a", { className: "logo", href: "#", children: [_jsx("span", { className: "logo-icon", children: "N" }), _jsxs("span", { children: ["NAVI", _jsx("span", { className: "orange", children: "RA" }), _jsx("small", { children: "SHOP SMART. LIVE BETTER." })] })] }), _jsx("span", { children: "\u00A9 2026 NAVIRA. All rights reserved." }), _jsx("button", { type: "button", className: "footer-help", onClick: () => { setSupportOpen(true); setSupportSuccess(''); }, children: "Contact support · Help · About us · Terms · Privacy" })] }), _jsx(AnimatePresence, { children: cartOpen && _jsxs(_Fragment, { children: [_jsx(motion.div, { className: "shade", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: () => setCartOpen(false) }), _jsxs(motion.aside, { className: "cart-panel", initial: { x: 420 }, animate: { x: 0 }, exit: { x: 420 }, children: [_jsxs("div", { className: "panel-head", children: [_jsxs("h2", { children: ["Your cart (", count, ")"] }), _jsx("button", { onClick: () => setCartOpen(false), children: _jsx(X, {}) })] }), cart.length === 0 ? _jsxs("div", { className: "cart-empty", children: [_jsx(ShoppingCart, { size: 42 }), _jsx("h3", { children: "Your cart is empty" }), _jsx("p", { children: "Looks like you haven't added anything yet." })] }) : _jsxs(_Fragment, { children: [_jsx("div", { className: "cart-items", children: cart.map(l => _jsxs("div", { className: "cart-item", children: [_jsx("img", { src: l.product.imageUrl }), _jsxs("div", { children: [_jsx("b", { children: l.product.name }), _jsx("strong", { children: rupee(l.product.price) }), _jsxs("div", { className: "qty", children: [_jsx("button", { onClick: () => setCart(c => c.map(x => x.product.id === l.product.id ? { ...x, qty: x.qty - 1 } : x).filter(x => x.qty > 0)), children: _jsx(Minus, { size: 13 }) }), l.qty, _jsx("button", { onClick: () => setCart(c => c.map(x => x.product.id === l.product.id ? { ...x, qty: x.qty + 1 } : x)), children: _jsx(Plus, { size: 13 }) })] })] })] }, l.product.id)) }), _jsxs("div", { className: "cart-bottom", children: [_jsxs("div", { children: [_jsx("span", { children: "Subtotal" }), _jsx("b", { children: rupee(total) })] }), _jsx("small", { children: "Delivery charges calculated at checkout." }), _jsx("button", { onClick: () => { setCartOpen(false); if (!user) {
                                                        setAuthMode('register');
                                                        setAuthOpen(true);
                                                    }
                                                    else
                                                        setCheckoutOpen(true); }, children: "Proceed to checkout \u2192" })] })] })] })] }) }), _jsx(AnimatePresence, { children: authOpen && _jsxs(_Fragment, { children: [_jsx(motion.div, { className: "shade", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: () => setAuthOpen(false) }), _jsxs(motion.div, { className: "auth-modal", initial: { opacity: 0, y: 25, scale: .97 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 20 }, children: [_jsx("button", { className: "close-modal", onClick: () => setAuthOpen(false), children: _jsx(X, {}) }), _jsxs("div", { className: "auth-brand", children: [_jsx("span", { className: "logo-icon", children: "N" }), _jsxs("b", { children: ["NAVI", _jsx("span", { className: "orange", children: "RA" })] })] }), _jsx("small", { className: "auth-eyebrow", children: authMode === 'register' ? 'NEW TO NAVIRA? CREATE YOUR ACCOUNT' : 'WELCOME BACK' }), _jsx("h2", { children: authMode === 'register' ? 'Create your NAVIRA account' : 'Login to NAVIRA' }), _jsx("p", { children: authMode === 'register' ? 'New here? Register first. Once your account is created, you can log in anytime.' : 'Already registered? Enter your account details to continue shopping.' }), authMode === 'register' && _jsxs(_Fragment, { children: [_jsxs("label", { children: ["Full name", _jsx("input", { value: fullName, onChange: e => setFullName(e.target.value), placeholder: "Enter your full name" })] }), _jsxs("label", { children: ["Register as", _jsxs("select", { value: selectedRole, onChange: e => setSelectedRole(e.target.value), children: [_jsx("option", { value: "USER", children: "Customer / User" }), _jsx("option", { value: "ADMIN", children: "Administrator" })] })] }), selectedRole === 'ADMIN' && _jsxs("label", { children: ["Administrator registration code", _jsx("input", { value: adminRegistrationCode, onChange: e => setAdminRegistrationCode(e.target.value), placeholder: "Enter admin invitation code" })] })] }), _jsxs("label", { children: ["Email address", _jsx("input", { type: "email", value: email, onChange: e => setEmail(e.target.value), placeholder: "you@example.com" })] }), _jsxs("label", { children: ["Password", _jsx("input", { type: "password", value: password, onChange: e => setPassword(e.target.value), placeholder: "At least 8 characters" })] }), authError && _jsx("div", { className: "auth-error", children: authError }), _jsx("button", { className: "auth-submit", disabled: authBusy || !email || !password || (authMode === 'register' && (!fullName || (selectedRole === 'ADMIN' && !adminRegistrationCode))), onClick: authenticate, children: authBusy ? 'Please wait…' : authMode === 'register' ? 'Create account' : 'Login securely' }), _jsxs("div", { className: "auth-switch", children: [authMode === 'register' ? 'Already have an account?' : 'New to NAVIRA?', " ", _jsx("button", { onClick: () => { setAuthMode(authMode === 'register' ? 'login' : 'register'); setAuthError(''); setSelectedRole('USER'); setAdminRegistrationCode(''); }, children: authMode === 'register' ? 'Login' : 'Create an account' })] })] })] }) }), _jsx(AnimatePresence, { children: checkoutOpen && _jsxs(_Fragment, { children: [_jsx(motion.div, { className: "shade", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: () => setCheckoutOpen(false) }), _jsxs(motion.div, { className: "checkout-modal", initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, children: [_jsx("button", { className: "close-modal", onClick: () => setCheckoutOpen(false), children: _jsx(X, {}) }), _jsx("small", { children: "SECURE CHECKOUT" }), _jsx("h2", { children: "Delivery details" }), _jsxs("label", { children: ["Delivery address", _jsx("textarea", { value: address, onChange: e => setAddress(e.target.value), placeholder: "House no, street, city, PIN code" })] }), _jsxs("label", { children: ["Phone number", _jsx("input", { value: phone, onChange: e => setPhone(e.target.value), placeholder: "10-digit mobile number" })] }), _jsxs("label", { children: ["Payment method", _jsxs("select", { value: payment, onChange: e => setPayment(e.target.value), children: [_jsx("option", { value: "COD", children: "Cash on Delivery" }), _jsx("option", { value: "UPI", children: "UPI (gateway integration required)" }), _jsx("option", { value: "CARD", children: "Credit / Debit Card (gateway integration required)" })] })] }), _jsxs("div", { className: "checkout-sum", children: [_jsx("span", { children: "Order total" }), _jsx("b", { children: rupee(total) })] }), _jsx("button", { className: "auth-submit", onClick: checkout, children: "Place order" }), _jsx("p", { className: "payment-note", children: "UPI and card selections are UI options only until a payment gateway is connected. COD demo orders can be placed." })] })] }) }), _jsx(AnimatePresence, { children: workspace && _jsxs(_Fragment, { children: [_jsx(motion.div, { className: "shade", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: () => setWorkspace(null) }), _jsxs(motion.section, { className: "workspace-modal", initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 15 }, children: [_jsxs("div", { className: "workspace-head", children: [_jsxs("div", { children: [_jsx("small", { children: "NAVIRA ACCOUNT CENTRE" }), _jsx("h2", { children: workspace === 'admin' ? 'Admin dashboard' : workspace === 'profile' ? 'Edit profile' : 'Your orders & account' })] }), _jsx("button", { onClick: () => setWorkspace(null), children: _jsx(X, {}) })] }), workspace === 'admin' && !admin ? _jsxs("div", { className: "admin-login", children: [_jsx("p", { children: "Sign in with your store administrator account." }), _jsxs("label", { children: ["Admin email", _jsx("input", { value: adminEmail, onChange: e => setAdminEmail(e.target.value), placeholder: "admin@navira.in" })] }), _jsxs("label", { children: ["Password", _jsx("input", { type: "password", value: adminPassword, onChange: e => setAdminPassword(e.target.value), placeholder: "Admin password" })] }), adminError && _jsx("p", { className: "auth-error", children: adminError }), _jsx("button", { className: "auth-submit", onClick: adminLogin, children: "Open admin dashboard" })] }) : workspace === 'admin' ? _jsxs(_Fragment, { children: [_jsxs("div", { className: "admin-stats", children: [_jsxs("div", { children: [_jsx("b", { children: adminProducts.length }), _jsx("span", { children: "Products" })] }), _jsxs("div", { children: [_jsx("b", { children: orders.length }), _jsx("span", { children: "Orders" })] }), _jsxs("div", { children: [_jsx("b", { children: orders.filter(o => o.status === 'PLACED').length }), _jsx("span", { children: "Active orders" })] })] }), _jsxs("div", { className: "workspace-actions", children: [_jsx("h3", { children: "Product catalogue" }), _jsxs("button", { className: "auth-submit", onClick: () => setEditingProduct({ name: '', description: '', price: '', originalPrice: '', imageUrl: '', category: 'Electronics' }), children: [_jsx(Plus, { size: 16 }), " Add product"] })] }), _jsx("div", { className: "manage-list", children: adminProducts.map(p => _jsxs("div", { children: [_jsx("img", { src: p.imageUrl }), _jsxs("span", { children: [_jsx("b", { children: p.name }), _jsxs("small", { children: [rupee(p.price), " \u00B7 ", typeof p.category === 'string' ? p.category : p.category?.name] })] }), _jsx("button", { onClick: () => setEditingProduct({ ...p, category: typeof p.category === 'string' ? p.category : p.category?.name }), children: "Edit" }), _jsx("button", { onClick: async () => { try {
                                                            await api.delete('/products/' + p.id);
                                                            await loadAdminProducts();
                                                            toast('Product deleted successfully');
                                                        }
                                                        catch (e) {
                                                            console.error('Product delete failed:', e.response?.data || e);
                                                            toast(e?.response?.data?.message || `Delete failed: ${e.response?.status || e.message}`);
                                                        } }, children: "Delete" })] }, p.id)) }), _jsx("h3", { children: "Order fulfilment" }), _jsx("div", { className: "manage-list", children: orders.map(o => _jsxs("div", { children: [_jsxs("span", { children: [_jsx("b", { children: o.orderNumber || o.id }), _jsxs("small", { children: [o.customerName, " \u00B7 ", rupee(o.total)] })] }), _jsxs("select", { value: o.status, onChange: async (e) => { try {
                                                            const r = await api.patch(`/orders/${o.id}/status`, { status: e.target.value });
                                                            setOrders(old => old.map(x => x.id === o.id ? { ...x, ...r.data } : x));
                                                        }
                                                        catch {
                                                            toast('Unable to update order status');
                                                        } }, children: [_jsx("option", { children: "PLACED" }), _jsx("option", { children: "CONFIRMED" }), _jsx("option", { children: "PACKED" }), _jsx("option", { children: "SHIPPED" }), _jsx("option", { children: "OUT FOR DELIVERY" }), _jsx("option", { children: "DELIVERED" }), _jsx("option", { children: "CANCELLED" })] })] }, o.id)) }), _jsxs("section", { className: "admin-support-section", children: [_jsxs("div", { className: "workspace-actions", children: [_jsx("h3", { children: "Customer Support Requests" }), _jsx("button", { className: "auth-submit", onClick: loadSupportRequests, disabled: supportLoading, children: supportLoading ? "Loading..." : "Refresh Requests" })] }), supportLoading ? _jsx("p", { children: "Loading support requests..." }) : supportRequests.length === 0 ? _jsx("p", { children: "No customer support requests found." }) : _jsx("div", { className: "manage-list", children: supportRequests.map((request) => _jsxs("article", { className: "support-request-card", children: [
    _jsx("h4", { children: request.subject }),
    _jsxs("p", { children: [_jsx("b", { children: "Customer: " }), request.name] }),
    _jsxs("p", { children: [_jsx("b", { children: "Email: " }), request.email] }),
    _jsxs("p", { children: [_jsx("b", { children: "Message: " }), request.message] }),
    _jsxs("label", { children: ["Status: ", _jsxs("select", { value: request.status || "NEW", onChange: e => updateSupportStatus(request.id, e.target.value), children: [
        _jsx("option", { value: "NEW", children: "NEW" }),
        _jsx("option", { value: "IN_PROGRESS", children: "IN PROGRESS" }),
        _jsx("option", { value: "RESOLVED", children: "RESOLVED" })
    ] })] }),
    _jsx("small", { children: request.createdAt ? new Date(request.createdAt).toLocaleString() : "" }),
    _jsx("button", { className: "auth-submit", onClick: () => loadSupportConversation(request), children: "Open Conversation / Reply" })
] }, request.id)) })] }),
selectedSupportRequest ? _jsxs("section", { className: "support-conversation", children: [
    _jsx("h3", { children: "Support Conversation" }),
    _jsx("h4", { children: selectedSupportRequest.subject }),
    _jsxs("p", { children: [_jsx("b", { children: "Customer message: " }), selectedSupportRequest.message] }),
    _jsx("div", { className: "support-replies", children: supportReplies.map(reply => _jsxs("article", { className: "support-reply", children: [
        _jsx("b", { children: reply.senderRole === "ADMIN" ? "NAVIRA Support" : "Customer" }),
        _jsx("p", { children: reply.message }),
        _jsx("small", { children: reply.createdAt ? new Date(reply.createdAt).toLocaleString() : "" })
    ] }, reply.id)) }),
    _jsx("textarea", { value: supportReplyText, onChange: e => setSupportReplyText(e.target.value), placeholder: "Write your reply...", rows: 4, maxLength: 4000 }),
    _jsx("button", { className: "auth-submit", disabled: replyLoading, onClick: sendSupportReply, children: replyLoading ? "Sending..." : "Send Reply" }),
    _jsx("button", { className: "text-action", onClick: () => { setSelectedSupportRequest(null); setSupportReplies([]); }, children: "Close conversation" })
] }) : null,
_jsx("button", { className: "text-action", onClick: () => { setAdmin(false); setWorkspace(null); }, children: "Exit admin mode" })] }) : _jsxs(_Fragment, { children: [_jsxs("div", { className: "account-tabs", children: [_jsx("button", { onClick: () => setWorkspace('orders'), children: "My orders" }), _jsx("button", { onClick: async () => { setSelectedSupportRequest(null); setSupportReplies([]); setSupportName(user?.name || ''); setSupportEmail(user?.email || ''); setSupportSubject(''); setSupportMessage(''); setSupportSuccess(''); await loadMySupportRequests(); setWorkspace('support'); }, children: "My Support Requests" }), _jsx("button", { onClick: () => { setProfileName(user?.name || ''); setProfilePhone(phone); setProfileAddress(address); setWorkspace('profile'); }, children: "Edit profile" })] }), workspace === 'profile' ? _jsxs("div", { className: "admin-login", children: [_jsxs("label", { children: ["Full name", _jsx("input", { value: profileName, onChange: e => setProfileName(e.target.value) })] }), _jsxs("label", { children: ["Phone", _jsx("input", { value: profilePhone, onChange: e => setProfilePhone(e.target.value) })] }), _jsxs("label", { children: ["Delivery address", _jsx("textarea", { value: profileAddress, onChange: e => setProfileAddress(e.target.value) })] }), _jsx("button", { className: "auth-submit", onClick: async () => { try {
                                                        const r = await api.put('/auth/profile', { name: profileName, phone: profilePhone, address: profileAddress });
                                                        setUser(r.data);
                                                        setPhone(profilePhone);
                                                        setAddress(profileAddress);
                                                        toast('Profile updated');
                                                        setWorkspace('orders');
                                                    }
                                                    catch {
                                                        toast('Could not update profile');
                                                    } }, children: "Save changes" })] }) : workspace === 'support' ? _jsxs("section", { className: "customer-support-section", children: [
    _jsxs("div", { className: "workspace-actions", children: [
        _jsx("h3", { children: "My Support Requests" }),
        _jsx("button", { className: "auth-submit", onClick: loadMySupportRequests, disabled: mySupportLoading, children: mySupportLoading ? "Loading..." : "Refresh" })
    ] }),
    _jsxs("div", { className: "support-compose", children: [
        _jsx("h3", { children: "Send a message to NAVIRA Support" }),
        _jsx("p", { children: "Describe your question or issue. Your request and all replies will remain saved in your account." }),
        _jsxs("label", { children: ["Your name", _jsx("input", { value: supportName, onChange: e => setSupportName(e.target.value), maxLength: 120, placeholder: "Your name" })] }),
        _jsxs("label", { children: ["Email address", _jsx("input", { type: "email", value: supportEmail, onChange: e => setSupportEmail(e.target.value), maxLength: 180, placeholder: "Your account email" })] }),
        _jsxs("label", { children: ["Subject", _jsx("input", { value: supportSubject, onChange: e => setSupportSubject(e.target.value), maxLength: 160, placeholder: "What do you need help with?" })] }),
        _jsxs("label", { children: ["Message", _jsx("textarea", { value: supportMessage, onChange: e => setSupportMessage(e.target.value), rows: 5, maxLength: 4000, placeholder: "Write your request here..." })] }),
        _jsx("button", { className: "auth-submit", disabled: supportBusy, onClick: submitSupport, children: supportBusy ? "Sending request..." : "Send Request to Admin" }),
        supportSuccess ? _jsx("p", { className: "support-success", role: "status", children: supportSuccess }) : null
    ] }),
    mySupportLoading ? _jsx("p", { children: "Loading your support requests..." }) :
    mySupportRequests.length === 0 ? _jsx("p", { children: "You have not submitted any support requests yet." }) :
    _jsx("div", { className: "manage-list", children: mySupportRequests.map(request => _jsxs("article", { className: "support-request-card", children: [
        _jsx("h4", { children: request.subject }),
        _jsxs("p", { children: [_jsx("b", { children: "Message: " }), request.message] }),
        _jsxs("p", { children: [_jsx("b", { children: "Status: " }), request.status || "NEW"] }),
        _jsx("small", { children: request.createdAt ? new Date(request.createdAt).toLocaleString() : "" }),
        _jsx("button", { className: "auth-submit", onClick: () => loadSupportConversation(request), children: "View Conversation" })
    ] }, request.id)) }),
    selectedSupportRequest ? _jsxs("section", { className: "support-conversation", children: [
        _jsx("h3", { children: "Support Conversation" }),
        _jsx("h4", { children: selectedSupportRequest.subject }),
        _jsxs("p", { children: [_jsx("b", { children: "Your original message: " }), selectedSupportRequest.message] }),
        _jsx("div", { className: "support-replies", children: supportReplies.map(reply => _jsxs("article", { className: "support-reply", children: [
            _jsx("b", { children: reply.senderRole === "ADMIN" ? "NAVIRA Support" : "You" }),
            _jsx("p", { children: reply.message }),
            _jsx("small", { children: reply.createdAt ? new Date(reply.createdAt).toLocaleString() : "" })
        ] }, reply.id)) }),
        _jsx("textarea", { value: supportReplyText, onChange: e => setSupportReplyText(e.target.value), placeholder: "Write a reply to support...", rows: 4, maxLength: 4000 }),
        _jsx("button", { className: "auth-submit", disabled: replyLoading, onClick: sendSupportReply, children: replyLoading ? "Sending..." : "Send Message" }),
        _jsx("button", { className: "text-action", onClick: () => { setSelectedSupportRequest(null); setSupportReplies([]); }, children: "Close conversation" })
    ] }) : null
] }) : orders.filter(o => o.customerEmail === user?.email).length === 0 ? _jsxs("div", { className: "cart-empty", children: [_jsx(PackageCheck, { size: 40 }), _jsx("h3", { children: "No orders yet" }), _jsx("p", { children: "Your placed orders and tracking updates will appear here." })] }) : _jsx("div", { className: "manage-list", children: orders.filter(o => o.customerEmail === user?.email).map(o => _jsxs("article", { className: "order-card", children: [_jsxs("div", { children: [_jsx("b", { children: o.orderNumber || o.id }), _jsx("span", { className: 'order-status ' + o.status.toLowerCase().replaceAll(' ', '-'), children: o.status }), _jsxs("small", { children: [new Date(o.createdAt).toLocaleString(), " \u00B7 ", rupee(o.total)] }), _jsx("small", { children: o.items.map((x) => `${x.name} × ${x.qty}`).join(', ') }), _jsx("div", { className: "tracking-steps", children: ['PLACED', 'CONFIRMED', 'PACKED', 'SHIPPED', 'OUT FOR DELIVERY', 'DELIVERED'].map((step, i) => _jsx("span", { className: ['PLACED', 'CONFIRMED', 'PACKED', 'SHIPPED', 'OUT FOR DELIVERY', 'DELIVERED'].indexOf(o.status) >= i ? 'done' : '', children: step }, step)) })] }), ['PLACED', 'CONFIRMED'].includes(o.status) && _jsx("button", { onClick: () => cancelOrder(o.id), children: "Cancel order" })] }, o.id)) })] })] })] }) }), _jsx(AnimatePresence, { children: supportOpen && _jsxs(_Fragment, { children: [_jsx(motion.div, { className: "shade", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: () => setSupportOpen(false) }), _jsxs(motion.section, { className: "checkout-modal support-modal", initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, role: "dialog", "aria-modal": "true", "aria-labelledby": "support-title", children: [_jsx("button", { className: "close-modal", onClick: () => setSupportOpen(false), "aria-label": "Close support form", children: _jsx(X, {}) }), _jsx("small", { children: "CUSTOMER CARE · NAVIRA" }), _jsx("h2", { id: "support-title", children: "How can we help?" }), _jsx("p", { children: "Send our support team a message. Your request will be saved so the team can follow up." }), supportSuccess ? _jsxs("div", { className: "support-success", role: "status", children: [_jsx("b", { children: "Request received" }), _jsx("span", { children: supportSuccess }), _jsx("button", { className: "auth-submit", onClick: () => setSupportOpen(false), children: "Close" })] }) : _jsxs(_Fragment, { children: [_jsxs("label", { children: ["Your name", _jsx("input", { value: supportName, onChange: e => setSupportName(e.target.value), placeholder: "Enter your name", maxLength: 120 })] }), _jsxs("label", { children: ["Email address", _jsx("input", { type: "email", value: supportEmail, onChange: e => setSupportEmail(e.target.value), placeholder: "you@example.com", maxLength: 180 })] }), _jsxs("label", { children: ["Subject", _jsx("input", { value: supportSubject, onChange: e => setSupportSubject(e.target.value), placeholder: "What do you need help with?", maxLength: 160 })] }), _jsxs("label", { children: ["Message", _jsx("textarea", { value: supportMessage, onChange: e => setSupportMessage(e.target.value), placeholder: "Describe your question or issue", rows: 5, maxLength: 4000 })] }), _jsx("button", { className: "auth-submit", disabled: supportBusy, onClick: submitSupport, children: supportBusy ? "Submitting…" : "Submit support request" })] })] })] }) }), _jsx(AnimatePresence, { children: editingProduct && _jsxs(_Fragment, { children: [_jsx(motion.div, { className: "shade", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: () => setEditingProduct(null) }), _jsxs(motion.div, { className: "checkout-modal product-editor", initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, children: [_jsx("button", { className: "close-modal", onClick: () => setEditingProduct(null), children: _jsx(X, {}) }), _jsx("small", { children: "CATALOGUE MANAGEMENT" }), _jsx("h2", { children: editingProduct.id ? 'Edit product' : 'Add new product' }), [['name', 'Product name'], ['description', 'Description'], ['price', 'Selling price'], ['originalPrice', 'Original price'], ['sku', 'SKU'], ['stock', 'Stock quantity'], ['imageUrl', 'Image URL'], ['category', 'Category'], ['active', 'Product status']].map(([key, label]) => _jsxs("label", { children: [label, key === 'active' ? _jsxs("select", { value: editingProduct.active === false ? 'false' : 'true', onChange: e => setEditingProduct({ ...editingProduct, active: e.target.value === 'true' }), children: [_jsx("option", { value: 'true', children: 'Active' }), _jsx("option", { value: 'false', children: 'Inactive' })] }) : key === 'category' ? _jsxs("select", { value: typeof editingProduct.category === 'object' ? (editingProduct.category?.name || 'Electronics') : (editingProduct.category || 'Electronics'), onChange: e => setEditingProduct({ ...editingProduct, category: e.target.value }), children: [_jsx("option", { value: 'Electronics', children: 'Electronics' }), _jsx("option", { value: 'Fashion', children: 'Fashion' }), _jsx("option", { value: 'Home & Living', children: 'Home & Living' }), _jsx("option", { value: 'Beauty', children: 'Beauty' }), _jsx("option", { value: 'Sports', children: 'Sports' })] }) : _jsx("input", { type: key === 'price' || key === 'originalPrice' || key === 'stock' ? 'number' : 'text', min: key === 'stock' ? '0' : undefined, value: editingProduct[key] ?? '', onChange: e => setEditingProduct({ ...editingProduct, [key]: e.target.value }) })] }, key)), _jsx("button", { className: "auth-submit", onClick: saveProduct, children: "Save product" })] })] }) }), notice && _jsx(motion.div, { className: "toast", initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 }, children: notice })] });
}
