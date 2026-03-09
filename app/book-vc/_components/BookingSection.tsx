"use client"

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

        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-6 mt-6">

            {/* LEFT BOOKING AREA */}
            <div className="col-span-3 bg-[#f5f7fa] border rounded-lg">

                <div className="grid grid-cols-3 divide-x">

                    {/* STEP 1 DATE */}
                    <div className="p-6">

                        <div className="flex items-center gap-2 mb-4 font-semibold text-gray-700">
                            <span className="w-6 h-6 flex items-center justify-center bg-blue-500 text-white rounded-full text-sm">
                                1
                            </span>
                            Step 1: Select Date
                        </div>

                        <div className="flex justify-between items-center text-sm text-gray-600 mb-3">
                            <span>May 2024</span>
                        </div>

                        <div className="grid grid-cols-7 text-xs text-gray-400 mb-2">
                            <span>Mon</span>
                            <span>Tue</span>
                            <span>Wed</span>
                            <span>Thu</span>
                            <span>Fri</span>
                            <span>Sat</span>
                            <span>Sun</span>
                        </div>

                        <div className="grid grid-cols-7 gap-2">

                            {dates.map((date: number) => (

                                <button
                                    key={date}
                                    onClick={() => setSelectedDate(date)}
                                    className={`h-8 text-sm rounded
                  ${selectedDate === date
                                            ? "bg-yellow-400 text-white"
                                            : "bg-white border text-gray-600"
                                        }`}
                                >
                                    {date}
                                </button>

                            ))}

                        </div>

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

                        <div className="grid grid-cols-3 gap-3">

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



            {/* RIGHT SUMMARY CARD */}
            <div className="bg-white border rounded-lg shadow-md p-5 h-fit">

                <h3 className="font-semibold text-gray-700 mb-4">
                    Appointment Summary
                </h3>

                <div className="mb-4">

                    <p className="font-semibold text-gray-800">
                        Skyline Heights
                    </p>

                    <p className="text-xs text-gray-500">
                        MIHAN, Nagpur
                    </p>

                </div>


                <div className="space-y-3 text-sm">

                    <div>
                        <p className="text-gray-400">Date</p>
                        <p>{selectedDate ? `Tue, May ${selectedDate}, 2024` : "-"}</p>
                    </div>

                    <div>
                        <p className="text-gray-400">Time</p>
                        <p>{selectedTime || "-"}</p>
                    </div>

                    <div>
                        <p className="text-gray-400">Name</p>
                        <p>{name || "-"}</p>
                    </div>

                    <div>
                        <p className="text-gray-400">Phone</p>
                        <p>{phone || "-"}</p>
                    </div>

                </div>


                <button className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded shadow">
                    Book Video Call
                </button>

            </div>

        </div>

    )
}