import { Sms } from "iconsax-reactjs";
import Input from "../common/Input";
import PasswordInput from "../common/PasswordInput";
import PrimaryButton from "../common/PrimaryButton";

function LoginForm() {
  return (
    <form className="flex flex-col gap-5 w-full">
      <Input
        label="E-mail"
        name="email"
        type="email"
        placeholder="Insira o seu e-mail"
        icon={<Sms size={20} />}
      />
      <PasswordInput
        label="Senha"
        name="password"
        placeholder="Insira a sua senha"
      />
      <PrimaryButton type="submit" variant="filled" className="mt-4">
        Continuar
      </PrimaryButton>
    </form>
  );
}

export default LoginForm;
