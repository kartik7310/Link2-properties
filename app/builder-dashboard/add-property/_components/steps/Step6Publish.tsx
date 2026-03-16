import { Check, Eye, Mail, LayoutGrid, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Step6Publish() {
   return (
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-12 shadow-sm flex flex-col items-center text-center">

         {/* Confetti */}
         <div className="absolute inset-0 pointer-events-none">
            {[...Array(25)].map((_, i) => (
               <span
                  key={i}
                  className="absolute h-2 w-2 rounded-sm opacity-60"
                  style={{
                     top: `${Math.random() * 100}%`,
                     left: `${Math.random() * 100}%`,
                     background:
                        ["#2563eb", "#10b981", "#f59e0b", "#06b6d4"][
                        Math.floor(Math.random() * 4)
                        ],
                     transform: `rotate(${Math.random() * 360}deg)`
                  }}
               />
            ))}
         </div>

         {/* Success Icon */}
         <div className="mb-6 relative">
            <div className="h-20 w-20 rounded-full bg-green-500 flex items-center justify-center shadow-lg">
               <Check className="h-12 w-12 text-white stroke-[3]" />
            </div>
         </div>

         {/* Heading */}
         <h1 className="text-2xl font-bold text-slate-800 mb-2">
            Property Successfully Published!
         </h1>

         <p className="text-slate-500 mb-10">
            Your new property listing has been successfully published and is now live.
         </p>

         {/* Actions */}
         <div className="w-full max-w-xl space-y-3 mb-10">

            {/* View Property */}
            <div className="flex items-center justify-between px-5 py-4 border rounded-xl bg-white hover:border-blue-200 hover:shadow-sm transition">

               <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center">
                     <Eye className="h-5 w-5 text-blue-600" />
                  </div>

                  <span className="font-semibold text-slate-700">
                     View Property
                  </span>
               </div>

               <Button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold h-9 px-4">
                  View Property
               </Button>

            </div>


            {/* Share Property */}
            <div className="flex items-center justify-between px-5 py-4 border rounded-xl bg-white hover:border-blue-200 hover:shadow-sm transition">

               <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center">
                     <Mail className="h-5 w-5 text-blue-600" />
                  </div>

                  <span className="font-semibold text-slate-700">
                     Share Property
                  </span>
               </div>

               <Button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold h-9 px-4 flex gap-1">
                  Share <ArrowRight className="h-3 w-3" />
               </Button>

            </div>


            {/* View All Projects */}
            <div className="flex items-center justify-between px-5 py-4 border rounded-xl bg-white hover:border-blue-200 hover:shadow-sm transition">

               <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center">
                     <LayoutGrid className="h-5 w-5 text-blue-600" />
                  </div>

                  <span className="font-semibold text-slate-700">
                     View All Projects
                  </span>
               </div>

               <Button
                  variant="outline"
                  className="text-xs font-semibold h-9 px-4 border-slate-200"
               >
                  Go to Projects
               </Button>

            </div>

         </div>

         {/* Dashboard Button */}
         <Button className="bg-blue-600 hover:bg-blue-700 text-white px-10 h-11 rounded-xl font-semibold shadow-md">
            Back to Dashboard
         </Button>

      </div>
   );
}