import { useState } from "react";
import InputField from "./InputField";
const FORMSPREE_URL = import.meta.env.VITE_FORMSPREE_URL;

const ContactForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    message: "",
  });

  //input ko data formData maa update
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Message sent successfully!");

        // Form reset
        setFormData({
          email: "",

          message: "",
        });
      } else {
        alert("Failed to send message!");
      }
    } catch {
      alert("Something went wrong!");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex flex-col gap-10 mt-5 px-4"
    >
      <div className="flex flex-col gap-4">
        <InputField
          label="Email"
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <div className="flex flex-col">
          <label
            htmlFor="message"
            className="text-[1.2rem] font-light sm:text-[1.4rem] xl:text-[1.6rem]"
          >
            Message
          </label>
          <textarea
            id="message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            name="message"
            required
            placeholder="Write your message..."
            className="border border-gray-500 bg-[#20203a] rounded-md p-2 text-sm outline-none focus:border-blue-500 sm:text-lg xl:text-xl;"
          />
        </div>
      </div>
      <div>
        <button
          type="submit"
          className="bg-blue-600 w-auto text-white p-2 rounded-md text-sm hover:bg-blue-700 cursor-pointer md:text-lg md:px-2.5 xl:text-2xl xl:px-3"
        >
          Send Message
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
