import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { getRegisterErrorMessage, registerUser } from "../../api/auth.api";
import { registerSchema, type RegisterSchema } from "../../schemas/auth.schema";
import Input from "../common/Input";
import PasswordInput from "../common/PasswordInput";
import PrimaryButton from "../common/PrimaryButton";
import { Sms, User } from "iconsax-reactjs";

function RegisterForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: () => {
      reset();
    },
  });

  const onSubmit = (values: RegisterSchema) => {
    registerMutation.mutate(values);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5 w-full"
      noValidate
    >
      <Input
        label="Nome"
        type="text"
        placeholder="Insira o seu nome"
        icon={<User size={20} />}
        autoComplete="name"
        error={errors.name?.message}
        {...register("name")}
      />
      <Input
        label="E-mail"
        type="email"
        placeholder="Insira o seu e-mail"
        icon={<Sms size={20} />}
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />
      <PasswordInput
        label="Senha"
        placeholder="Insira a sua senha"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register("password")}
      />

      {registerMutation.isError && (
        <p className="text-sm text-red-500">
          {getRegisterErrorMessage(registerMutation.error)}
        </p>
      )}

      {registerMutation.isSuccess && (
        <p className="text-sm text-emerald-500">
          Cadastro realizado com sucesso
        </p>
      )}

      <PrimaryButton
        type="submit"
        variant="filled"
        className="mt-4 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={registerMutation.isPending}
      >
        Continuar
      </PrimaryButton>
    </form>
  );
}

export default RegisterForm;
