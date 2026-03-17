import Input from "../common/Input";

function RegisterForm() {
  return (
    <form className="flex flex-col gap-5 w-full">
      <Input label="Nome" name="name" type="text" placeholder="Insira o seu nome"/>
      <Input label="E-mail" name="email" type="email" placeholder="Insira o seu e-mail"/>
      <Input label="Senha" name="password" type="password" placeholder="Insira a sua senha"/>
      <button type="submit">Continuar</button>
    </form>
  );
}

export default RegisterForm;
