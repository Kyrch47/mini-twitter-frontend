import { useMutation } from "@tanstack/react-query";
import { Link } from "react-router";
import { SearchNormal, LogoutCurve } from "iconsax-reactjs";
import { logoutUser } from "../../api/auth.api";
import Logo from "../common/Logo";
import PrimaryButton from "../common/PrimaryButton";
import { useUser } from "../../hooks/useUser";
import { useAuthToken } from "../../hooks/useAuthToken";
import { clearAuthToken } from "../../utils/auth";

interface HeaderProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
}

function Header({ searchValue, onSearchChange }: HeaderProps) {
  const { setUser } = useUser();
  const { isAuthenticated: isLoggedIn } = useAuthToken();

  const logoutMutation = useMutation({
    mutationFn: logoutUser,
    onMutate: () => {
      clearAuthToken();
      setUser(null);
    },
  });

  return (
    <>
      <header className="w-full border-b border-input-border dark:border-input-dark py-2">
        <div className="flex h-full w-full items-center justify-between gap-4 px-6 sm:px-12">
          <Link
            to="/"
            className="shrink-0 h-4 flex-1 justify-start  hidden sm:block"
          >
            <Logo />
          </Link>

          <div className="max-w-130 hidden md:block flex-1 lg:block">
            <label className="relative block">
              <SearchNormal
                size={20}
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-secondary dark:text-secondary-dark"
              />
              <input
                type="text"
                value={searchValue}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Buscar por post..."
                className="w-full rounded-lg text-secondary bg-white border border-input-border py-2 pr-2 pl-12 placeholder:text-secondary-dark dark:text-secondary-dark dark:bg-input-dark dark:border-input-dark dark:placeholder:text-secondary"
              />
            </label>
          </div>

          {!isLoggedIn ? (
            <div className="flex flex-1 items-center gap-3 justify-end">
              <div className="w-42">
                <PrimaryButton to="/auth" variant="bordered" className="py-2!">
                  Registrar-se
                </PrimaryButton>
              </div>
              <div className="w-36">
                <PrimaryButton to="/auth" variant="filled" className="py-2!">
                  Login
                </PrimaryButton>
              </div>
            </div>
          ) : (
            <div className="flex flex-1 items-center gap-3 justify-end">
              <button
                type="button"
                onClick={() => logoutMutation.mutate()}
                disabled={logoutMutation.isPending}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-dark transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-input-dark cursor-pointer"
              >
                <LogoutCurve size={20} />
              </button>
            </div>
          )}
        </div>
      </header>
    </>
  );
}

export default Header;
