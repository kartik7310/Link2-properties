// "use client"

// import { Button } from "@/components/ui/button"

// export default function CompareCard({ property, remove }: any) {

//     return (
//         <div className="bg-white border rounded-lg shadow-sm">

//             {/* Header */}
//             <div className="p-4 border-b flex items-center justify-between">

//                 <div className="flex items-center gap-2">
//                     <input type="checkbox" checked readOnly />
//                     <h3 className="font-medium text-sm">
//                         {property.name}
//                     </h3>
//                 </div>

//                 <button
//                     onClick={() => remove(property.id)}
//                     className="text-gray-400 text-sm"
//                 >
//                     ✕
//                 </button>

//             </div>


//             {/* Image */}
//             <div className="p-4">
//                 <img
//                     src={property.image}
//                     className="w-full h-[150px] object-cover rounded"
//                 />
//             </div>


//             {/* Details */}
//             <div className="px-4 pb-4 space-y-3">

//                 <div className="text-sm text-gray-600">
//                     {property.location}
//                 </div>

//                 <div className="text-xs text-green-600 border rounded px-2 py-1 inline-block">
//                     RERA Approved
//                 </div>

//                 <div className="text-sm text-gray-500">
//                     {property.launch}
//                 </div>

//                 <div className="text-lg font-semibold">
//                     {property.price}
//                 </div>

//                 <div className="text-sm text-gray-500">
//                     {property.bhk}
//                 </div>

//                 <div className="text-sm text-gray-500">
//                     {property.connectivity}
//                 </div>

//                 <div className="text-sm text-gray-500">
//                     {property.nearby}
//                 </div>

//                 <Button className="w-full bg-red-600 hover:bg-red-700">
//                     Book VC Call
//                 </Button>

//             </div>

//         </div>
//     )
// }


"use client"

import { Button } from "@/components/ui/button"
import {
    MapPin,
    Calendar,
    Home,
    IndianRupee,
    Train,
    School,
    CheckCircle
} from "lucide-react"

export default function CompareCard({ project, remove }: any) {

    return (

        <div className="bg-white border rounded-lg shadow-sm overflow-hidden">

            {/* Header */}
            <div className="flex items-center justify-between px-3 py-2 border-b bg-gray-50">

                <div className="flex items-center gap-2">

                    <input
                        type="checkbox"
                        checked
                        readOnly
                        className="accent-blue-600"
                    />

                    <span className="text-sm font-semibold text-gray-700">
                        {project.name}
                    </span>

                </div>

                <button
                    onClick={() => remove(project.id)}
                    className="text-gray-400 text-sm"
                >
                    ✕
                </button>

            </div>


            {/* Image */}
            <div className="p-3">

                <img
                    src={project.image}
                    className="w-full h-[140px] rounded-md object-cover"
                />

            </div>


            {/* Location */}
            <div className="flex items-center gap-2 px-4 text-sm text-gray-600">

                <MapPin size={16} className="text-green-600" />

                {project.location}

            </div>


            {/* RERA */}
            {project.rera && (

                <div className="px-4 m-2">

                    <span className="text-xs border border-green-200 text-green-700  bg-green-50 px-2 py-1 rounded">
                        RERA Approved
                    </span>

                </div>

            )}


            {/* Launch */}
            <div className="flex items-center gap-2 px-4 py-3 border-t text-sm text-gray-600">

                <Calendar size={16} />

                {project.launch}

            </div>


            {/* Price */}
            <div className="flex items-center gap-2 px-4 py-3 border-t text-lg font-semibold">

                <IndianRupee size={18} />

                {project.price}

            </div>


            {/* BHK */}
            <div className="flex items-center gap-2 px-4 py-2 border-t text-sm text-gray-600">

                <Home size={16} />

                {project.bhk}

            </div>


            {/* Price Row */}
            <div className="px-4 py-3 border-t">

                <div className="text-sm text-gray-500 mb-2">
                    Price
                    <span className="ml-2 text-xs text-gray-400">
                        ₹160 Lakhs Onwards
                    </span>
                </div>

                {/* Amenities Icons */}
                <div className="flex gap-2">

                    <div className="border rounded p-2 text-gray-500 text-xs">🏢</div>
                    <div className="border rounded p-2 text-gray-500 text-xs">🏊</div>
                    <div className="border rounded p-2 text-gray-500 text-xs">🏋</div>
                    <div className="border rounded p-2 text-gray-500 text-xs">🌳</div>
                    <div className="border rounded p-2 text-gray-500 text-xs">🛝</div>

                </div>

            </div>


            {/* Connectivity */}
            <div className="px-4 py-3 border-t space-y-2 text-sm text-gray-600">

                <div className="flex items-center gap-2">
                    <Train size={16} className="text-blue-600" />
                    Metro Connectivity : {project.connectivity}
                </div>

                <div className="flex items-center gap-2">
                    <School size={16} className="text-blue-600" />
                    Nearby Schools : {project.nearby}
                </div>

            </div>


            {/* Button */}
            <div className="p-4">

                <Button className="w-full bg-red-600 hover:bg-red-700 py-5">
                    Book VC Call
                </Button>

            </div>

        </div>
    )
}