"use client";
import React from "react";
import Image from "next/image";

const Home: React.FC = () => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to My Next.js 15 Website</h2>
      <p className="mb-4">This is the homepage built with Next.js, TypeScript and Tailwind CSS.</p>
      <div className="flex justify-center">
        <Image
          src="/hero.jpg"
          alt="Homepage Image"
          width={600}
          height={400}
          className="rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
};

export default Home;
