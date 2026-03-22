import { Sms } from "iconsax-reactjs";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { getAuthErrorMessage, loginUser } from "../../api/auth.api";
import { useUser } from "../../hooks/useUser";
import { loginSchema, type LoginSchema } from "../../schemas/auth.schema";
import Input from "../common/Input";
import PasswordInput from "../common/PasswordInput";
import PrimaryButton from "../common/PrimaryButton";

function LoginForm() {
  const navigate = useNavigate();
  const { setUser } = useUser();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      setUser({
        id: data.user.id,
        name: data.user.name,
      });
      navigate("/");
    },
  });

  const onSubmit = (values: LoginSchema) => {
    loginMutation.mutate(values);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5 w-full"
      noValidate
    >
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
        autoComplete="current-password"
        error={errors.password?.message}
        {...register("password")}
      />

      {loginMutation.isError && (
        <p className="text-sm text-red-500">
          {getAuthErrorMessage(loginMutation.error)}
        </p>
      )}

      <PrimaryButton
        type="submit"
        variant="filled"
        className="mt-4 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={loginMutation.isPending}
      >
        Continuar
      </PrimaryButton>
    </form>
  );
}

export default LoginForm;
