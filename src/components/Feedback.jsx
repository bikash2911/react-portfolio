import { useState } from "react";
import InputField from "./InputField";
const FORMSPREE_URL = import.meta.env.VITE_FORMSPREE_URL;

const Feedback = () => {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    rating: 0,
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleRating = (rating) => {
    setFormData({
      ...formData,
      rating,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.rating === 0) {
      alert("Please select a rating!");
      return;
    }
    setLoading(true);

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formData,
          formType: "Feedback",
        }),
      });

      if (response.ok) {
        alert("Thank you for your feedback!");

        setFormData({
          name: "",
          type: "",
          rating: 0,
          message: "",
        });
      } else {
        alert("Failed to submit feedback!");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className=" px-4 py-20 flex items-center justify-center mt-16 pt-8 md:pt-24">
      <div className="w-full max-w-2xl bg-gray-900 border border-gray-800 rounded-2xl p-6 sm:p-10">
        {/* Heading */}
        <div className="text-center mb-8">
          <p className="text-cyan-400 font-semibold text-xl mb-3">
            YOUR FEEDBACK MATTERS
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Share Your Experience
          </h1>

          <p className="text-gray-400 mt-3 text-lg">
            Your feedback helps me improve my work and services.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full flex flex-col gap-10 mt-5 px-4"
        >
          <div className="flex flex-col gap-4">
            <InputField
              label="Full Name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
            {/* Project Type */}
            <div className="flex flex-col">
              <label
                htmlFor="type"
                className="text-[1.2rem] font-light sm:text-[1.4rem] xl:text-[1.6rem]"
              >
                Project Type
              </label>

              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
                className="border border-gray-500 bg-[#20203a] rounded-md p-2 text-sm outline-none focus:border-blue-500 cursor-pointer sm:text-lg xl:text-xl"
              >
                <option value="" disabled>
                  - Select project type -
                </option>
                <option value="Website Development">Website Development</option>
                <option value="Frontend Development">
                  Frontend Development
                </option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Rating */}
            <div>
              <label className="block text-gray-200 mb-3 text-lg">
                How would you rate my work?
              </label>

              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => handleRating(star)}
                    aria-label={`Rate ${star} out of 5`}
                    aria-pressed={formData.rating === star}
                    className={`text-3xl cursor-pointer transition ${
                      star <= formData.rating
                        ? "text-yellow-400"
                        : "text-gray-600"
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            {/* message */}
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
                className="border border-gray-500 bg-[#20203a] rounded-md p-2 text-sm outline-none focus:border-blue-500 cursor-text sm:text-lg xl:text-xl"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 w-auto text-white p-2 rounded-md text-sm hover:bg-blue-700 cursor-pointer md:text-lg md:px-2.5 xl:text-2xl xl:px-3"
          >
            {loading ? "Submitting..." : "Submit Feedback"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Feedback;
