import React, { useMemo, useState } from "react";
import SearcInput from "../components/debounceSearch/SearcInput.js";
import { UserList } from "../components/debounceSearch/UserList.js";
import { useDebouceValue } from "../hooks/useDebounceSearch.js";
import type { User } from "../types/User.js";
import { includes } from "zod";
const MOCK_USERS = [
  { id: "1", name: "Aisha Rahman", email: "aisha@example.com" },
  { id: "2", name: "Rafi Ahmed", email: "rafi@example.com" },
  { id: "3", name: "Mehedi Hasan", email: "mehedi@example.com" },
  { id: "4", name: "Nusrat Jahan", email: "nusrat@example.com" },
  { id: "5", name: "Sabrina Chowdhury", email: "sabrina@example.com" },
];

const Search = () => {
  const [query, setQuery] = useState<string>("");

  const debouncedQuery = useDebouceValue(query);

  const filteredUser = useMemo<User[]>(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return MOCK_USERS;
    return MOCK_USERS.filter((u) => {
      return (
        u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
      );
    });
  }, [debouncedQuery]);
  return (
    <div className="w-full flex justify-center align-middle gap-10 flex-col mx-auto px-20">
      <SearcInput value={query} onChange={setQuery} />

      {/* result state */}
      <div>
        {filteredUser.length}
        <strong> people found</strong>
      </div>

      {/* userList */}
      <div className="">
        <UserList users={filteredUser} />
      </div>
    </div>
  );
};

export default Search;
