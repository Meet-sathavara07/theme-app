'use client'

import React, { useState } from 'react';
import { ModeToggle } from '@/components/dark/ModeToggle';
import { Input } from '@/components/ui/input';
import classNames from 'classnames';
import './style.css';
import { usePathname } from 'next/navigation';


const navigation = [
    { name: 'Home', href: '#', current: true },
    { name: 'Shop', href: '#', current: false },
    { name: 'About us', href: '#', current: false },
    { name: 'Contact us', href: '#', current: false },
];

const HomeHeader = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();
    const [cartCount, setCartCount] = useState(0);

    return (
        <>
            <div className=''>
                <header className="sticky  top-0 h-20 left-0 z-40 w-full ">
                    <div className=" mx-auto  max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">

                            {/* Logo */}
                            <div className="logo flex items-center">
                                <a href="#" className="logo-link">
                                    Dsign
                                </a>
                            </div>

                            {/* Search Input */}
                            <div className="hidden md:flex flex-1 justify-center">
                                <div className="relative w-full max-w-sm">
                                    <Input
                                        type="text"
                                        placeholder="Search..."
                                        className="w-full h-[46px] pl-10 pr-3 border-gray-200 rounded-xl shadow-none px-4 py-2 text-center placeholder:text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                    <svg
                                        className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <circle cx="11" cy="11" r="8" />
                                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                    </svg>
                                </div>
                            </div>
                            <div className='header-wap hidden md:flex gap-7'>
                                {/* Desktop Navigation */}
                                <div className="hidden md:flex items-center space-x-6 ">
                                    <div className='mr-8 flex items-baseline gap-7 space-x-4'>
                                        {navigation.map((item) => (
                                            <a
                                                key={item.name}
                                                href={item.href}
                                                className={classNames(
                                                    ' hover:text-gray-500 rounded-md px-3 py-2 text-sm font-medium',
                                                    { 'font-bold text-black': pathname === item.href }
                                                )}
                                            >
                                                {item.name}
                                            </a>
                                        ))}

                                    </div>

                                </div>

                                {/* Dark Mode & Subscribe */}
                                <div className="hidden md:flex ">
                                    <div className='ml-10 flex items-baseline gap-7 space-x-4'>
                                        <ModeToggle />

                                        <button
                                            className="relative flex items-center p-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                                            onClick={() => setCartCount(cartCount + 1)} // ✅ Simulates adding an item
                                        >
                                            <span className="sr-only">Go to cart button</span>
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 23"
                                                className="h-5 w-5 text-black dark:text-white transition"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M20 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"
                                                />
                                            </svg>
                                            {/* 🔴 Cart Count Badge */}
                                            {cartCount > 0 && (
                                                <span className="absolute top-0 right-0 rounded-full w-4 h-4 text-[10px] flex items-center justify-center bg-red-500 text-white translate-x-1/2 -translate-y-1/2">
                                                    {cartCount}
                                                </span>
                                            )}
                                        </button>

                                        {/* <button className="px-4 py-2  bg-blue-600 rounded-lg  transition">
                                    Subscribe
                                </button> */}
                                    </div>

                                </div>

                            </div>


                            {/* Mobile Menu Button */}
                            <button
                                className="md:hidden p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                onClick={() => setMenuOpen(!menuOpen)}
                                aria-label="Toggle menu"
                            >
                                <svg
                                    className="w-6 h-6 text-gray-700"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M4 6h16M4 12h16m-7 6h7"></path>
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Mobile Navigation */}
                    {menuOpen && (
                        <nav className="md:hidden bg-white shadow-md py-2">
                            <div className="flex flex-col items-center space-y-3">
                                {navigation.map((item) => (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        className="text-gray-600 hover:text-blue-500 text-lg"
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        {item.name}
                                    </a>
                                ))}
                            </div>

                            <div className="mt-4 flex flex-col items-center space-y-3">
                                <ModeToggle />
                                <button className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition">
                                    Subscribe
                                </button>
                            </div>
                        </nav>
                    )}
                </header>
            </div>

        </>

    );
};

export default HomeHeader;
