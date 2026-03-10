"use client";
import React from "react";
import { User, Calendar, ArrowUpRight } from "lucide-react";
import { latestNewsData } from "../mock-data/LatestNewsData";

export default function LatestNews() {
    const featuredPost = latestNewsData.find(post => post.isFeatured);
    const sidePosts = latestNewsData.filter(post => !post.isFeatured);

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                    <div>
                        <span className="text-purple-600 font-bold tracking-widest text-xs uppercase">
                            Latest News
                        </span>
                        <h2 className="text-4xl font-black text-gray-900 mt-3">
                            Our Latest News & Blog
                        </h2>
                    </div>
                    <button className="bg-purple-600 text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-purple-700 transition-all shadow-lg shadow-purple-100">
                        View All News
                    </button>
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Featured Large Post (Left) */}
                    {featuredPost && (
                        <div className="group border border-gray-100 rounded-[40px] p-6 hover:shadow-2xl transition-all duration-500 bg-white">
                            <div className="overflow-hidden rounded-[30px] mb-6 h-[200px]">
                                <img src={featuredPost.image} className="w-full h-full object-cover" />
                            </div>
                            <div className="space-y-4">
                                <div className="flex gap-6 text-purple-600 text-sm font-semibold">
                                    <div className="flex items-center gap-2">
                                        <User size={16} /> {featuredPost.author}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Calendar size={16} /> {featuredPost.date}
                                    </div>
                                </div>
                                <h3 className="text-2xl font-black text-gray-900 leading-tight group-hover:text-purple-600 transition-colors">
                                    {featuredPost.title}
                                </h3>
                                <p className="text-gray-500 leading-relaxed line-clamp-2">
                                    {featuredPost.excerpt}
                                </p>
                                <button className="flex items-center gap-2 text-purple-600 font-bold text-sm group/btn">
                                    Read More <ArrowUpRight size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Side Posts List (Right) */}
                    <div className="flex flex-col gap-8">
                        {sidePosts.map((post) => (
                            <div key={post.id} className="group border border-gray-100 rounded-[40px] p-6 flex flex-col md:flex-row gap-6 hover:shadow-xl transition-all duration-500 bg-white">
                                <div className="overflow-hidden rounded-[30px] w-full md:w-40 h-45 flex-shrink-0">
                                    <img src={post.image} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex flex-col justify-center space-y-3">
                                    <div className="flex gap-4 text-purple-600 text-[12px] font-bold">
                                        <div className="flex items-center gap-1">
                                            <User size={14} /> {post.author}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Calendar size={14} /> {post.date}
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-black text-gray-900 leading-snug group-hover:text-purple-600 transition-colors">
                                        {post.title}
                                    </h3>
                                    <p className="text-gray-500 text-sm line-clamp-2">
                                        {post.excerpt}
                                    </p>
                                    <button className="flex items-center gap-2 text-purple-600 font-bold text-xs uppercase tracking-wider group/btn">
                                        Read More <ArrowUpRight size={14} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}