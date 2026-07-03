"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export const Navbar = () => {
  const { data: session } = useSession();

  return (
    <nav className="navbar">
      <Link href="/" className="nav-brand">
        SecureApp
      </Link>
      <div className="nav-links">
        {session ? (
          <>
            {session.user?.role === "ADMIN" && (
              <Link href="/admin" className="nav-link">
                Admin Panel
              </Link>
            )}
            <Link href="/dashboard" className="nav-link">
              Dashboard
            </Link>
            <span className="nav-link" style={{ cursor: "default", color: "var(--text-primary)" }}>
              {session.user?.name || session.user?.email}
            </span>
            <button onClick={() => signOut()} className="btn btn-primary" style={{ padding: "0.5rem 1rem" }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="nav-link">
              Login
            </Link>
            <Link href="/register" className="btn btn-primary" style={{ padding: "0.5rem 1rem", textDecoration: "none" }}>
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};
