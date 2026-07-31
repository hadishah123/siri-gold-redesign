import Header from "@/components/layout/Header";
import BottomNavigation from "@/components/layout/BottomNavigation";
import {
  User,
  Package,
  Heart,
  MapPin,
  CreditCard,
  Settings,
  LogOut,
} from "lucide-react";

const profileItems = [
  {
    title: "My Orders",
    icon: Package,
    description: "Track and manage your purchases",
  },
  {
    title: "Wishlist",
    icon: Heart,
    description: "Your saved jewellery items",
  },
  {
    title: "Addresses",
    icon: MapPin,
    description: "Manage delivery addresses",
  },
  {
    title: "Payments",
    icon: CreditCard,
    description: "Saved payment methods",
  },
  {
    title: "Settings",
    icon: Settings,
    description: "Account preferences",
  },
];

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-[#F7F5F2] pb-24">
      <Header />

      <div className="mx-auto max-w-3xl px-4 py-6">
        {/* Profile Card */}
        <section className="mb-6 rounded-3xl bg-white p-6 shadow-md">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#C9A227] text-white">
              <User size={36} />
            </div>

            <div>
              <h1 className="text-2xl font-bold">
                Welcome, Customer
              </h1>

              <p className="text-gray-500">
                customer@email.com
              </p>
            </div>
          </div>

          <button className="mt-5 w-full rounded-xl border border-[#C9A227] py-3 font-semibold text-[#C9A227]">
            Edit Profile
          </button>
        </section>

        {/* Menu */}
        <section className="space-y-4">
          {profileItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                className="flex w-full items-center gap-4 rounded-2xl bg-white p-4 text-left shadow-sm transition hover:shadow-md"
              >
                <div className="rounded-xl bg-[#F7F5F2] p-3 text-[#C9A227]">
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="font-semibold">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </section>

        {/* Logout */}
        <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-red-50 py-4 font-semibold text-red-500">
          <LogOut size={20} />
          Logout
        </button>
      </div>

      <BottomNavigation />
    </main>
  );
}