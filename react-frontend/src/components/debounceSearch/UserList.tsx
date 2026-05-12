import type { User } from "../../types/User.js";

type Props = {
  users: User[];
};

export function UserList({ users }: Props) {
  return (
    <ul className="grid gap-3">
      {users.map((u) => (
        <li
          key={u.id}
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="font-semibold text-slate-900">{u.name}</div>
          <div className="mt-1 text-sm text-slate-500">{u.email}</div>
        </li>
      ))}
    </ul>
  );
}
