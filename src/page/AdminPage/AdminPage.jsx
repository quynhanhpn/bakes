import React from "react";
import { Outlet } from "react-router-dom";

import { AdminHeader } from "../../components/Admin/AdminHeader";
import { AdminSidebar } from "../../components/Admin/AdminSidebar";

export function AdminPage() {
  return (
    <div className="min-h-screen flex bg-[#f8f6f3]">
      <AdminSidebar />

      <div className="flex-1 min-w-0">
        <AdminHeader />

        <main className="p-6 md:p-9">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
