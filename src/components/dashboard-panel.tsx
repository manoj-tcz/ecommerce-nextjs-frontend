"use client";

import { useEffect, useState } from "react";

type DashboardData = {
  summary: {
    totalContacts: number;
    totalOrders: number;
    totalRevenue: number;
  };
  contacts: Array<{
    _id: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    createdAt: string;
  }>;
  orders: Array<{
    _id: string;
    customerName: string;
    phone: string;
    address: string;
    paymentMethod: string;
    total: number;
    status: string;
    createdAt: string;
  }>;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

export function DashboardPanel() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/dashboard`);
        const result = (await response.json()) as DashboardData & { message?: string };
        if (!response.ok) {
          throw new Error(result.message || "Failed to load dashboard.");
        }
        setData(result);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to load dashboard.";
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  if (loading) {
    return <p className="mt-6 text-slate-600">Loading dashboard...</p>;
  }
  if (error) {
    return <p className="mt-6 text-red-600">{error}</p>;
  }
  if (!data) {
    return <p className="mt-6 text-slate-600">No dashboard data found.</p>;
  }

  return (
    <div className="mt-8 grid gap-8">
      <section className="grid gap-4 sm:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Contacts</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">{data.summary.totalContacts}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Orders</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">{data.summary.totalOrders}</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Revenue</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">${data.summary.totalRevenue.toFixed(2)}</p>
        </article>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-xl font-bold text-slate-900">Recent Orders</h2>
        {!data.orders.length ? (
          <p className="mt-3 text-slate-600">No orders yet.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2">Customer</th>
                  <th className="py-2">Phone</th>
                  <th className="py-2">Payment</th>
                  <th className="py-2">Total</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.orders.map((order) => (
                  <tr key={order._id} className="border-b border-slate-100">
                    <td className="py-2">{order.customerName}</td>
                    <td className="py-2">{order.phone}</td>
                    <td className="py-2">{order.paymentMethod}</td>
                    <td className="py-2">${order.total.toFixed(2)}</td>
                    <td className="py-2 capitalize">{order.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-xl font-bold text-slate-900">Recent Contact Messages</h2>
        {!data.contacts.length ? (
          <p className="mt-3 text-slate-600">No contact messages yet.</p>
        ) : (
          <div className="mt-4 grid gap-3">
            {data.contacts.map((contact) => (
              <article key={contact._id} className="rounded-lg border border-slate-200 p-4">
                <p className="font-semibold text-slate-900">
                  {contact.name} ({contact.email})
                </p>
                <p className="mt-1 text-sm font-medium text-slate-700">{contact.subject}</p>
                <p className="mt-1 text-sm text-slate-600">{contact.message}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
