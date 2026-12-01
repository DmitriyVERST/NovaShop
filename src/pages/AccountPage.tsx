import { Link, useNavigate } from "react-router-dom";

const AccountPage = () => {
  const navigate = useNavigate();
  const raw = localStorage.getItem("novashop-user");
  const user = raw ? JSON.parse(raw) as { name: string; email: string } : null;
  if (!user) { navigate("/login"); return null; }
  return <main className="min-h-[70vh] bg-[#f1f2ec] px-5 py-14 lg:px-8"><div className="mx-auto max-w-[1100px]"><p className="font-mono text-xs uppercase tracking-[0.25em] text-[#718078]">04 / PERSONAL SPACE</p><div className="mt-4 flex flex-wrap items-end justify-between gap-5 border-b border-[#cfd5cb] pb-8"><h1 className="text-5xl font-black tracking-[-0.06em]">Привет, {user.name.split(" ")[0]}<span className="text-[#a8c91e]">.</span></h1><button onClick={() => { localStorage.removeItem("novashop-user"); navigate("/"); }} className="text-sm underline underline-offset-4">Выйти</button></div><div className="mt-10 grid gap-5 md:grid-cols-2"><section className="bg-white p-7"><p className="font-mono text-xs uppercase tracking-widest text-[#718078]">Профиль</p><h2 className="mt-7 text-2xl font-black">{user.name}</h2><p className="mt-2 text-[#718078]">{user.email}</p><button className="mt-8 border border-[#cfd5cb] px-5 py-3 text-sm font-bold">Редактировать данные</button></section><section className="bg-[#101412] p-7 text-white"><p className="font-mono text-xs uppercase tracking-widest text-[#d4ff3f]">История</p><h2 className="mt-7 text-2xl font-black">Заказов пока нет</h2><p className="mt-2 text-[#9aa59d]">Твои будущие покупки появятся здесь.</p><Link to="/products" className="mt-8 inline-block text-sm font-bold text-[#d4ff3f]">В каталог →</Link></section></div></div></main>;
};
export default AccountPage;
