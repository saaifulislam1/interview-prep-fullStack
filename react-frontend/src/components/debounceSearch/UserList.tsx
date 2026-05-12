import React from "react";
import type { User } from "../types/User.js";

type Props = {
  users: User[];
};

export function UserList({ users }: Props) {
  return (
    <ul className="list">
      {users.map((u) => (
        <li key={u.id} className="card">
          <div className="name">{u.name}</div>
          <div className="meta">{u.email}</div>
        </li>
      ))}
    </ul>
  );
}
