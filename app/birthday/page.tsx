"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function CelebrationPage() {
    const evergreenShadow = "#043222";
    const almondCream = "#F6E9D9";
    const router = useRouter();

    const handleClick = () => {
        router.push("/letter");
    };

    return (
        <div
            className="flex min-h-screen flex-col items-center justify-center p-4"
            style={{
                background: `linear-gradient(135deg, ${evergreenShadow} 0%, ${almondCream} 100%)`
            }}
        >
            <div className="max-w-2xl text-center">
                {/* Happy Birthday Text */}
                <h1
                    className="font-serif text-xl md:text-7xl font-bold uppercase tracking-widest mb-8 animate-pulse"
                    style={{ color: almondCream }}
                >
                    🎉 Happy Birthday! 🎉
                </h1>

                {/* GIF Image using Next.js Image component */}
                <div className="relative w-full max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl">
                    <Image
                        src="/birthday-cake.gif"
                        alt="Happy Birthday"
                        width={500}
                        height={300}
                        className="w-full h-auto"
                        unoptimized
                    />
                </div>

                {/* Decorative text */}
                <p
                    className="mt-6 font-serif text-xl"
                    style={{ color: almondCream }}
                >
                    Wishing you a day filled with joy and laughter! 🎂
                </p>

                {/* Button */}
                <button
                    onClick={handleClick}
                    className="mt-8 px-8 py-3 font-serif text-lg font-semibold rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                    style={{
                        backgroundColor: almondCream,
                        color: evergreenShadow,
                        border: `2px solid ${evergreenShadow}`,
                    }}
                >
                    🎁 More here
                </button>
            </div>
        </div>
    );
}