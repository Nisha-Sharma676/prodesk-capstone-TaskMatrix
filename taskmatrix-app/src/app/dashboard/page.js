import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase-server";
import UserSync from "@/providers/UserSync";

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center bg-slate-100">
          <p className="text-lg text-blue-600">Loading TaskMatrix...</p>
        </main>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  await connection();

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data?.user) {
    redirect("/login");
  }

  const user = data.user;

  return (
    <main className="min-h-screen bg-slate-100">
      <UserSync user={user} />

      <nav className="flex items-center justify-between bg-white px-8 py-5 shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600">
          TaskMatrix
        </h1>

        <form action="/auth/signout" method="post">
          <button
            type="submit"
            className="rounded-lg bg-red-500 px-5 py-2 text-white hover:bg-red-600"
          >
            Logout
          </button>
        </form>
      </nav>

      <section className="p-8">
        <h2 className="text-3xl font-bold text-slate-800">
          Welcome, {user.user_metadata?.full_name || user.email}!
        </h2>

        <p className="mt-2 text-slate-500">
          Manage your projects and tasks in one place.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="font-semibold text-slate-600">Total Projects</h3>
            <p className="mt-3 text-3xl font-bold text-blue-600">0</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="font-semibold text-slate-600">Total Tasks</h3>
            <p className="mt-3 text-3xl font-bold text-green-600">0</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h3 className="font-semibold text-slate-600">Completed Tasks</h3>
            <p className="mt-3 text-3xl font-bold text-purple-600">0</p>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-white p-6 shadow">
          <h3 className="font-semibold text-slate-700">Account Details</h3>
          <p className="mt-3 text-slate-600">
            Name: {user.user_metadata?.full_name || "Not provided"}
          </p>
          <p className="mt-2 text-slate-600">Email: {user.email}</p>
          <p className="mt-2 break-all text-slate-600">UID: {user.id}</p>
        </div>
      </section>
    </main>
  );
}



