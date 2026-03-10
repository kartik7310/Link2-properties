"use client"
import HeroSection from '@/components/HeroSection'
import React, { useState } from 'react'
import BookingWidget from './_components/BookingSection';

const page = () => {

    const dates = [20, 21, 22, 23, 24, 25, 26];
    const times = ["10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM"];

    const [selectedDate, setSelectedDate] = useState<number | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [userType, setUserType] = useState("Buyer");

    return (
        <div className='bg-gray-50 mt-17'>
            <div className="bg-gray-50 pb-8">
                <HeroSection />
            </div>
            <div className='bg-gray-50'>
                {/* HEADER */}
                <div>
                    <div className='bg-gray-50 flex flex-col justify-center'>

                        <h1 className="text-3xl font-semibold text-blue-900 font-bold ml-16">
                            Book Live Video Call with Skyline Heights
                        </h1>

                        <p className="text-gray-500 text-sm mt-1 ml-16">
                            Schedule a direct video meeting with Skyline Heights representative.
                        </p>
                    </div>

                    <div className="max-w-7xl mx-auto px-6 mt-6">
                        <BookingWidget
                            dates={dates}
                            times={times}
                            selectedDate={selectedDate}
                            setSelectedDate={setSelectedDate}
                            selectedTime={selectedTime}
                            setSelectedTime={setSelectedTime}
                            name={name}
                            setName={setName}
                            phone={phone}
                            setPhone={setPhone}
                            userType={userType}
                            setUserType={setUserType}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default page