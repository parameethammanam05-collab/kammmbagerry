/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BAKERY_PRODUCTS } from './data/products';
import { CartItem, Order, Product, ProductCategory } from './types/bakery';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { CraftsmanshipSection, Footer } from './components/CraftsmanshipSection';
import { ProductModal } from './components/ProductModal';
import { CustomCakeModal } from './components/CustomCakeModal';
import { CartDrawer } from './components/CartDrawer';
import { OrderTrackingModal } from './components/OrderTrackingModal';

const CART_STORAGE_KEY = 'gam_bakery_cart_v1';
const ORDERS_STORAGE_KEY = 'gam_bakery_orders_v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCustomCakeOpen, setIsCustomCakeOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Order[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const handleAddToCart = (newItem: CartItem) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === newItem.productId &&
          item.selectedSizeLabel === newItem.selectedSizeLabel &&
          item.selectedFlavor === newItem.selectedFlavor &&
          (item.inscription ?? '') === (newItem.inscription ?? '') &&
          Boolean(item.includeCandles) === Boolean(newItem.includeCandles) &&
          (item.specialNote ?? '') === (newItem.specialNote ?? '')
      );

      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + newItem.quantity }
            : item
        );
      }
      return [...prev, newItem];
    });
    showToast(`เพิ่ม “${newItem.name}” ลงตะกร้าแล้ว`);
  };

  const handleQuickAdd = (product: Product) => {
    const defaultSize = product.sizes[0];
    const defaultFlavor = product.flavors[0] ?? 'สูตรต้นตำรับ';
    handleAddToCart({
      cartItemId: `${product.id}-${defaultSize.id}-${defaultFlavor}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      categoryLabel: product.categoryLabel,
      imageUrl: product.imageUrl,
      svgVariant: product.svgVariant,
      selectedSizeLabel: defaultSize.label,
      selectedFlavor: defaultFlavor,
      includeCandles: product.allowInscription,
      unitPrice: defaultSize.price,
      quantity: 1,
    });
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handlePlaceOrder = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    setIsCartOpen(false);
    setActiveOrderId(newOrder.orderId);
    setIsTrackingOpen(true);
    showToast(`สั่งซื้อสำเร็จ! รหัสออเดอร์ ${newOrder.orderId}`);
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1E1B18]">
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCustomCake={() => setIsCustomCakeOpen(true)}
        onOpenTracking={() => setIsTrackingOpen(true)}
        onSelectCategory={(cat) => setActiveCategory(cat)}
      />

      <main>
        <HeroSection
          onBrowseCatalog={scrollToCatalog}
          onOpenCustomCake={() => setIsCustomCakeOpen(true)}
        />

        <CatalogSection
          products={BAKERY_PRODUCTS}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProduct={(product) => setSelectedProduct(product)}
          onQuickAdd={handleQuickAdd}
          onOpenCustomCake={() => setIsCustomCakeOpen(true)}
        />

        <CraftsmanshipSection onOpenCustomCake={() => setIsCustomCakeOpen(true)} />
      </main>

      <Footer
        onOpenTracking={() => setIsTrackingOpen(true)}
        onOpenCustomCake={() => setIsCustomCakeOpen(true)}
      />

      {/* Modals & Drawers */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CustomCakeModal
        isOpen={isCustomCakeOpen}
        onClose={() => setIsCustomCakeOpen(false)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />

      <OrderTrackingModal
        isOpen={isTrackingOpen}
        orders={orders}
        activeOrderId={activeOrderId}
        onClose={() => setIsTrackingOpen(false)}
        onSelectOrder={(id) => setActiveOrderId(id)}
      />

      {/* Subtle Bottom Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-[#E7E3DB] bg-[#1E1B18] px-4 py-3 text-xs font-medium text-white shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 text-[#E7B1A3] shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="ml-2 underline underline-offset-2 text-[#F3D8D2] hover:text-white cursor-pointer"
          >
            ดูตะกร้า
          </button>
        </div>
      )}
    </div>
  );
}
