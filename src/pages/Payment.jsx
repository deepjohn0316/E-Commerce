import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Payment.css';

const Payment = () => {
  const [paymentMethod, setPaymentMethod] = useState('Card');
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    // In a real app, you would handle the payment processing here
    navigate('/order-summary');
  };

  return (
    <div className="payment-container">
      <h1>Choose a payment method</h1>
      <div className="payment-options">
        <div className="payment-option">
          <input
            type="radio"
            id="card"
            name="paymentMethod"
            value="Card"
            checked={paymentMethod === 'Card'}
            onChange={() => setPaymentMethod('Card')}
          />
          <label htmlFor="card">Credit/Debit Card</label>
        </div>
        <div className="payment-option">
          <input
            type="radio"
            id="upi"
            name="paymentMethod"
            value="UPI"
            checked={paymentMethod === 'UPI'}
            onChange={() => setPaymentMethod('UPI')}
          />
          <label htmlFor="upi">UPI</label>
        </div>
        <div className="payment-option">
          <input
            type="radio"
            id="netbanking"
            name="paymentMethod"
            value="NetBanking"
            checked={paymentMethod === 'NetBanking'}
            onChange={() => setPaymentMethod('NetBanking')}
          />
          <label htmlFor="netbanking">Net Banking</label>
        </div>
        <div className="payment-option">
          <input
            type="radio"
            id="cod"
            name="paymentMethod"
            value="COD"
            checked={paymentMethod === 'COD'}
            onChange={() => setPaymentMethod('COD')}
          />
          <label htmlFor="cod">Cash on Delivery</label>
        </div>
      </div>

      {paymentMethod === 'Card' && (
        <form className="card-details-form" onSubmit={submitHandler}>
          <input type="text" placeholder="Card Number" required />
          <input type="text" placeholder="Name on Card" required />
          <div className="expiry-cvv">
            <input type="text" placeholder="Expiry Date (MM/YY)" required />
            <input type="text" placeholder="CVV" required />
          </div>
          <button type="submit" className="btn-pay">Pay Now</button>
        </form>
      )}

      {paymentMethod === 'UPI' && (
        <form className="upi-details-form" onSubmit={submitHandler}>
          <input type="text" placeholder="Enter UPI ID" required />
          <button type="submit" className="btn-pay">Pay Now</button>
        </form>
      )}

      {paymentMethod === 'NetBanking' && (
        <div className="netbanking-details">
          <p>Please select your bank:</p>
          <select>
            <option>State Bank of India</option>
            <option>HDFC Bank</option>
            <option>ICICI Bank</option>
            <option>Axis Bank</option>
            <option>Kotak Mahindra Bank</option>
          </select>
          <button onClick={submitHandler} className="btn-pay">Pay Now</button>
        </div>
      )}

      {paymentMethod === 'COD' && (
        <div className="cod-details">
          <p>You can pay in cash at the time of delivery.</p>
          <button onClick={submitHandler} className="btn-pay">Place Order</button>
        </div>
      )}
    </div>
  );
};

export default Payment;
