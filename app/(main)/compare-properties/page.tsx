
import CompareGrid from "./_components/CompareGrid"
import { projects } from "../../mock-data/mockComparePropertiesData"
import { AddCompareProjectModal } from "./_components/AddCompareProjectModal"
import { Button } from "@/components/ui/button"

export default function ComparePage() {

    const data = projects

    return (

        <div className="max-w-7xl mx-auto py-10 px-4 mt-16">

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

                <AddCompareProjectModal>
                    <Button variant="link" className="text-blue-600 cursor-pointer">
                        + Add More Projects
                    </Button>
                </AddCompareProjectModal>

            </div>

        </div>

    )
}