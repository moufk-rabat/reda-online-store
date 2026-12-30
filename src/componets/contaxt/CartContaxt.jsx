import React, { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export const FREE_SHIPPING_THRESHOLD = 100;

export const CURRENCIES = {
  USD: { code: "USD", symbol: "$", rate: 1 },
  EUR: { code: "EUR", symbol: "€", rate: 0.92 },
  SYP: { code: "SYP", symbol: "ل.س ", rate: 12000 },
};

const PROMO_CODES = {
  SAVE10: { code: "SAVE10", percent: 10 },
  WELCOME15: { code: "WELCOME15", percent: 15 },
  REDA20: { code: "REDA20", percent: 20 },
};

export default function CartProvider({ children }) {
  // Currency
  const [currency, setCurrency] = useState(
    () => localStorage.getItem("storeCurrency") || "USD"
  );

  useEffect(() => {
    localStorage.setItem("storeCurrency", currency);
  }, [currency]);

  const formatPrice = (usdAmount) => {
    const amount = Number(usdAmount) || 0;
    const active = CURRENCIES[currency] || CURRENCIES.USD;
    const converted = amount * active.rate;
    if (active.code === "SYP") {
      return `${Math.round(converted).toLocaleString()} ${active.symbol.trim()}`;
    }
    return `${active.symbol}${converted.toFixed(2)}`;
  };

  // Mini Cart Drawer
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const openCartDrawer = () => setIsCartDrawerOpen(true);
  const closeCartDrawer = () => setIsCartDrawerOpen(false);

  // Quick View Modal
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const openQuickView = (product) => setQuickViewProduct(product);
  const closeQuickView = () => setQuickViewProduct(null);

  // Recently Viewed
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const saved = localStorage.getItem("recentlyViewed");
    return saved ? JSON.parse(saved) : [];
  });

  const addToRecentlyViewed = (product) => {
    if (!product?.id) return;
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((item) => item.id !== product.id);
      return [product, ...filtered].slice(0, 10);
    });
  };

  useEffect(() => {
    localStorage.setItem("recentlyViewed", JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  // Compare Products (max 3)
  const [compareItems, setCompareItems] = useState(() => {
    const saved = localStorage.getItem("compareItems");
    return saved ? JSON.parse(saved) : [];
  });

  const toggleCompare = (product) => {
    const exists = compareItems.some((item) => item.id === product.id);
    if (exists) {
      setCompareItems((prev) => prev.filter((item) => item.id !== product.id));
      return { ok: true, action: "removed" };
    }
    if (compareItems.length >= 3) {
      return {
        ok: false,
        message: "You can compare up to 3 products at a time.",
      };
    }
    setCompareItems((prev) => [...prev, product]);
    return { ok: true, action: "added" };
  };

  const removeFromCompare = (id) => {
    setCompareItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCompare = () => {
    setCompareItems([]);
  };

  useEffect(() => {
    localStorage.setItem("compareItems", JSON.stringify(compareItems));
  }, [compareItems]);

  // Custom Product Reviews
  const [customReviews, setCustomReviews] = useState(() => {
    const saved = localStorage.getItem("productReviews");
    return saved ? JSON.parse(saved) : {};
  });

  const addProductReview = (productId, review) => {
    const newReview = {
      id: Date.now(),
      reviewerName: review.reviewerName.trim(),
      rating: Number(review.rating),
      comment: review.comment.trim(),
      date: new Date().toISOString(),
    };
    setCustomReviews((prev) => ({
      ...prev,
      [productId]: [newReview, ...(prev[productId] || [])],
    }));
  };

  useEffect(() => {
    localStorage.setItem("productReviews", JSON.stringify(customReviews));
  }, [customReviews]);

  // Favorites
  const [favorites, setFavorites] = useState(() => {
    const savedFav = localStorage.getItem("favoritesItems");
    return savedFav ? JSON.parse(savedFav) : [];
  });

  const addToFavorites = (item) => {
    setFavorites((prev) => {
      if (prev.some((i) => i.id === item.id)) return prev;
      return [...prev, item];
    });
  };

  useEffect(() => {
    localStorage.setItem("favoritesItems", JSON.stringify(favorites));
  }, [favorites]);

  const removeFromFavorites = (id) => {
    setFavorites((prev) => prev.filter((i) => i.id !== id));
  };

  // Cart
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Promo Coupon
  const [appliedCoupon, setAppliedCoupon] = useState(() => {
    const saved = localStorage.getItem("appliedCoupon");
    return saved ? JSON.parse(saved) : null;
  });

  const applyCoupon = (rawCode) => {
    const normalized = rawCode.trim().toUpperCase();
    const match = PROMO_CODES[normalized];
    if (!match) {
      return {
        ok: false,
        message: "Invalid promo code. Try SAVE10 or REDA20.",
      };
    }
    setAppliedCoupon(match);
    return { ok: true, coupon: match };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem("appliedCoupon", JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem("appliedCoupon");
    }
  }, [appliedCoupon]);

  const increaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const addToCart = (item) => {
    setCartItems((prevItems) => [...prevItems, { ...item, quantity: 1 }]);
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
  };

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  // Auth (LocalStorage)
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("currentUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const register = ({ name, email, password }) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const exists = users.some(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (exists) {
      return { ok: false, message: "This email is already registered." };
    }
    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    };
    localStorage.setItem("users", JSON.stringify([...users, newUser]));
    const publicUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    };
    setUser(publicUser);
    localStorage.setItem("currentUser", JSON.stringify(publicUser));
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    );
    if (!found) {
      return { ok: false, message: "Invalid email or password." };
    }
    const publicUser = { id: found.id, name: found.name, email: found.email };
    setUser(publicUser);
    localStorage.setItem("currentUser", JSON.stringify(publicUser));
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  // Orders
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  const placeOrder = (customerInfo) => {
    const subtotal = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    const discount = appliedCoupon
      ? (subtotal * appliedCoupon.percent) / 100
      : 0;
    const shipping =
      subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD ? 10 : 0;
    const finalTotal = Math.max(0, subtotal - discount + shipping);

    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleDateString(),
      status: "Confirmed",
      items: cartItems,
      subtotal: Number(subtotal.toFixed(2)),
      discount: Number(discount.toFixed(2)),
      couponCode: appliedCoupon?.code || null,
      shipping,
      total: Number(finalTotal.toFixed(2)),
      customer: customerInfo,
      userEmail: user?.email || customerInfo.email.trim().toLowerCase(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const deleteOrder = (orderId) => {
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
  };

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        addToFavorites,
        favorites,
        removeFromFavorites,
        user,
        register,
        login,
        logout,
        orders,
        placeOrder,
        updateOrderStatus,
        deleteOrder,
        isCartDrawerOpen,
        openCartDrawer,
        closeCartDrawer,
        FREE_SHIPPING_THRESHOLD,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        recentlyViewed,
        addToRecentlyViewed,
        compareItems,
        toggleCompare,
        removeFromCompare,
        clearCompare,
        customReviews,
        addProductReview,
        currency,
        setCurrency,
        formatPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}