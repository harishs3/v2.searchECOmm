{/**
// File: components/Card.tsx
import React from 'react';
import Link from 'next/link';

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

interface Card {
    product: Product;
}     

const Card = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">${product.salePrice.toFixed(2)}</p>
        <Link href={`/product/${product._id}`}>
          <a className="product-link">View Details</a>
        </Link>
      </div>
    </div>
  );
};

export default Card;

  */}