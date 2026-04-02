import { PlusCircle, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function SellerDashboard() {
  return (
    <div className="space-y-8 animate-slideUp">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Seller Dashboard</h1>
          <p className="text-gray-500 text-lg mt-1">Welcome back! Here's an overview of your property listings.</p>
        </div>
        <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-100 rounded-xl px-6 h-12">
          <PlusCircle size={18} />
          List New Property
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Active Listings", value: "12", color: "bg-blue-50 text-blue-600 border-blue-100" },
          { label: "Total Views", value: "2.4k", color: "bg-green-50 text-green-600 border-green-100" },
          { label: "New Leads", value: "48", color: "bg-orange-50 text-orange-600 border-orange-100" },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">{stat.label}</p>
            <p className="text-5xl font-bold mt-3 text-gray-900">{stat.value}</p>
            <div className={cn("mt-6 text-xs font-bold px-3 py-1.5 rounded-full inline-block border", stat.color)}>
              +12% from last month
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm">
        <div className="p-8 border-b border-gray-50 bg-gray-50/50">
          <h2 className="font-bold text-xl text-gray-900 leading-none">Recent Activity</h2>
        </div>
        <div className="p-16 text-center space-y-6">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-400">
            <List size={36} />
          </div>
          <div className="max-w-xs mx-auto">
            <p className="text-gray-900 font-semibold">No recent inquiries</p>
            <p className="text-gray-500 text-sm mt-2">When you get new leads or inquiries, they will appear here.</p>
          </div>
          <Button variant="outline" className="rounded-xl px-8 border-gray-200 hover:bg-gray-50">
            View All Listings
          </Button>
        </div>
      </div>
    </div>
  )
}

