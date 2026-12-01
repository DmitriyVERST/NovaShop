
import { Link, useNavigate } from "react-router-dom";
import { Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { useCart } from "../../context/CartContext";

const Header = () => {
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate(`/products?search=${encodeURIComponent(query)}`);
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#303634] bg-[#101412]/95 text-[#f5f4ed] backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-4 lg:px-8">

        {/* LOGO */}
        <Link to="/" className="shrink-0 font-mono text-xl font-black tracking-[-0.08em]">
          NOVA<span className="text-[#d4ff3f]">/</span>SHOP
        </Link>

        {/* NAVIGATION */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link to="/" className="text-xs font-bold uppercase tracking-[0.16em] text-[#aab3ab] transition hover:text-[#d4ff3f]">01 / Старт</Link>

          <Link to="/products" className="text-xs font-bold uppercase tracking-[0.16em] text-[#aab3ab] transition hover:text-[#d4ff3f]">02 / Каталог</Link>

          <Link to="/cart" className="text-xs font-bold uppercase tracking-[0.16em] text-[#aab3ab] transition hover:text-[#d4ff3f]">03 / Система заказа</Link>
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-5">

          <button
            type="button"
            aria-label="Поиск товаров"
            className="transition hover:text-[#d4ff3f]"
            onClick={() => setSearchOpen((value) => !value)}
          >
            <Search size={21} strokeWidth={1.8} />
          </button>

          <Link to="/login"
            type="button"
            aria-label="Профиль"
            className="transition hover:text-[#d4ff3f]"
          >
            <UserRound size={21} strokeWidth={1.8} />
          </Link>

          <Link
            to="/cart"
            aria-label="Корзина"
              className="relative transition hover:text-[#d4ff3f]"
          >
            <ShoppingBag size={21} strokeWidth={1.8} />

              <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d4ff3f] px-1 font-mono text-[10px] font-bold text-[#101412]">
              {totalItems}
            </span>
          </Link>

          <button type="button" className="md:hidden" onClick={() => setMenuOpen((value) => !value)} aria-label="Меню">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

        </div>
      </div>
      {searchOpen && <form onSubmit={submitSearch} className="border-t border-[#303634] px-5 py-3"><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Искать по каталогу..." className="mx-auto block w-full max-w-[1400px] bg-transparent font-mono text-sm outline-none placeholder:text-[#68736c]" /></form>}
      {menuOpen && <nav className="border-t border-[#303634] px-5 py-5 md:hidden"><div className="flex flex-col gap-5"><Link onClick={() => setMenuOpen(false)} to="/">01 / Старт</Link><Link onClick={() => setMenuOpen(false)} to="/products">02 / Каталог</Link><Link onClick={() => setMenuOpen(false)} to="/cart">03 / Корзина</Link><Link onClick={() => setMenuOpen(false)} to="/login">04 / Войти</Link></div></nav>}
    </header>
  );
};

export default Header;
