import LeadItem from "./LeadItem";
import { leads } from "../mock-data/leadsData";

export default function NewLeads() {
    return (
        <div className="bg-white border rounded-xl p-6 flex-1">

            <div className="flex justify-between mb-5">
                <h2 className="font-semibold text-gray-800 text-lg">
                    New Leads
                </h2>

                <button className="text-blue-600 text-sm">
                    View All Leads
                </button>
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-6">
                {leads.map((lead) => (
                    <LeadItem key={lead.id} lead={lead} />
                ))}
            </div>

        </div>
    );
}