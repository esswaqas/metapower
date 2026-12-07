import AdminSidebar from "../Components/AdminSidebar";
import "bootstrap-icons/font/bootstrap-icons.css";
export const metadata = { title: "Admin panel | Meta Power" };

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="d-flex bg-light">
      <AdminSidebar />
      <main className="flex-grow-1 p-4" style={{ minWidth: 0 }}>
        {children}
      </main>
    </div>
  );
}