import { useEffect, useState, useCallback } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "../services/userService";
import UserCard from "../components/UserCard";
import UserForm from "../components/UserForm";
import Toast from "../components/Toast";

interface User {
  id: number;
  name: string;
  email: string;
}

interface CreateUserRequest {
  name: string;
  email: string;
  password: string;
}

interface UpdateUserRequest {
  name: string;
  email: string;
}

interface ToastState {
  message: string;
  type: "success" | "error";
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getUsers();
      setUsers(data);
    } catch {
      setError("Failed to load users. Check if the API is running.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  async function handleSubmit(data: CreateUserRequest | UpdateUserRequest) {
    if (editingUser) {
      await updateUser(editingUser.id, data as UpdateUserRequest);
      setToast({ message: "User updated successfully!", type: "success" });
    } else {
      await createUser(data as CreateUserRequest);
      setToast({ message: "User created successfully!", type: "success" });
    }
    setShowForm(false);
    setEditingUser(null);
    fetchUsers();
  }

  async function handleDelete(id: number) {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      setDeletingId(id);
      await deleteUser(id);
      setToast({ message: "User deleted successfully!", type: "success" });
      fetchUsers();
    } catch {
      setToast({ message: "Failed to delete user.", type: "error" });
    } finally {
      setDeletingId(null);
    }
  }

  function handleEdit(user: User) {
    setEditingUser(user);
    setShowForm(true);
  }

  function handleCancel() {
    setShowForm(false);
    setEditingUser(null);
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      <header className="bg-gray-800 border-b border-gray-700 px-8 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Atlas ERP</h1>
            <p className="text-gray-400 text-sm">User Management System</p>
          </div>
          <button
            onClick={() => { setEditingUser(null); setShowForm(true); }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2 rounded-lg transition flex items-center gap-2"
          >
            + New User
          </button>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-8 py-8">
        {showForm && (
          <div className="mb-8">
            <UserForm
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              editingUser={editingUser}
            />
          </div>
        )}
        {error && (
          <div className="bg-red-900 border border-red-600 text-red-200 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}
        {!loading && !error && (
          <div className="mb-6">
            <p className="text-gray-400 text-sm">
              {users.length} {users.length === 1 ? "user" : "users"} registered
            </p>
          </div>
        )}
        {loading && (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        {!loading && !error && users.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No users found.</p>
            <p className="text-gray-600 text-sm mt-1">Click "+ New User" to create the first one.</p>
          </div>
        )}
        {!loading && users.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {users.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onEdit={handleEdit}
                onDelete={handleDelete}
                isDeleting={deletingId === user.id}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}