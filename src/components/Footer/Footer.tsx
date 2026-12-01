
import { Link } from "react-router-dom";
import { ArrowUpRight, Camera, Send } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#101412] px-5 py-16 text-[#f5f4ed] lg:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-12 border-b border-[#303634] pb-14 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div><p className="font-mono text-2xl font-black tracking-[-0.08em]">NOVA<span className="text-[#d4ff3f]">/</span>SHOP</p><p className="mt-5 max-w-xs text-sm leading-7 text-[#8b978e]">Кураторская витрина вещей, которые не просят разрешения быть заметными.</p><div className="mt-7 flex gap-3"><a href="https://instagram.com" aria-label="Instagram" className="rounded-full border border-[#3b443f] p-2 transition hover:border-[#d4ff3f] hover:text-[#d4ff3f]"><Camera size={17}/></a><a href="https://t.me" aria-label="Telegram" className="rounded-full border border-[#3b443f] p-2 transition hover:border-[#d4ff3f] hover:text-[#d4ff3f]"><Send size={17}/></a></div></div>
          <div><p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#d4ff3f]">Покупателям</p><div className="flex flex-col gap-3 text-sm text-[#aab3ab]"><Link to="/products">Каталог</Link><Link to="/products">Популярное</Link><Link to="/products">Новинки</Link><Link to="/cart">Корзина</Link></div></div>
          <div><p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#d4ff3f]">Сервис</p><div className="flex flex-col gap-3 text-sm text-[#aab3ab]"><Link to="/">О магазине</Link><Link to="/checkout">Доставка и оплата</Link><Link to="/">Возврат</Link><Link to="/">Конфиденциальность</Link></div></div>
          <div><p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#d4ff3f]">На связи</p><p className="text-sm leading-7 text-[#aab3ab]">hello@novashop.ru<br/>+7 800 555 01 42<br/>Пн–Пт, 10:00—19:00</p><a href="mailto:hello@novashop.ru" className="mt-5 inline-flex items-center gap-2 text-sm font-bold hover:text-[#d4ff3f]">Написать нам <ArrowUpRight size={15}/></a></div>
        </div>
        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-[#68736c] sm:flex-row"><span>© 2026 NOVA/SHOP — made for the curious.</span><span>Политика конфиденциальности</span></div>
      </div>
    </footer>
  );
};

export default Footer;
