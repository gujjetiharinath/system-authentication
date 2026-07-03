import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function AdminPanel() {
  const session = await getServerSession(authOptions);

  if (!session || session.user?.role !== "ADMIN") {
    redirect("/dashboard");
  }

  // Fetch some dummy stats or real data for the admin
  const totalUsers = await prisma.user.count();

  return (
    <div>
      <h1 style={{ marginTop: "2rem" }}>Admin Panel</h1>
      <p>Welcome, Administrator {session.user?.name}. You have access to restricted data.</p>
      
      <div className="grid">
        <div className="card" style={{ borderLeft: "4px solid #a78bfa" }}>
          <h3>System Overview</h3>
          <div style={{ marginTop: "1rem" }}>
            <p style={{ fontSize: "2rem", fontWeight: "bold", color: "var(--text-primary)" }}>
              {totalUsers}
            </p>
            <p>Total Registered Users</p>
          </div>
        </div>
        
        <div className="card" style={{ borderLeft: "4px solid #a78bfa" }}>
          <h3>Security Logs</h3>
          <p style={{ marginTop: "1rem" }}>All systems operational.</p>
        </div>
      </div>
    </div>
  );
}
