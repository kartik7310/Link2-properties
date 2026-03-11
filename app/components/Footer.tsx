

"use client"
import { Home, Facebook, Instagram, X, Linkedin } from "lucide-react";

const Footer = () => {
    return (
        <footer className="w-full -mt-8">
            {/* Top Footer */}
            <div className="relative bg-[#F7F7FB]">
                <div className="absolute inset-0 bg-gradient-to-r from-white via-[#F7F7FB] to-white opacity-80" />

                <div className="relative mx-auto max-w-6xl px-5 py-12 md:py-16">

                    {/* Grid */}
                    <div className="grid grid-cols-2 gap-8 lg:grid-cols-5">

                        {/* Brand */}
                        <div className="col-span-2 lg:col-span-2">
                            <div className="flex items-center gap-2">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600">
                                    <Home className="h-5 w-5 text-white" />
                                </div>
                                <h2 className="text-2xl font-bold text-black">
                                    Realestics
                                </h2>
                            </div>

                            <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                                Over 1 million+ homes for sale available on the website,
                                we can match you with a house you will want to call home.
                            </p>

                            {/* Social */}
                            <div className="mt-4 flex items-center gap-4 text-gray-400">
                                <Facebook className="h-5 w-5 cursor-pointer hover:text-indigo-600 transition" />
                                <Instagram className="h-5 w-5 cursor-pointer hover:text-indigo-600 transition" />
                                <X className="h-5 w-5 cursor-pointer hover:text-indigo-600 transition" />
                                <Linkedin className="h-5 w-5 cursor-pointer hover:text-indigo-600 transition" />
                            </div>
                        </div>

                        {/* Column 1 - Sell & Buy a Home */}
                        <div className="col-span-1">
                            <h3 className="text-sm font-bold text-black uppercase">
                                Sell a Home
                            </h3>
                            <ul className="mt-3 space-y-2 text-sm text-gray-600">
                                <li className="hover:text-indigo-600 cursor-pointer">Request an offer</li>
                                <li className="hover:text-indigo-600 cursor-pointer">Pricing</li>
                                <li className="hover:text-indigo-600 cursor-pointer">Reviews</li>
                                <li className="hover:text-indigo-600 cursor-pointer">Stories</li>
                            </ul>

                            <h3 className="mt-6 text-sm font-bold text-black uppercase">
                                Buy a Home
                            </h3>
                            <ul className="mt-3 space-y-2 text-sm text-gray-600">
                                <li className="hover:text-indigo-600 cursor-pointer">Buy</li>
                                <li className="hover:text-indigo-600 cursor-pointer">Finance</li>
                            </ul>
                        </div>

                        {/* Column 2 - Buy Rent Sell & Terms */}
                        <div className="col-span-1">
                            <h3 className="text-sm font-bold text-black uppercase">
                                Buy, Rent and Sell
                            </h3>
                            <ul className="mt-3 space-y-2 text-sm text-gray-600">
                                <li className="hover:text-indigo-600 cursor-pointer">Buy and sell properties</li>
                                <li className="hover:text-indigo-600 cursor-pointer">Rent home</li>
                                <li className="hover:text-indigo-600 cursor-pointer">Builder trade-up</li>
                            </ul>

                            <h3 className="mt-6 text-sm font-bold text-black uppercase">
                                Terms & Privacy
                            </h3>
                            <ul className="mt-3 space-y-2 text-sm text-gray-600">
                                <li className="hover:text-indigo-600 cursor-pointer">Trust & Safety</li>
                                <li className="hover:text-indigo-600 cursor-pointer">Terms of Service</li>
                                <li className="hover:text-indigo-600 cursor-pointer">Privacy Policy</li>
                            </ul>
                        </div>

                        <div className="col-span-2 lg:col-span-1">
                            <div className="flex gap-8 lg:block">

                                {/* About */}
                                <div className="flex-1">
                                    <h3 className="text-sm font-bold text-black uppercase">
                                        About
                                    </h3>
                                    <ul className="mt-3 space-y-2 text-sm text-gray-600">
                                        <li className="hover:text-indigo-600 cursor-pointer">Company</li>
                                        <li className="hover:text-indigo-600 cursor-pointer">How it works</li>
                                        <li className="hover:text-indigo-600 cursor-pointer">Contact</li>
                                        <li className="hover:text-indigo-600 cursor-pointer">Investors</li>
                                    </ul>
                                </div>

                                {/* Resources */}
                                <div className="flex-1 lg:mt-6">
                                    <h3 className="text-sm font-bold text-black uppercase">
                                        Resources
                                    </h3>
                                    <ul className="mt-3 space-y-2 text-sm text-gray-600">
                                        <li className="hover:text-indigo-600 cursor-pointer">Blog</li>
                                        <li className="hover:text-indigo-600 cursor-pointer">Guide</li>
                                        <li className="hover:text-indigo-600 cursor-pointer">FAQ</li>
                                        <li className="hover:text-indigo-600 cursor-pointer">Help Center</li>
                                    </ul>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-black py-4">
                <p className="text-center text-xs md:text-sm text-gray-400">
                    ©2024 Realestics. All rights reserved
                </p>
            </div>
        </footer>
    );
};

export default Footer;