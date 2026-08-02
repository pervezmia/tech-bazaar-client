"use client";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";

const DashboardSideBar = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const role = user?.role || "buyer";
  console.log(role);
  // Role-based menu configuration
  const roleMenus = {
    buyer: [
      { name: "Overview", href: "/dashboard/buyer", icon: "📊" },
      { name: "My Profile", href: "/dashboard/buyer/profile", icon: "👤" },
      { name: "My Orders", href: "/dashboard/buyer/orders", icon: "📦" },
      { name: "Wishlist", href: "/dashboard/buyer/wishlist", icon: "❤️" },
      { name: "Cart", href: "/dashboard/buyer/cart", icon: "🛒" },
      { name: "Support", href: "/dashboard/buyer/support", icon: "💬" },
    ],

    seller: [
      { name: "Overview", href: "/dashboard/seller", icon: "📊" },
      { name: "My Products", href: "/dashboard/seller/products", icon: "🛍️" },
      { name: "Add Product", href: "/dashboard/seller/products/add", icon: "➕" },
      { name: "Orders", href: "/dashboard/seller/orders", icon: "📦" },
      { name: "Reviews", href: "/dashboard/seller/reviews", icon: "⭐" },
      { name: "Analytics", href: "/dashboard/seller/analytics", icon: "📈" },
      { name: "Payouts", href: "/dashboard/seller/payouts", icon: "💰" },
      { name: "Settings", href: "/dashboard/seller/settings", icon: "⚙️" },
    ],

    admin: [
      { name: "Overview", href: "/dashboard/admin", icon: "📊" },
      { name: "Users", href: "/dashboard/admin/users", icon: "👥" },
      { name: "Sellers", href: "/dashboard/admin/sellers", icon: "🏪" },
      { name: "Products", href: "/dashboard/admin/products", icon: "🛍️" },
      { name: "Orders", href: "/dashboard/admin/orders", icon: "📦" },
      { name: "Payments", href: "/dashboard/admin/payments", icon: "💳" },
      { name: "Reports", href: "/dashboard/admin/reports", icon: "📋" },
      { name: "Analytics", href: "/dashboard/admin/analytics", icon: "📈" },
      { name: "Settings", href: "/dashboard/admin/settings", icon: "⚙️" },
    ],
  };
  const menu = roleMenus[role]
  return (
    <div>
      <nav className="flex-1 p-4 space-y-2">
        {
            menu.map((item,index) => (
                <Link key={index} href={item.href} className="block px-4 hover:bg-gray-100">
                    {item.name}
                </Link>
            ))
        }
      </nav>
    </div>
  );
};

export default DashboardSideBar;
