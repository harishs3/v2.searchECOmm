import React, { useState } from 'react';

// Define your Product type based on the actual product structure
interface Product {
    url: string;
    image: string;
    storeName: string;
    title: string; 
    description: string;
    originalPrice: number;
    salePrice: number;
    shippingInfo: string;
    reviewScore: number;
    reviewNumber: number;
    ingredients: string;
    ECOscore: number;
    reviewRatio: number;
}     

interface FeedbackFormProps {
  product: Product;
  closeForm: () => void;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ product, closeForm }) => {
  const [feedback, setFeedback] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const feedbackData = { name, email, feedback, productId: product.title };
    
    // Post request to your API endpoint
    try {
      const response = await fetch('/api/productFeedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(feedbackData),
      });
      
      const data = await response.json();
      if (data.success) {
        alert('Feedback submitted successfully!');
        closeForm(); // Close the form on successful submission
      } else {
        alert('Failed to submit feedback. Please try again later.');
      }
    } catch (error) {
      console.error('Feedback submission error:', error);
      alert('An error occurred while submitting feedback.');
    }
  };

  return (
    <div className="feedback-form">
      <form onSubmit={handleSubmit}>
        <h3>Feedback for {product.title}</h3>
        <input 
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input 
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <textarea 
          placeholder="Your Feedback"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />
        <button type="submit">Submit Feedback</button>
        <button onClick={closeForm}>Close</button>
      </form>
    </div>
  );
};

export default FeedbackForm;
