import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const AuthPage = () => {
  const register = useLocation().pathname === "/register";
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!data.get("email") || !data.get("password") || (register && data.get("password") !== data.get("repeat"))) {
      setError(register ? "Заполни поля и проверь совпадение паролей." : "Введи email и пароль."); return;
    }
    const profile = { name: String(data.get("name") || "Nova user"), email: String(data.get("email")) };
    localStorage.setItem("novashop-user", JSON.stringify(profile));
    navigate("/account");
  };
  return <main className="grid min-h-[70vh] place-items-center bg-[#101412] px-5 py-16 text-white"><div className="w-full max-w-md"><p className="font-mono text-xs uppercase tracking-[0.25em] text-[#d4ff3f]">NOVA / IDENTITY</p><h1 className="mt-5 text-5xl font-black tracking-[-0.06em]">{register ? "Создать доступ." : "С возвращением."}</h1><p className="mt-4 text-[#9aa59d]">{register ? "Сохрани свои подборки и заказы в одном месте." : "Войди, чтобы продолжить покупки."}</p><form onSubmit={submit} className="mt-10 space-y-4">{register && <input name="name" placeholder="Имя и фамилия" className="w-full border-b border-[#3b443f] bg-transparent px-1 py-4 outline-none focus:border-[#d4ff3f]"/>}<input name="email" type="email" placeholder="Email" className="w-full border-b border-[#3b443f] bg-transparent px-1 py-4 outline-none focus:border-[#d4ff3f]"/><input name="password" type="password" placeholder="Пароль" className="w-full border-b border-[#3b443f] bg-transparent px-1 py-4 outline-none focus:border-[#d4ff3f]"/>{register && <input name="repeat" type="password" placeholder="Повтори пароль" className="w-full border-b border-[#3b443f] bg-transparent px-1 py-4 outline-none focus:border-[#d4ff3f]"/>}{error && <p className="text-sm text-red-300">{error}</p>}<button className="mt-5 w-full bg-[#d4ff3f] px-5 py-4 font-black text-[#101412]">{register ? "Зарегистрироваться" : "Войти в Nova"}</button></form><p className="mt-7 text-center text-sm text-[#9aa59d]">{register ? "Уже есть аккаунт?" : "Нет аккаунта?"} <Link className="text-[#d4ff3f]" to={register ? "/login" : "/register"}>{register ? "Войти" : "Создать"}</Link></p></div></main>;
};
export default AuthPage;
