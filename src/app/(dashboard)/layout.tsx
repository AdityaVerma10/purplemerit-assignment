import { CallNotifications } from "@/components/dashboard/CallNotifications";
import { NavigationGuardProvider } from "@/components/dashboard/NavigationGuard";
import { Sidebar } from "@/components/dashboard/Sidebar";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <NavigationGuardProvider>
      <Sidebar />
      {/* Figma: the main column starts at x=260 with 40px padding → content at x=300 */}
      <div className="min-h-dvh lg:pl-[260px]">{children}</div>
      <CallNotifications />
    </NavigationGuardProvider>
  );
}
