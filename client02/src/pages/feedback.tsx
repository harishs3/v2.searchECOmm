// pages/feedback.tsx

import React, { useState } from 'react';

const FeedbackPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert('Feedback submitted successfully!');
        // Optionally, you can reset the form after successful submission
        setFormData({ name: '', email: '', message: ''});
      } else {
        alert('Failed to submit feedback. Please try again later.');
      }
    } catch (error) {
      console.error(error);
      alert('An error occurred. Please try again later.');
    }
  };

  const [formData2, setFormData2] = useState({
    name: '',
    email: '',
    message: '',
    site: '',
  });

  const handleChange2 = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData2({ ...formData2, [e.target.name]: e.target.value });
  };

  const handleSubmit2 = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData2),
      });

      const data = await response.json();

      if (data.success) {
        alert('Feedback submitted successfully!');
        // Optionally, you can reset the form after successful submission
        setFormData2({ name: '', email: '', message: '', site: '' });
      } else {
        alert('Failed to submit feedback. Please try again later.');
      }
    } catch (error) {
      console.error(error);
      alert('An error occurred. Please try again later.');
    }
  };

  return (
    <div className="container mx-auto my-8">
      <h1 className="text-4xl font-bold mb-4">Give Us Your Feedback</h1>

      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">General Feedback</h2>
        <form onSubmit={handleSubmit}>
        <div className="mb-4">
            <label className="block text-gray-700">Name</label>
            <input
              type="text"
              className="border border-gray-300 p-2 w-50"
              name="name" // Add name attribute
              value={formData.name} // Set value from state
              onChange={handleChange} // Handle change event
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Email</label>
            <input
              type="email"
              className="border border-gray-300 p-2 w-full"
              name="email" // Add name attribute
              value={formData.email} // Set value from state
              onChange={handleChange} // Handle change event
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Message</label>
            <textarea
              className="border border-gray-300 p-2 w-full"
              name="message" // Add name attribute
              value={formData.message} // Set value from state
              onChange={handleChange} // Handle change event
            ></textarea>
          </div>

          <button type="submit" className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
            Submit Feedback
          </button>
        </form>
      </div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Site Feedback</h2>
        <p>Wanna add a retailer or brand to our collection? Have complaints about a certain site? Any suggestions on what we should focus on? (include whether you are a retailer that wants to add your site to our collection)</p>
        <form onSubmit={handleSubmit2}>
        <div className="mb-4">
            <label className="block text-gray-700">Name</label>
            <input
              type="text"
              className="border border-gray-300 p-2 w-full"
              name="name" // Add name attribute
              value={formData2.name} // Set value from state
              onChange={handleChange2} // Handle change event
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Email</label>
            <input
              type="email"
              className="border border-gray-300 p-2 w-full"
              name="email" // Add name attribute
              value={formData2.email} // Set value from state
              onChange={handleChange2} // Handle change event
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Store Name</label>
            <input
              type="text"
              className="border border-gray-300 p-2 w-full"
              name="site" // Add name attribute
              value={formData2.site} // Set value from state
              onChange={handleChange2} // Handle change event
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Why Should We Add This Site or What Are Any Problems or Concerns With This Existing Site?</label>
            <textarea
              className="border border-gray-300 p-2 w-full"
              name="message" // Add name attribute
              value={formData2.message} // Set value from state
              onChange={handleChange2} // Handle change event
            ></textarea>
          </div>

          <button type="submit" className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
            Submit Feedback
          </button>
        </form>
      </div>

    </div>
  );
};

export default FeedbackPage;
