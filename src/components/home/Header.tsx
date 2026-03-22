import { useMutation } from "@tanstack/react-query";
import { Link } from "react-router";
import { SearchNormal, LogoutCurve } from "iconsax-reactjs";
import { TOKEN_KEY } from "../../api/api";
import { getAuthErrorMessage, logoutUser } from "../../api/auth.api";
import Logo from "../common/Logo";
import PrimaryButton from "../common/PrimaryButton";
import { useUser } from "../../hooks/useUser";

interface HeaderProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
}

function Header({ searchValue, onSearchChange }: HeaderProps) {
  const { userName, userHandle, setUser } = useUser();
  const isLoggedIn = Boolean(userName);

  const logoutMutation = useMutation({
    mutationFn: logoutUser,
    onSettled: () => {
      if (typeof window !== "undefined") {
        localStorage.removeItem(TOKEN_KEY);
      }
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
              <div className="max-w-40 text-right">
                <p className="text-sm text-secondary-dark">{userHandle}</p>
                <p className="font-bold text-secondary-input dark:text-primary-dark overflow-hidden text-ellipsis whitespace-nowrap">
                  {userName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => logoutMutation.mutate()}
                disabled={logoutMutation.isPending}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-dark transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-input-dark"
              >
                <LogoutCurve size={24} />
              </button>
            </div>
          )}
        </div>
      </header>

      {logoutMutation.isError && (
        <div className="mx-auto w-full max-w-360 px-4 pt-4 sm:px-6 lg:px-8">
          <p className="text-sm text-red-400">
            {getAuthErrorMessage(logoutMutation.error)}
          </p>
        </div>
      )}
    </>
  );
}

export default Header;
