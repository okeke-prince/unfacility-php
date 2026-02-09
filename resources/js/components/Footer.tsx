import React from "react";

const Footer = () => {
    return (
        <footer className="w-full bg-white">
            <div className="container mx-auto w-full max-w-7xl p-2 py-6 lg:py-8">
                <div className="md:flex md:justify-between">
                    {/* Logo */}
                    <div className="flex items-center justify-start p-1 px-2 sm:justify-center sm:px-4">
                        <img
                            src="/assets/logos/un-logo2.png" // must be in public/logos/
                            alt="UN Logo"
                            className="h-12 w-12 object-contain sm:h-16 sm:w-16 md:h-20 md:w-20"
                            loading="lazy"
                        />
                    </div>

                    {/* Links */}
                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-6">
                        <div />
                        <div>
                            <h2 className="mb-6 text-sm font-semibold uppercase text-gray-900">
                                Legal
                            </h2>
                            <ul className="font-medium text-gray-500">
                                <li className="mb-4">
                                    <a href="#" className="hover:underline">
                                        Privacy Policy
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:underline">
                                        Terms & Conditions
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <hr className="my-6 border-gray-200 lg:my-8 sm:mx-auto" />

                <div className="sm:flex sm:items-center sm:justify-between">
                    <span className="text-sm text-gray-500 sm:text-center">
                        © {new Date().getFullYear()}{" "}
                        <a href="#" className="hover:underline">
                            UN™
                        </a>
                        . All Rights Reserved.
                    </span>

                    <div className="mt-4 flex sm:mt-0 sm:justify-center" />
                </div>
            </div>
        </footer>
    );
};

export default React.memo(Footer);