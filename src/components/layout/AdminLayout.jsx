import { Outlet, Link } from "react-router-dom";

function AdminLayout() {
  return (
    <div className="admin-layout">
      <header>
        <h1>EduLearn - Administration</h1>

        <nav>
          <Link to="/admin/courses">
            Catalogue des cours
          </Link>

          <Link to="/admin/dashboard">
            Dashboard
          </Link>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;