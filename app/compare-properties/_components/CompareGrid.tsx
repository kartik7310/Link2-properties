"use client"

import { useState } from "react"

import CompareCard from "./CompareCard"

export default function CompareGrid({ data }: any) {

    const [selected, setSelected] = useState<any[]>(data?.slice(0, 3))

    function removeProject(id: string) {
        setSelected(prev => prev.filter(p => p.id !== id))
    }

    function addProject() {

        const remaining = data.find(
            (p: any) => !selected.find(s => s.id === p.id)
        )

        if (remaining && selected.length < 4) {
            setSelected([...selected, remaining])
        }

    }

    return (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 ml-6 ">

            {selected.map(project => (

                <CompareCard
                    key={project.id}
                    project={project}
                    remove={removeProject}
                />

            ))}


            {selected.length < 4 && (

                <div className="border rounded-lg flex items-center justify-center min-h-[320px]">

                    <button
                        onClick={addProject}
                        className="text-blue-600"
                    >
                        + Add More Projects
                    </button>

                </div>

            )}

        </div>
    )
}