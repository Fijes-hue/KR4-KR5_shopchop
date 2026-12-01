import { useCallback, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import AppModals from "./AppModals.jsx";
import OrderDialog from "./OrderDialog.jsx";

export default function Layout() {
  const { pathname } = useLocation();
  const [modal, setModal] = useState(null); // "favorites" | "account" | "phone" | "support" | null
  const [orderOpen, setOrderOpen] = useState(false);
  const [orderProduct, setOrderProduct] = useState("");
  const [sent, setSent] = useState(false);

  const closeModal = useCallback(() => setModal(null), []);
  const closeOrder = useCallback(() => setOrderOpen(false), []);

  const openOrder = useCallback((productName = "") => {
    setOrderProduct(productName);
    setOrderOpen(true);
  }, []);

  const handleSent = () => {
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  // При смене страницы: наверх и закрыть окна
  useEffect(() => {
    window.scrollTo(0, 0);
    setModal(null);
  }, [pathname]);

  return (
    <>
      <Header onOpenModal={setModal} />

      <Outlet context={{ openOrder }} />

      {sent && <p className="success-message">Форма успешно отправлена!</p>}

      <Footer onOpenModal={setModal} />

      <AppModals modal={modal} onClose={closeModal} />
      <OrderDialog
        open={orderOpen}
        product={orderProduct}
        onClose={closeOrder}
        onSent={handleSent}
      />

      <button
        className="btn-top"
        type="button"
        aria-label="Вернуться наверх"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        Up
      </button>

      <button
        className="support-fab"
        type="button"
        aria-label="Написать консультанту"
        onClick={() => setModal("support")}
      >
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
        </svg>
      </button>
    </>
  );
}
