import Link from "next/link"
import { ShieldCheck, LayoutDashboard, Users, Building, BarChart3, Settings, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Admin Sidebar Placeholder */}
      <div className="flex h-screen overflow-hidden">
        <aside className="w-64 border-r border-border bg-card hidden md:flex flex-col">
          <div className="p-6 border-b border-border">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-primary" size={24} />
              <span className="font-bold text-xl uppercase tracking-tighter">Admin Panel</span>
            </div>
          </div>
          <nav className="flex-1 p-4 space-y-2">
            <Link href="#" className="flex items-center gap-3 p-3 rounded-lg bg-primary text-primary-foreground font-medium">
              <LayoutDashboard size={20} />
              Overview
            </Link>
            <Link href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
              <Users size={20} />
              User Management
            </Link>
            <Link href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
              <Building size={20} />
              Property Audit
            </Link>
            <Link href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
              <BarChart3 size={20} />
              Analytics
            </Link>
            <Link href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
              <Settings size={20} />
              System Settings
            </Link>
          </nav>
          <div className="p-4 border-t border-border">
            <Link href="/login" className="flex items-center gap-3 p-3 rounded-lg hover:bg-destructive/10 transition-colors text-destructive">
              <LogOut size={20} />
              Logout
            </Link>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto p-8 bg-muted/10">
          <div className="max-w-6xl mx-auto space-y-8 animate-slideUp">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Admin Overview</h1>
                <p className="text-muted-foreground text-lg">Manage users, audit properties and monitor system health.</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline">Export Reports</Button>
                <Button className="bg-primary text-primary-foreground">System Health: OK</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "Total Users", value: "1,248", change: "+14%", icon: <Users className="text-blue-500" /> },
                { label: "Pending Approvals", value: "26", change: "-5%", icon: <Building className="text-orange-500" /> },
                { label: "Total Revenue", value: "₹4.2M", change: "+22%", icon: <BarChart3 className="text-green-500" /> },
                { label: "Active Sessions", value: "142", change: "+8%", icon: <ShieldCheck className="text-purple-500" /> },
              ].map((stat, i) => (
                <div key={i} className="bg-card p-6 rounded-2xl border border-border shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-background rounded-lg border border-border">
                      {stat.icon}
                    </div>
                    <span className={cn(
                      "text-xs font-bold px-2 py-1 rounded-full",
                      stat.change.startsWith("+") ? "bg-green-500/10 text-green-600" : "bg-red-500/10 text-red-600"
                    )}>
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold mt-1 tracking-tight">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-card rounded-2xl border border-border shadow-md h-96 flex flex-col">
                <div className="p-6 border-b border-border flex items-center justify-between">
                  <h2 className="font-bold text-xl">User Growth</h2>
                  <select className="bg-background border border-border rounded-md text-sm p-1">
                    <option>Last 30 days</option>
                    <option>Last 6 months</option>
                  </select>
                </div>
                <div className="flex-1 flex items-center justify-center text-muted-foreground italic">
                  [Chart Visualization Placeholder]
                </div>
              </div>
              <div className="bg-card rounded-2xl border border-border shadow-md h-96 flex flex-col">
                <div className="p-6 border-b border-border">
                  <h2 className="font-bold text-xl">Recent Notifications</h2>
                </div>
                <div className="flex-1 p-6 space-y-4 overflow-y-auto">
                  {[1, 2, 3, 4].map((_, i) => (
                    <div key={i} className="flex gap-3 pb-4 border-b border-border last:border-0">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex-shrink-0 flex items-center justify-center text-primary text-xs font-bold">
                        US
                      </div>
                      <div>
                        <p className="text-sm font-medium">New seller registered</p>
                        <p className="text-xs text-muted-foreground">2 minutes ago</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
