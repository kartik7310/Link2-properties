import Image from "next/image";

export default function LeadItem({ lead }: any) {
    return (
        <div className="flex items-center justify-between py-2 hover:bg-gray-50 rounded-lg px-2 transition">

            <div className="flex items-center gap-3">

                {/* Avatar */}
                <Image
                    src={lead.avatar}
                    width={40}
                    height={40}
                    alt={lead.name}
                    className="rounded-full object-cover"
                />

                {/* Lead Info */}
                <div className="flex flex-col">
                    <p className="text-sm font-semibold text-gray-800">
                        {lead.name}
                    </p>

                    <p className="text-xs text-gray-500">
                        {lead.phone}
                    </p>
                </div>

            </div>

        </div>
    );
}