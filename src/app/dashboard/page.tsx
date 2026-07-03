import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div>
      <h1 style={{ marginTop: "2rem" }}>Dashboard</h1>
      <p>Welcome back, {session.user?.name || session.user?.email}!</p>
      
      <div className="grid">
        <div className="card">
          <h3>Your Profile</h3>
          <div style={{ marginTop: "1rem" }}>
            <p><strong>Name:</strong> {session.user?.name || "Not provided"}</p>
            <p><strong>Email:</strong> {session.user?.email}</p>
            <p><strong>Role:</strong> <span className={`badge ${session.user?.role?.toLowerCase()}`}>{session.user?.role}</span></p>
          </div>
        </div>
        
        <div className="card">
          <h3>Recent Activity</h3>
          <p style={{ marginTop: "1rem" }}>No recent activity to show.</p>
        </div>
      </div>
    </div>
  );
}
