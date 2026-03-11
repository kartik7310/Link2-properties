import Link from "next/link"
import { Store, LayoutDashboard, PlusCircle, List, Settings, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function SellerDashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Dashboard Sidebar Placeholder */}
      <div className="flex h-screen overflow-hidden">
        <aside className="w-64 border-r border-border bg-card hidden md:flex flex-col">
          <div className="p-6 border-b border-border">
            <div className="flex items-center gap-2">
              <Store className="text-primary" size={24} />
              <span className="font-bold text-xl uppercase tracking-tighter">Seller HUB</span>
            </div>
          </div>
          <nav className="flex-1 p-4 space-y-2">
            <Link href="#" className="flex items-center gap-3 p-3 rounded-lg bg-primary text-primary-foreground font-medium">
              <LayoutDashboard size={20} />
              Dashboard
            </Link>
            <Link href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
              <PlusCircle size={20} />
              Add Property
            </Link>
            <Link href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
              <List size={20} />
              My Listings
            </Link>
            <Link href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
              <Settings size={20} />
              Settings
            </Link>
          </nav>
          <div className="p-4 border-t border-border">
            <Link href="/login" className="flex items-center gap-3 p-3 rounded-lg hover:bg-destructive/10 transition-colors text-destructive">
              <LogOut size={20} />
              Logout
            </Link>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-5xl mx-auto space-y-8 animate-slideUp">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6">
              <div>
                <h1 className="text-3xl font-bold">Seller Dashboard</h1>
                <p className="text-muted-foreground text-lg">Welcome back! Here&apos;s an overview of your property listings.</p>
              </div>
              <Button className="flex items-center gap-2">
                <PlusCircle size={18} />
                List New Property
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: "Active Listings", value: "12", color: "bg-blue-500/10 text-blue-600" },
                { label: "Total Views", value: "2.4k", color: "bg-green-500/10 text-green-600" },
                { label: "New Leads", value: "48", color: "bg-orange-500/10 text-orange-600" },
              ].map((stat, i) => (
                <div key={i} className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-4xl font-bold mt-2">{stat.value}</p>
                  <div className={cn("mt-4 text-xs font-semibold px-2 py-1 rounded-full inline-block", stat.color)}>
                    +12% from last month
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
              <div className="p-6 border-b border-border bg-muted/30">
                <h2 className="font-bold text-xl">Recent Activity</h2>
              </div>
              <div className="p-12 text-center space-y-4">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto text-muted-foreground">
                  <List size={32} />
                </div>
                <p className="text-muted-foreground">No recent inquiries to show.</p>
                <Button variant="outline">View All Listings</Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
