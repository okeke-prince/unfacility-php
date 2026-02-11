import React, { useRef } from 'react';
import { ToastContainer } from 'react-toastify';
import { Popup } from 'reactjs-popup';

import ContactSection from '../components/ContactSection';
import ContractEstimate from '../components/Contract';

export default function Welcome() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const popupRef = useRef<any>(null);

    const closePopup = () => {
        popupRef.current?.close();
    };

    return (
        <div className="w-full">
            <ToastContainer />

            {/* Hero / CTA Section */}
            <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-6 p-7 lg:grid-cols-7 lg:py-5">
                <div className="space-y-7 py-[50px] md:col-span-3">
                    <p className="text-2xl font-semibold md:text-4xl lg:text-5xl">Are you looking for reliable office cleaning in your city?</p>

                    <div className="space-y-2">
                        {[
                            'Uncompromising quality',
                            'More than 5000 satisfied customers in Germany',
                            'We coordinate your cleaning from A to Z',
                            'The same cleaning staff with permanent replacement',
                        ].map((text) => (
                            <div key={text} className="flex items-center gap-2">
                                <img
                                    src="/assets/logos/star.png" // Must be in public/logos/
                                    width={20}
                                    height={20}
                                    alt=""
                                />
                                <span className="text-base md:text-lg">{text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col justify-end space-y-4 pb-15 md:col-start-6 md:col-end-8">
                    <Popup
                        ref={popupRef}
                        trigger={
                            <button className="text w-full rounded-md bg-[#3886E0] p-3 text-white transition hover:bg-blue-800">
                                <b>Yes, I would like a free quote! </b>
                            </button>
                        }
                        modal
                        nested
                        closeOnDocumentClick
                        contentStyle={{
                            width: '90%',
                            maxWidth: '900px',
                            margin: 'auto',
                            border: 'none',
                            padding: '0',
                            maxHeight: '90vh',
                            overflow: 'auto',
                            borderRadius: '8px',
                            // Remove display flex properties from contentStyle
                        }}
                        overlayStyle={{
                            background: 'rgba(0, 0, 0, 0.7)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <div className="relative bg-white">
                            <button
                                type="button"
                                onClick={closePopup}
                                className="absolute top-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-2xl font-bold text-gray-600 transition hover:bg-gray-200 hover:text-gray-900"
                            >
                                &times;
                            </button>

                            <ContractEstimate />
                        </div>
                    </Popup>
                </div>
            </div>

            {/* About / Why Us */}
            <div className="flex flex-col bg-[#C4DFFF]" id="about-us">
                <div className="mx-auto flex max-w-7xl flex-col gap-6 bg-[#C4DFFF] p-9 py-6 lg:py-0">
                    <h1 className="m-5 p-5 text-center text-2xl font-semibold md:text-4xl lg:text-5xl">Why use us</h1>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-[12%]">
                        {/* Feature Cards */}
                        <div className="flex flex-col gap-4 pb-6">
                            <div className="relative max-w-2xl rounded-xl p-6">
                                <h1 className="absolute top-0 left-[5%] mb-4 text-3xl text-black sm:left-[8%] md:left-[10%] md:text-5xl">
                                    Attention to <br /> Detail
                                </h1>
                                <p className="z-0 flex h-60 items-end rounded-2xl bg-[#6CFCC0] p-6 text-base text-black md:text-lg">
                                    light fixtures, door frames, and those forgotten spaces behind furniture that other cleaners overlook.
                                </p>
                            </div>

                            <div className="relative max-w-2xl rounded-xl p-6">
                                <h1 className="absolute top-0 left-[5%] mb-4 text-3xl text-black sm:left-[8%] md:left-[10%] md:text-5xl">
                                    Trusted <br /> Professionals
                                </h1>
                                <p className="relative flex h-60 items-end justify-end p-6 text-base leading-6 text-black md:text-lg">
                                    <span className="absolute top-0 right-0 w-[40%] rounded-2xl border-t-4 border-black"></span>
                                    Fully vetted, professionally trained cleaners with years of experience you can trust.
                                </p>
                            </div>

                            <div className="relative max-w-2xl rounded-xl p-6">
                                <h1 className="absolute top-0 left-[5%] mb-4 text-3xl text-black sm:left-[8%] md:left-[10%] md:text-5xl">
                                    100% <br /> Satisfaction <br /> Guarantee
                                </h1>
                                <p className="z-0 flex h-60 items-end rounded-2xl bg-[#6CFCC0] p-6 text-base leading-6 text-black md:text-lg">
                                    We`re not satisfied until you are. If any area falls short of spotless, we`ll return and make it perfect. That`s
                                    our guarantee
                                </p>
                            </div>
                        </div>

                        {/* Image */}
                        <div className="hidden lg:block">
                            <img src="/assets/images/cleaner1.png" alt="Example" className="h-full rounded-lg object-cover" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Services Section */}
            <div className="container mx-auto flex w-full max-w-screen-xl flex-col items-center gap-5 p-2 py-4 lg:py-5" id="services">
                <h1 className="my-2 text-center text-2xl font-semibold md:text-3xl lg:text-4xl">Our Services</h1>

                {/* Service Cards */}
                <div className="max-w grid w-full grid-cols-1 gap-8">
                    {/* Residential Cleaning */}
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        <div className="flex h-full w-full items-center justify-center">
                            <img src="/assets/images/office_cleaner.png" alt="Residential Cleaning" className="h-auto w-full object-contain" />
                        </div>
                        <div className="min-h-[250px] bg-[#F4F9FF] p-4 md:p-[5%]">
                            <h1 className="my-3 text-start text-lg font-semibold sm:text-xl md:text-2xl lg:text-3xl">Residential Cleaning</h1>
                            <p className="text-sm md:text-base">
                                Our residential cleaning service is designed to keep every room of your home looking its best, week after week. From
                                dusting shelves and wiping down surfaces to vacuuming carpets, mopping floors, and sanitizing kitchens and bathrooms,
                                we take care of the details that make a house feel truly fresh and comfortable. Whether you choose weekly, bi-weekly,
                                or monthly visits, our reliable team ensures a consistently clean and welcoming home, so you can relax and enjoy your
                                space without the stress of upkeep.
                            </p>
                        </div>
                    </div>

                    {/* Office Cleaning */}
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        <div className="flex h-full w-full items-center justify-center lg:order-2">
                            <img src="/assets/images/office_cleaner1.png" alt="Office Cleaning" className="h-auto w-full object-contain" />
                        </div>
                        <div className="min-h-[250px] bg-[#F4F9FF] p-[5%] lg:order-1">
                            <h1 className="my-3 text-start text-xl font-semibold md:text-2xl lg:text-3xl">Office Cleaning</h1>
                            <p>
                                Our deep cleaning service goes beyond the basics to provide a complete refresh for your entire home. We focus on the
                                areas that are often overlooked, such as scrubbing baseboards, cleaning inside appliances, washing tile grout, and
                                reaching those hard-to-access corners where dust and dirt build up over time. Ideal for seasonal cleanings, special
                                occasions, or when your home needs extra care, this service leaves your space sparkling from top to bottom and
                                restores that like-new feeling.
                            </p>
                        </div>
                    </div>

                    {/* Window Cleaning */}
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        <div className="flex h-full w-full items-center justify-center">
                            <img src="/assets/images/office_cleaner2.png" alt="Window Cleaning" className="h-auto w-full object-contain" />
                        </div>
                        <div className="min-h-[250px] bg-[#F4F9FF] p-[5%]">
                            <h1 className="my-3 text-start text-xl font-semibold md:text-2xl lg:text-3xl">Window Cleaning</h1>
                            <p>
                                A clean and organized workplace sets the tone for productivity and professionalism, and our office cleaning service
                                ensures your business always makes the right impression. From vacuuming carpets and sanitizing desks to disinfecting
                                restrooms, break areas, and high-touch surfaces, we create a healthier environment for both employees and clients. Our
                                flexible scheduling allows us to clean after hours, early mornings, or during weekends, so your operations are never
                                disrupted. With consistent care and attention to detail, we keep your office spotless, welcoming, and ready for
                                success every day.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Advantages Section */}
            <h1 className="my-4 bg-black p-4 text-center text-xl font-semibold text-white sm:my-6 sm:p-6 sm:text-2xl md:text-3xl lg:text-4xl">
                Our advantages at a glance
            </h1>

            <div className="mx-auto mt-4 flex justify-center gap-5 p-4 py-6 lg:py-5">
                <div className="grid w-full max-w-7xl grid-cols-1 gap-6 p-4 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
                    <div className="flex h-auto w-full flex-col justify-between rounded-3xl bg-[#C4DFFF] p-6 sm:h-[350px] sm:w-[300px] sm:p-7 lg:h-[400px] lg:w-[360px]">
                        <h2 className="text-lg font-bold sm:text-xl lg:text-2xl">Safety & Liability</h2>
                        <p className="text-sm sm:text-base lg:text-xl">Our partner for cleaning products is ISO certified.</p>
                    </div>
                    <div className="flex h-auto w-full flex-col justify-between rounded-3xl bg-[#C4DFFF] p-6 sm:h-[350px] sm:w-[300px] sm:p-7 lg:h-[400px] lg:w-[360px]">
                        <h2 className="text-lg font-bold sm:text-xl lg:text-2xl">Employees</h2>
                        <p className="text-sm sm:text-base lg:text-xl">
                            Only permanent and socially insured cleaning staff with collectively agreed wages.
                        </p>
                    </div>
                    <div className="flex h-auto w-full flex-col justify-between rounded-3xl bg-[#C4DFFF] p-6 sm:h-[350px] sm:w-[300px] sm:p-7 lg:h-[400px] lg:w-[360px]">
                        <h2 className="text-lg font-bold sm:text-xl lg:text-2xl">Certified Partners</h2>
                        <p className="text-sm sm:text-base lg:text-xl">
                            We work exclusively with certified, trusted partners to ensure the highest standards of cleanliness, safety, and
                            professionalism.
                        </p>
                    </div>
                </div>
            </div>

            {/* Newsletter */}
            <div className="mx-auto mt-8 grid h-75 grid-cols-1 gap-5 bg-[#314d46] p-4 py-6 lg:grid-cols-5 lg:py-6">
                <div className="flex items-center justify-center bg-[#314d46] lg:col-span-3 lg:col-start-2">
                    <div className="flex w-full max-w-[80%] flex-col justify-center gap-4 p-6">
                        <p className="text-base font-bold text-white sm:text-lg">
                            Subscribe to stay tuned for new web design and latest updates. Let`s do it!
                        </p>
                        <div className="flex w-full flex-col gap-2 sm:flex-row sm:gap-0">
                            <input
                                type="text"
                                placeholder="Enter your email"
                                className="h-[60px] grow bg-[#F6F6F6] p-3 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                            />
                            <button className="h-[60px] shrink-0 bg-[#3886E0] px-6 text-white transition hover:bg-blue-600">Subscribe</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact Section */}
            <ContactSection></ContactSection>
        </div>
    );
}
