import { DashboardPanel } from "@/components/dashboard-panel";

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
      <p className="mt-2 text-slate-600">
        View all customer contact forms and purchase orders from MongoDB.
      </p>
      <DashboardPanel />
    </main>
  );
}
