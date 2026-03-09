// "use client"

// import { useState } from "react"
// import { properties } from "../mock-data/mockComparePropertiesData"
// import CompareCard from "./_components/CompareCard"

// export default function ComparePage() {

//     const [selected, setSelected] = useState(properties)

//     function removeProperty(id: number) {
//         setSelected((prev: any) => prev.filter(prev.id !== id))
//     }

//     return (

//         <div className="max-w-7xl mx-auto py-12 px-4">

//             {/* Header */}
//             <div className="mb-8">

//                 <h1 className="text-2xl font-semibold">
//                     Compare Projects
//                 </h1>

//                 <p className="text-gray-500 text-sm">
//                     Compare multiple projects side-by-side for price, area, amenities, and connectivity details.
//                 </p>

//             </div>


//             {/* Compare Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

//                 {selected.map(property => (

//                     <CompareCard
//                         key={property.id}
//                         property={property}
//                         remove={removeProperty}
//                     />

//                 ))}


//                 {/* Add Project */}
//                 {selected.length < 4 && (

//                     <div className="border rounded-lg flex items-center justify-center text-gray-500 min-h-[350px]">

//                         <button className="text-blue-600">
//                             + Add More Projects
//                         </button>

//                     </div>

//                 )}

//             </div>


//             {/* Bottom Add */}
//             <div className="flex justify-center mt-8">

//                 <button className="text-blue-600">
//                     + Add More Projects
//                 </button>

//             </div>

//         </div>
//     )
// }
import CompareGrid from "./_components/CompareGrid"
import { projects } from "../mock-data/mockComparePropertiesData"

export default function ComparePage() {

    const data = projects

    return (

        <div className="max-w-7xl mx-auto py-10 px-4">

            <div className="mb-6 ml-8">

                <h1 className="text-2xl font-bold text-blue-900">
                    Compare Projects
                </h1>

                <p className="text-gray-500 text-sm mt-2">
                    Compare multiple projects side-by-side for price, area, amenities and connectivity details.
                </p>

            </div>

            <CompareGrid data={data} />

            <div className="flex justify-center mt-6">

                <button className="text-blue-600">
                    + Add More Projects
                </button>

            </div>

        </div>

    )
}