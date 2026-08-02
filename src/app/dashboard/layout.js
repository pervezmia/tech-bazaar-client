import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import DashboardSideBar from "@/components/dashboard/DashboardSideBar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r bg-white">
        <div className="h-16 flex items-center justify-center border-b font-bold text-xl">
          Logo
        </div>

        {/* nav links */}
        <DashboardSideBar></DashboardSideBar>
      </aside>


      {/* Right Side */}
      <div className="flex flex-1 flex-col">

        {/* Navbar */}
        <DashboardNavbar></DashboardNavbar>


        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>

      </div>
    </div>
  );
}