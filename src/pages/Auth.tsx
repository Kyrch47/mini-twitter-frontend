import { useState } from "react";
import LoginForm from "../components/auth/LoginForm";
import RegisterForm from "../components/auth/RegisterForm";
import { Link } from "react-router";
import Logo from "../components/common/Logo";

interface TabProps {
  label: string;
  isActive: boolean;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

const Tab = ({ label, isActive, onClick }: TabProps) => (
  <button
    onClick={onClick}
    className={`w-full p-4 font-semibold border-b-3 transition-all cursor-pointer ${
      isActive
        ? "text-primary border-primary dark:text-white"
        : "text-secondary-input border-transparent"
    }`}
  >
    {label}
  </button>
);

function Auth() {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  return (
    <div className="mx-auto flex w-120 max-w-svw flex-col items-center gap-8 px-4">
      <Link to="/" className="h-7">
        <Logo />
      </Link>
      <div className="w-full flex justify-center border-b border-input-border dark:border-horizontal-bar">
        <Tab
          label="Login"
          isActive={activeTab === "login"}
          onClick={() => setActiveTab("login")}
        />
        <Tab
          label="Cadastrar"
          isActive={activeTab === "register"}
          onClick={() => setActiveTab("register")}
        />
      </div>

      <div className="self-start my-3">
        <h1 className="text-3xl font-semibold">
          {activeTab === "login" ? "Olá, de novo!" : "Olá,vamos conversar!"}
        </h1>
        <p className="text-secondary-input dark:text-secondary-dark">
          {activeTab === "login"
            ? "Por favor, insira os seus dados para fazer login."
            : "Por favor, insira os dados solicitados para fazer cadastro."}
        </p>
      </div>

      <div className="w-full flex flex-col gap-3">
        {activeTab === "login" ? <LoginForm /> : <RegisterForm />}

        <Link to="/" className=" text-primary hover:underline self-center">
          ou continue sem login
        </Link>
      </div>

      <p className="w-85 text-secondary-input dark:text-secondary-dark text-sm text-center">
        Ao clicar em continuar, você concorda com nossos{" "}
        <span className="underline">Termos de Serviço</span> e{" "}
        <span className="underline">Política de Privacidade</span>.
      </p>
    </div>
  );
}

export default Auth;
