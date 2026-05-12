import { useMemo, useState } from "react";
import SearchInput from "../components/debounceSearch/SearchInput.js";
import { UserList } from "../components/debounceSearch/UserList.js";
import { useDebounceValue } from "../hooks/useDebounceSearch.js";
import type { User } from "../types/User.js";

const MOCK_USERS = [
  { id: "1", name: "Aisha Rahman", email: "aisha@example.com" },
  { id: "2", name: "Rafi Ahmed", email: "rafi@example.com" },
  { id: "3", name: "Mehedi Hasan", email: "mehedi@example.com" },
  { id: "4", name: "Nusrat Jahan", email: "nusrat@example.com" },
  { id: "5", name: "Sabrina Chowdhury", email: "sabrina@example.com" },
];

const Search = () => {
  const [query, setQuery] = useState<string>("");

  const debouncedQuery = useDebounceValue(query);

  const filteredUsers = useMemo<User[]>(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return MOCK_USERS;

    return MOCK_USERS.filter((u) => {
      return (
        u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
      );
    });
  }, [debouncedQuery]);

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-col items-center gap-8 px-6 py-12">
      <SearchInput value={query} onChange={setQuery} />

      <p className="text-sm text-slate-600">
        {filteredUsers.length}
        <strong> people found</strong>
      </p>

      <div className="w-full">
        <UserList users={filteredUsers} />
      </div>
    </section>
  );
};

export default Search;
