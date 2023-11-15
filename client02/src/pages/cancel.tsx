// pages/feedback.tsx

import React, { useState } from 'react';

const FeedbackPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    site: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/cancel', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert('Cancel order submitted successfully!');
        // Optionally, you can reset the form after successful submission
        setFormData({ name: '', email: '', message: '', site: '' });
      } else {
        alert('Failed to submit cancel order. Please try again later.');
      }
    } catch (error) {
      console.error(error);
      alert('An error occurred. Please try again later.');
    }
  };

  return (
    <div className="container mx-auto my-8">
      <br></br> <br></br><br></br>

      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Cancel Request</h2>
        <form onSubmit={handleSubmit}>
        <div className="mb-4">
            <label className="block text-gray-700">Name</label>
            <input
              type="text"
              className="border border-gray-300 p-2 w-full"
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
            <label className="block text-gray-700">Why You Want To Cancel (just a couple words will suffice)</label>
            <textarea
              className="border border-gray-300 p-2 w-full"
              name="message" // Add name attribute
              value={formData.message} // Set value from state
              onChange={handleChange} // Handle change event
            ></textarea>
          </div>

          <button type="submit" className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
            Submit Cancel Request
          </button>
        </form>
      </div>
      
    </div>
  );
};

export default FeedbackPage;
