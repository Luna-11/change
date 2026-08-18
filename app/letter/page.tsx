"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function LoveLetter() {
    const [page, setPage] = useState(1);

    const nextPage = () => {
        if (page < 3) {
            setPage(page + 1);
        }
    };

    const prevPage = () => {
        if (page > 1) {
            setPage(page - 1);
        }
    };

    return (
        <div className="min-h-screen bg-[#f5ebe0] flex items-center justify-center p-4">
            <div className="relative w-full max-w-lg aspect-[4/5] bg-[#fcf8f3] rounded-lg shadow-2xl border border-[#e8ddd0] overflow-hidden">

                {/* Pages */}
                <AnimatePresence mode="wait">

                    {/* PAGE 1 */}
                    {page === 1 && (
                        <motion.div
                            key="page1"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -30 }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-0 p-8 md:p-10 flex flex-col"
                        >
                            {/* Image */}
                            <div className="flex justify-center mb-5">
                                <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-[#e8ddd0] shadow-md">
                                    <Image
                                        src="/milk-and-mocha-kiss-cheek.gif"
                                        alt="Love"
                                        fill
                                        className="object-cover"
                                        priority
                                        unoptimized
                                    />
                                </div>
                            </div>

                            {/* Text */}
                            <div className="flex-1 flex flex-col justify-center space-y-3.5 text-[#4a3728] overflow-y-auto">

                                <p className="text-sm md:text-base leading-relaxed font-light">
                                    Hi my darling! Happy birthday and I wish you all the best.
                                    hehe this is my another gift to make you happy. hope you like it.
                                </p>

                                <p className="text-sm md:text-base leading-relaxed font-light">
                                    Imma be here anytime you need. And remember that
                                    You&apos;re Special and You are doing your best!
                                </p>

                                <p className="text-sm md:text-base leading-relaxed font-light">
                                    You are the best thing that ever happened to me.
                                    Sparkle to my life.
                                </p>

                                <div className="text-sm md:text-base leading-relaxed font-light text-[#b8a088]">
                                    <p>
                                        I wish you were here and i know we gonna be together one day.
                                    </p>
                                </div>

                            </div>
                        </motion.div>
                    )}

                    {/* PAGE 2 */}
                    {page === 2 && (
                        <motion.div
                            key="page2"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -30 }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-0 p-8 md:p-10 flex flex-col items-center justify-center text-center"
                        >
                            <div className="flex flex-col items-center justify-center space-y-5 w-full">
                                {/* GIF */}
                                <div className="relative w-44 h-44 rounded-lg overflow-hidden flex-shrink-0">
                                    <Image
                                        src="/play-fight.gif"
                                        alt="Love"
                                        fill
                                        className="object-contain"
                                        unoptimized
                                    />
                                </div>

                                <p className="text-2xl md:text-3xl font-light text-[#4a3728] leading-relaxed">
                                    Kisses To 
                                </p>

                                <div className="h-px w-20 bg-[#e8ddd0]" />

                                <p className="text-[#8a6e5a] text-base md:text-lg font-light italic">
                                   My sexy, handsome, pretty and cute darling
                                </p>

                                <div className="text-[#b8a088] text-xs tracking-wider">
                                    — From Sweetie
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* PAGE 3 */}
                    {page === 3 && (
                        <motion.div
                            key="page3"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -30 }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-0 p-8 md:p-10 flex flex-col items-center justify-center text-center"
                        >
                            <div className="flex flex-col items-center justify-center space-y-5 w-full">
                                <div className="text-[#d4c5b8] text-4xl">
                                    ✧
                                </div>

                                {/* GIF */}
                                <div className="relative w-48 h-48 rounded-lg overflow-hidden flex-shrink-0">
                                    <Image
                                        src="/optummm.gif"
                                        alt="Love"
                                        fill
                                        className="object-contain"
                                        unoptimized
                                    />
                                </div>

                                <div className="flex items-center justify-center gap-3 text-2xl text-[#b8a088]">
                                    <span>♥</span>
                                    <span className="text-xs tracking-widest">
                                        LOVE YOU
                                    </span>
                                    <span>♥</span>
                                </div>

                                <p className="text-[#8a6e5a] text-sm md:text-base font-light">
                                    Happy Birthday My sexy vampy
                                </p>

                                <div className="text-[#d4c5b8] text-[11px] tracking-widest">
                                    always &amp; forever
                                </div>
                            </div>
                        </motion.div>
                    )}

                </AnimatePresence>

                {/* Navigation */}
                <div className="absolute bottom-5 left-0 right-0 flex items-center justify-between px-7">

                    {/* Back Button */}
                    <button
                        onClick={prevPage}
                        disabled={page === 1}
                        className={`px-3.5 py-1.5 text-sm transition-all ${page === 1
                            ? "text-[#d4c5b8] cursor-not-allowed"
                            : "text-[#8a6e5a] hover:text-[#4a3728]"
                            }`}
                    >
                        ← Back
                    </button>

                    {/* Page Indicators */}
                    <div className="flex items-center gap-2">
                        {[1, 2, 3].map((dot) => (
                            <span
                                key={dot}
                                className={`h-1 rounded-full transition-all ${dot === page
                                    ? "bg-[#8a6e5a] w-6"
                                    : "bg-[#d4c5b8] w-1.5"
                                    }`}
                            />
                        ))}
                    </div>

                    {/* Next Button */}
                    <button
                        onClick={nextPage}
                        disabled={page === 3}
                        className={`px-3.5 py-1.5 text-sm transition-all ${page === 3
                            ? "text-[#d4c5b8] cursor-not-allowed"
                            : "text-[#8a6e5a] hover:text-[#4a3728]"
                            }`}
                    >
                        Next →
                    </button>

                </div>

                {/* Decorative Elements */}
                <div className="absolute top-4 left-5 text-[#d4c5b8] text-xs tracking-widest opacity-50">
                    ✧ ✧ ✧
                </div>

                <div className="absolute bottom-14 right-5 text-[#d4c5b8] text-xs tracking-widest opacity-50">
                    ✧ ✧ ✧
                </div>

            </div>
        </div>
    );
}