import "./SearchBar.css";
import { Input } from "./Input";

export const SearchBar = ({
  placeholder = "Search...",
  ...props
}) => {
  return (
    <label className="relative w-full rounded-md overflow-hidden">
      <Input
        placeholder={placeholder}
        className="pr-10"
        {...props}
      />
      <svg
        className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-muted"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M21 21l-3-3m0-3l-3 3m3-3v12a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h6l2 3 6-3z" />
      </svg>
    </label>
  );
};

SearchBar.displayName = "SearchBar";
