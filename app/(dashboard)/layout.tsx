// Dashboard layout (sidebar, nav)
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <aside>Sidebar</aside>
      <nav>Navigation</nav>
      <main>{children}</main>
    </div>
  );
}
