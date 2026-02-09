import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import { toast } from "react-toastify";

export type ContactFormData = {
  name: string;
  email: string;
  message: string;
  subject: string;
};

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
    subject: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Laravel route example: POST /contact
      const response = await fetch("/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": document
            .querySelector('meta[name="csrf-token"]')
            ?.getAttribute("content") || "",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          message: "",
          subject: "",
        });
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="grid grid-cols-1 gap-0" id="contact">
      <div>
        <h1 className="py-5 text-center text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-black">
          Contact Us
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 p-4 sm:p-8 lg:p-16 bg-[#C4DFFF]">
        {/* Form */}
        <div className="order-2 col-span-1 lg:order-1">
          <form
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-2 sm:p-4"
            onSubmit={handleSubmit}
          >
            <input
              type="email"
              name="email"
              placeholder="Email  *"
              className="col-span-2 h-12 rounded-full px-5 bg-[#4a6b6357] focus:outline-none focus:ring-0"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="name"
              placeholder="Name *"
              className="col-span-2 h-12 rounded-full px-5 bg-[#4a6b6357] focus:outline-none focus:ring-0"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject *"
              className="col-span-2 sm:col-span-4 h-12 rounded-full px-5 bg-[#4a6b6357] focus:outline-none focus:ring-0"
              value={formData.subject}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Message *"
              className="col-span-2 sm:col-span-4 h-40 sm:h-60 rounded-2xl p-5 bg-[#4a6b6357] focus:outline-none focus:ring-0 resize-none"
              value={formData.message}
              onChange={handleChange}
              required
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="col-span-2 sm:col-span-1 px-6 py-3 text-white bg-[#3886E0] hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Sending..." : "Submit"}
            </button>
          </form>
        </div>

        {/* Map */}
        <div className="order-1 col-span-1 lg:order-2 lg:col-span-2">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d303.397893722674!2d13.140480938143142!3d52.53012038913168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a8f88a02115555%3A0x183903adc551c492!2sHauptstra%C3%9Fe%2034%2C%2013591%20Berlin%2C%20Germany!5e0!3m2!1sen!2sng!4v1766173026604!5m2!1sen!2sng"
            title="Location Map"
            loading="lazy"
            className="w-full h-64 sm:h-80 lg:h-full"
          />
        </div>
      </div>
    </div>
  );
}