import SearchBar from "./SearchBar";

interface HeaderProps {
  onSearch: (query: string) => void;
  error?: string;
}

export default function Header({
  onSearch,
  error,
}: HeaderProps) {
  return (
    <header
      className="relative flex h-[280px] flex-col items-center bg-[url('/images/pattern-bg-mobile.png')] bg-cover bg-center px-5 pt-8 text-white md:bg-[url('/images/pattern-bg-desktop.png')]"
    >
      <h1 className="text-3xl font-semibold">
        IP Address Tracker
      </h1>

      <div className="mt-8 w-full max-w-xl">
        <SearchBar onSearch={onSearch} />

        {error && (
          <p className="mt-3 text-center text-sm text-red-300">
            {error}
          </p>
        )}
      </div>
    </header>
  );
}