import { AppShell } from "../components/AppShell";

export function AdminPage() {
  return (
    <AppShell>
      <div className="px-6 py-10 lg:px-10">
        <h1 className="text-2xl font-bold text-white">Admin</h1>
        <p className="mt-2 max-w-xl text-slate-400">
          College admin tools: bulk CSV upload, analytics, and student tracking — connect your backend here.
        </p>
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-slate-500">
          Admin dashboard placeholder
        </div>
      </div>
    </AppShell>
  );
}
