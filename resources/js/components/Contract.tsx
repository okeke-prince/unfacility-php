"use client";
// import { useForm } from "@inertiajs/react";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';

export default function ContractEstimate() {
  const [squareMeters, setSquareMeters] = useState("");
  const [rooms, setRooms] = useState(0);
  const [windows, setWindows] = useState(0);
  const [bathrooms, setBathrooms] = useState(0);
  const [cleaningType, setCleaningType] = useState<"standard" | "deep">(
    "standard",
  );
  const [frequency, setFrequency] = useState<
    "once" | "weekly" | "biweekly" | "monthly" | "3 times a week"
  >("once");
  const [selectedService, setSelectedService] = useState("Select a service");
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const [isCycleOpen, setIsCycleOpen] = useState(false);
  const [isCleaningTypeOpen, setIsCleaningTypeOpen] = useState(false);
  
  // New fields from the image
  const [companyName, setCompanyName] = useState("");
  const [placeOfExecution, setPlaceOfExecution] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [consentChecked, setConsentChecked] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const services = [
    "Standard Cleaning",
    "Deep Cleaning",
    "Window Cleaning",
    "Carpet Cleaning",
    "Post-Construction Cleaning",
  ];

  const cycles = [
    { value: "once", label: "Once" },
    { value: "weekly", label: "Weekly" },
    { value: "biweekly", label: "Bi-weekly" },
    { value: "monthly", label: "Monthly" },
    { value: "3 times a week", label: "3 times a week" },
  ];

  const cleaningTypes = [
    { value: "standard", label: "Standard" },
    { value: "deep", label: "Deep" },
  ];

  

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Required field validations
    if (selectedService === "Select a service") {
      newErrors.service = "Please select a service";
    }
    if (!squareMeters || squareMeters.trim() === "") {
      newErrors.squareMeters = "Cleaning area is required";
    } else if (isNaN(Number(squareMeters)) || Number(squareMeters) <= 0) {
      newErrors.squareMeters = "Please enter a valid number";
    }
    if (!companyName.trim()) {
      newErrors.companyName = "Company name is required";
    }
    if (!placeOfExecution.trim()) {
      newErrors.placeOfExecution = "Place of execution is required";
    }
    if (!contactPerson.trim()) {
      newErrors.contactPerson = "Contact person is required";
    }
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!consentChecked) {
      newErrors.consent = "You must consent to data collection";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const handleSubmit = async () => {
    if (!validateForm()) {
      // Scroll to first error
      const firstErrorElement = document.querySelector('.border-red-500');
      if (firstErrorElement) {
        firstErrorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // Build multipart/form-data
    const fd = new FormData();
    fd.append('selectedService', selectedService);
    fd.append('squareMeters', squareMeters);
    fd.append('frequency', frequency);
    fd.append('companyName', companyName);
    fd.append('placeOfExecution', placeOfExecution);
    fd.append('contactPerson', contactPerson);
    fd.append('phone', phone);
    fd.append('email', email);
    fd.append('rooms', String(rooms));
    fd.append('windows', String(windows));
    fd.append('bathrooms', String(bathrooms));
    fd.append('cleaningType', cleaningType);
    fd.append('consentChecked', consentChecked ? '1' : '0');


    if (uploadedFile) {
      fd.append('file', uploadedFile);
    }
    
    try {
      // read CSRF token from meta tag (if present)
      const csrfToken =
        (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement | null)
          ?.content || "";

      const response = await fetch("/sendmail", {
        method: "POST",
        headers: csrfToken ? { "X-CSRF-TOKEN": csrfToken } : undefined,
        body: fd, // do NOT set Content-Type — browser sets boundary
      });

      if (!response.ok) {
        console.error('Server responded with status:', response.status);
        alert('Failed to submit quote request. Please try again later.');
        return;
      }

      const result = await response.json();
      console.log(result);
      console.log('Server response:', result);

      if (result.success) {
        toast("Quote request submitted successfully! We will contact you soon.");

        // Reset form
        setSelectedService("Select a service");
        setSquareMeters("");
        setFrequency("once");
        setCompanyName("");
        setPlaceOfExecution("");
        setContactPerson("");
        setPhone("");
        setEmail("");
        setRooms(0);
        setWindows(0);
        setBathrooms(0);
        setCleaningType("standard");
        setConsentChecked(false);
        setUploadedFile(null);

        // reset native file input
        const fileInput = document.getElementById('file-upload') as HTMLInputElement | null;
        if (fileInput) fileInput.value = '';
      } else {
        alert('Error: ' + (result.message || 'Unknown error'));
      }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      toast.warn("Failed to submit quote request. Please check your internet connection and try again.");
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#C4DFFF] py-8 px-4">
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="text-center text-white mb-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl text-gray-700 font-bold mb-5 px-2">
            BUILDING CLEANING QUOTE REQUEST
          </h1>
        </div>

        {/* Form Card */}
        <div className="bg-white grid grid-cols-1 md:grid-cols-2 gap-4 p-4 sm:p-6 rounded-lg shadow-lg">
          <input type="hidden" name="_token" value="{{ csrf_token() }}"/>

          {/* Services Dropdown */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Services *
            </label>
            <div className="relative">
              <button
                onClick={() => setIsServiceOpen(!isServiceOpen)}
                className={`w-full h-10 border rounded px-3 flex items-center justify-between bg-white hover:bg-gray-50 transition ${
                  errors.service ? "border-red-500" : "border-gray-300"
                }`}
              >
                <span className="text-gray-700 text-sm sm:text-base truncate pr-2">
                  {selectedService}
                </span>
                <ChevronDown
                  size={18}
                  className={`transition-transform flex-shrink-0 ${
                    isServiceOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              {isServiceOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10 max-h-60 overflow-y-auto">
                  {services.map((service) => (
                    <button
                      key={service}
                      onClick={() => {
                        setSelectedService(service);
                        setIsServiceOpen(false);
                        setErrors((prev) => ({ ...prev, service: "" }));
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-blue-50 transition text-sm sm:text-base"
                    >
                      {service}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {errors.service && (
              <p className="text-red-500 text-xs mt-1">{errors.service}</p>
            )}
          </div>

          {/* Cleaning area */}
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cleaning area (m²) *
            </label>
            <input
              type="text"
              value={squareMeters}
              onChange={(e) => {
                setSquareMeters(e.target.value);
                setErrors((prev) => ({ ...prev, squareMeters: "" }));
              }}
              placeholder=""
              className={`w-full h-10 border rounded px-3 text-sm sm:text-base ${
                errors.squareMeters ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.squareMeters && (
              <p className="text-red-500 text-xs mt-1">{errors.squareMeters}</p>
            )}
          </div>

          {/* Cycle */}
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cycle *
            </label>
            <div className="relative">
              <button
                onClick={() => setIsCycleOpen(!isCycleOpen)}
                className="w-full h-10 border border-gray-300 rounded px-3 flex items-center justify-between bg-white hover:bg-gray-50 transition"
              >
                <span className="text-gray-700 text-sm sm:text-base truncate pr-2">
                  {cycles.find((c) => c.value === frequency)?.label || "Select cycle"}
                </span>
                <ChevronDown
                  size={18}
                  className={`transition-transform flex-shrink-0 ${
                    isCycleOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              {isCycleOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10 max-h-60 overflow-y-auto">
                  {cycles.map((cycle) => (
                    <button
                      key={cycle.value}
                      onClick={() => {
                        setFrequency(cycle.value as typeof frequency);
                        setIsCycleOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-blue-50 transition text-sm sm:text-base"
                    >
                      {cycle.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Company name */}
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company name *
            </label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => {
                setCompanyName(e.target.value);
                setErrors((prev) => ({ ...prev, companyName: "" }));
              }}
              placeholder=""
              className={`w-full h-10 border rounded px-3 text-sm sm:text-base ${
                errors.companyName ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.companyName && (
              <p className="text-red-500 text-xs mt-1">{errors.companyName}</p>
            )}
          </div>

          {/* Place of execution, postal code */}
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Postal code *
            </label>
            <input
              type="text"
              value={placeOfExecution}
              onChange={(e) => {
                setPlaceOfExecution(e.target.value);
                setErrors((prev) => ({ ...prev, placeOfExecution: "" }));
              }}
              placeholder=""
              className={`w-full h-10 border rounded px-3 text-sm sm:text-base ${
                errors.placeOfExecution ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.placeOfExecution && (
              <p className="text-red-500 text-xs mt-1">{errors.placeOfExecution}</p>
            )}
          </div>

          {/* Contact person */}
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Contact person *
            </label>
            <input
              type="text"
              value={contactPerson}
              onChange={(e) => {
                setContactPerson(e.target.value);
                setErrors((prev) => ({ ...prev, contactPerson: "" }));
              }}
              placeholder=""
              className={`w-full h-10 border rounded px-3 text-sm sm:text-base ${
                errors.contactPerson ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.contactPerson && (
              <p className="text-red-500 text-xs mt-1">{errors.contactPerson}</p>
            )}
          </div>

          {/* Phone */}
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              phone
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder=""
              className="w-full h-10 border border-gray-300 rounded px-3 text-sm sm:text-base"
            />
          </div>

          {/* Email */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((prev) => ({ ...prev, email: "" }));
              }}
              placeholder=""
              className={`w-full h-10 border rounded px-3 text-sm sm:text-base ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Rooms */}
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rooms
            </label>
            <input
              type="number"
              value={rooms}
              onChange={(e) => setRooms(Number(e.target.value))}
              className="w-full h-10 border border-gray-300 rounded px-3 text-sm sm:text-base"
            />
          </div>

          {/* Windows */}
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Windows
            </label>
            <input
              type="number"
              value={windows}
              onChange={(e) => setWindows(Number(e.target.value))}
              className="w-full h-10 border border-gray-300 rounded px-3 text-sm sm:text-base"
            />
          </div>

          {/* Bathrooms */}
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bathrooms
            </label>
            <input
              type="number"
              value={bathrooms}
              onChange={(e) => setBathrooms(Number(e.target.value))}
              className="w-full h-10 border border-gray-300 rounded px-3 text-sm sm:text-base"
            />
          </div>

          {/* Cleaning Type */}
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cleaning Type
            </label>
            <div className="relative">
              <button
                onClick={() => setIsCleaningTypeOpen(!isCleaningTypeOpen)}
                className="w-full h-10 border border-gray-300 rounded px-3 flex items-center justify-between bg-white hover:bg-gray-50 transition"
              >
                <span className="text-gray-700 text-sm sm:text-base truncate pr-2">
                  {cleaningTypes.find((c) => c.value === cleaningType)?.label || "Select type"}
                </span>
                <ChevronDown
                  size={18}
                  className={`transition-transform flex-shrink-0 ${
                    isCleaningTypeOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              {isCleaningTypeOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10 max-h-60 overflow-y-auto">
                  {cleaningTypes.map((type) => (
                    <button
                      key={type.value}
                      onClick={() => {
                        setCleaningType(type.value as typeof cleaningType);
                        setIsCleaningTypeOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-blue-50 transition text-sm sm:text-base"
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Upload documents / images */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload documents / images
            </label>
            <div className="relative">
              <input
                type="file"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
                accept="image/*,.pdf,.doc,.docx"
              />
              <label
                htmlFor="file-upload"
                className="w-full h-10 border border-gray-300 rounded px-3 flex items-center justify-between bg-white hover:bg-gray-50 transition cursor-pointer"
              >
                <span className="text-gray-500 text-sm sm:text-base truncate pr-2">
                  {uploadedFile ? uploadedFile.name : "Select file"}
                </span>
                <svg
                  className="w-5 h-5 text-gray-400 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
              </label>
            </div>
          </div>

          {/* Consent checkbox */}
          <div className="md:col-span-2">
            <label className="flex items-start gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => {
                  setConsentChecked(e.target.checked);
                  setErrors((prev) => ({ ...prev, consent: "" }));
                }}
                className={`mt-1 flex-shrink-0 ${errors.consent ? "ring-2 ring-red-500" : ""}`}
              />
              <span>
                I consent to the collection of my data for the purpose of
                preparing a quote. For more detailed information, please see our{" "}
                <a href="#" className="text-blue-600 underline">
                  privacy policy
                </a>
                .
              </span>
            </label>
            {errors.consent && (
              <p className="text-red-500 text-xs mt-1 ml-6">{errors.consent}</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2 mt-4">
            <button
              onClick={handleSubmit}
              className="w-full bg-[#7CB342] hover:bg-[#6da036] text-white font-semibold py-3 rounded transition text-sm sm:text-base"
            >
              YES, I WANT A QUOTE!
            </button>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center text-gray-600 mt-8 opacity-80">
          <p className="text-xs sm:text-sm px-4">
            All prices include tax • Eco-friendly cleaning products included
          </p>
        </div>
      </div>
    </div>
  );
}