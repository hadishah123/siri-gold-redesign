import Header from "@/components/layout/Header";
import BottomNavigation from "@/components/layout/BottomNavigation";

export default function NotificationsPage() {
  return (
    <main className="min-h-screen bg-[#F7F5F2] pb-24">
      <Header />

      <div className="mx-auto max-w-7xl px-4 py-6">
        <h1 className="mb-6 text-3xl font-bold">
          Notifications
        </h1>

        <section className="rounded-3xl bg-white p-6 shadow-md">
          <p className="text-gray-600">
            No Notifications available at the moment.
          </p>
        </section>
      </div>

      <BottomNavigation />
    </main>
  );
}