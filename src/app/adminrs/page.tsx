import AdminWindow from "@/components/admin/AdminWindow";

export const metadata = {
  title: "Admin Console — Raghav Sharma",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <main className="admin-page"><AdminWindow /></main>;
}
