import MeetingItem from "./MeetingItem";
import { meetings } from "../mock-data/meetingData";

export default function UpcomingMeetings() {
    return (
        <div className="bg-white border rounded-xl p-6 w-[360px]">

            <div className="flex justify-between mb-4">
                <div>
                    <h2 className="font-semibold text-lg text-gray-800">
                        Upcoming Meetings
                    </h2>

                    <p className="text-xs text-gray-500">
                        Today
                    </p>
                </div>

                <button className="text-blue-600 text-sm">
                    View Calendar
                </button>
            </div>

            <div className="space-y-1">
                {meetings.map((meeting) => (
                    <MeetingItem key={meeting.id} meeting={meeting} />
                ))}
            </div>

        </div>
    );
}