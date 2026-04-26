interface User {
  id: number;
  name: string;
  email: string;
}

interface Props {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
  isDeleting: boolean;
}

export default function UserCard({ user, onEdit, onDelete, isDeleting }: Props) {
  return (
    <div className="bg-gray-800 p-5 rounded-lg flex flex-col gap-3 shadow-lg border border-gray-700 hover:border-blue-500 transition">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 text-white font-bold w-11 h-11 rounded-full flex items-center justify-center text-lg shrink-0">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div className="overflow-hidden">
          <h3 className="text-white font-semibold truncate">{user.name}</h3>
          <p className="text-gray-400 text-sm truncate">{user.email}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(user)}
          className="flex-1 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold py-1.5 rounded-lg transition text-sm"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(user.id)}
          disabled={isDeleting}
          className="flex-1 bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-1.5 rounded-lg transition text-sm"
        >
          {isDeleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  );
}