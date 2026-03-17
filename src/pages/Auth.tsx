import { useState } from "react";
import LoginForm from "../components/auth/LoginForm";
import RegisterForm from "../components/auth/RegisterForm";
import { Link } from "react-router";
import Logo from "../components/common/Logo";

function Auth() {
  const [abaAtiva, setActiveTab] = useState<"login" | "register">("login");

  return (
    <div className="flex flex-col items-center gap-8">
      <Logo />

      <div className="w-full flex justify-center border-b border-input-border dark:border-horizontal-bar">
        <button
          className="w-full p-4 font-semibold text-secondary-input dark:text-secondary-dark"
          onClick={() => setActiveTab("login")}
        >
          Login
        </button>
        <button
          className="w-full p-4 font-semibold text-secondary-input  dark:text-secondary-dark"
          onClick={() => setActiveTab("register")}
        >
          Cadastrar
        </button>
      </div>

      <div className="self-start my-3">
        <h1 className="text-3xl font-semibold">Olá, de novo!</h1>
        <p className="text-secondary-input dark:text-secondary-dark">
          Por favor, insira os seus dados para fazer login.
        </p>
      </div>

      {abaAtiva === "login" ? <LoginForm /> : <RegisterForm />}

      <Link to="/" className="dark:text-secondary-dark">
        Pular a para a home
      </Link>

      <p className="w-85 text-secondary-input dark:text-secondary-dark text-sm text-center">
        Ao clicar em continuar, você concorda com nossos{" "}
        <span className="underline">Termos de Serviço</span> e <span className="underline">Política de Privacidade</span>.
      </p>
    </div>
  );
}

export default Auth;
