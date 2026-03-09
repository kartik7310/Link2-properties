"use client"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"

export default function BookingWidget(props: any) {

    const {
        dates,
        times,
        selectedDate,
        setSelectedDate,
        selectedTime,
        setSelectedTime,
        name,
        setName,
        phone,
        setPhone,
        userType,
        setUserType
    } = props

    return (

        <div className="bg-gray-100 py-10">

            <div className="bg-gray-50 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6 mt-6 px-4">

                {/* LEFT BOOKING AREA */}
                <div className="lg:col-span-3 bg-[#f5f7fa] border rounded-lg">

                    <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x">

                        {/* STEP 1 DATE */}
                        <div className="p-6 w-full">

                            <div className="flex items-center gap-2 mb-4 font-semibold text-gray-700">
                                <span className="w-6 h-6 flex items-center justify-center bg-blue-500 text-white rounded-full text-sm">
                                    1
                                </span>
                                Step 1: Select Date
                            </div>

                            <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={setSelectedDate}
                                className="rounded-lg border w-full bg-white"
                            />

                        </div>


                        {/* STEP 2 TIME */}
                        <div className="p-6">

                            <div className="flex items-center gap-2 mb-4 font-semibold text-gray-700">
                                <span className="w-6 h-6 flex items-center justify-center bg-blue-500 text-white rounded-full text-sm">
                                    2
                                </span>
                                Step 2: Select Time
                            </div>

                            <input
                                placeholder="Full Name"
                                className="w-full border rounded px-3 py-2 mb-4 text-sm"
                            />

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">

                                {times.map((time: string) => (

                                    <button
                                        key={time}
                                        onClick={() => setSelectedTime(time)}
                                        className={`py-2 text-sm rounded border
                                        ${selectedTime === time
                                                ? "bg-blue-500 text-white"
                                                : "bg-white text-gray-600"
                                            }`}
                                    >
                                        {time}
                                    </button>

                                ))}

                            </div>

                            <p className="text-xs text-gray-500 mt-4 text-center">
                                More
                            </p>

                        </div>


                        {/* STEP 3 FORM */}
                        <div className="p-6">

                            <div className="flex items-center gap-2 mb-4 font-semibold text-gray-700">
                                <span className="w-6 h-6 flex items-center justify-center bg-blue-500 text-white rounded-full text-sm">
                                    3
                                </span>
                                Enter Details
                            </div>

                            <input
                                placeholder="Full Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full border rounded px-3 py-2 mb-3 text-sm"
                            />

                            <input
                                placeholder="Mobile Number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full border rounded px-3 py-2 mb-4 text-sm"
                            />

                            <p className="text-sm text-gray-600 mb-2">Who Are You?</p>

                            <div className="flex gap-3">

                                <button
                                    onClick={() => setUserType("Buyer")}
                                    className={`px-4 py-2 rounded text-sm
                                    ${userType === "Buyer"
                                            ? "bg-blue-500 text-white"
                                            : "border bg-white"
                                        }`}
                                >
                                    Buyer
                                </button>

                                <button
                                    onClick={() => setUserType("NRI")}
                                    className={`px-4 py-2 rounded text-sm
                                    ${userType === "NRI"
                                            ? "bg-blue-500 text-white"
                                            : "border bg-white"
                                        }`}
                                >
                                    NRI
                                </button>

                            </div>

                        </div>

                    </div>

                </div>



                {/* SUMMARY CARD */}
                <div className="bg-white rounded-md shadow-xl lg:-mt-16 lg:-ml-6 w-full lg:w-[300px] h-fit overflow-hidden">

                    {/* Header */}
                    <div className="bg-yellow-50 px-6 py-5 border-b">
                        <h3 className="font-semibold text-gray-700">
                            Appointment Summary
                        </h3>
                    </div>

                    <div className="p-4">

                        {/* Property */}
                        <div className="flex gap-3 items-center mb-6">

                            <img
                                src="/images/building.png"
                                className="w-12 h-12 rounded object-cover"
                            />

                            <div>
                                <p className="font-semibold text-gray-800">
                                    Skyline Heights
                                </p>

                                <p className="text-xs text-gray-500">
                                    MIHAN, Nagpur
                                </p>
                            </div>

                        </div>

                        <div className="border-t border-gray-200 my-3"></div>


                        {/* Date */}
                        <div className="flex items-center gap-2 text-sm mb-3">
                            <span className="text-gray-400">📅</span>

                            <p>
                                {selectedDate
                                    ? new Date(selectedDate).toLocaleDateString("en-US", {
                                        weekday: "short",
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric",
                                    })
                                    : "-"}
                            </p>

                        </div>


                        {/* Time */}
                        <div className="flex items-center gap-2 text-sm mb-4">
                            <span className="text-gray-400">🕒</span>
                            <p>{selectedTime || "Select Time"}</p>
                        </div>


                        <div className="border-t border-gray-200 my-3"></div>


                        {/* Agent */}
                        <div className="flex items-center gap-3 mb-5">

                            <img
                                src="/images/agent.jpg"
                                className="w-10 h-10 rounded-full object-cover"
                            />

                            <div>
                                <p className="text-sm font-semibold">
                                    Mr. Rajesh Sharma
                                </p>

                                <p className="text-xs text-gray-500">
                                    Confirmed Rep
                                </p>
                            </div>

                        </div>


                        <Button className="w-full bg-red-700 hover:bg-red-900 text-white py-5 px-5">
                            Book Video Call
                        </Button>

                    </div>

                </div>

            </div>


            {/* Bottom Button */}
            <div className="max-w-7xl mx-auto flex justify-center mt-8 pb-10 px-4">

                <Button
                    variant="default"
                    className="bg-red-700 hover:bg-red-900 text-white py-6 px-10 shadow-lg"
                >
                    Book Video Call
                </Button>

            </div>

        </div>

    )
}


