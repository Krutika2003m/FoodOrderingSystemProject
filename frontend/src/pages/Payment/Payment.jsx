import React from 'react'
import './Payment.css'

const Payment = () => {
  return (

    <div className='payment-page'>

      <h1>❤️ Payment</h1>

      <div className="payment-container">

        <div className="payment-left">

          <h2>Order Summary</h2>

          <div className="payment-item">
            <p>Clover Salad x 1</p>
            <span>₹120</span>
          </div>

          <div className="payment-item">
            <p>Chicken Sandwich x 2</p>
            <span>₹240</span>
          </div>

          <div className="payment-item">
            <p>Delivery Charges</p>
            <span>₹20</span>
          </div>

          <hr />

          <h3>Total : ₹380</h3>

        </div>

        <div className="payment-right">

          <h2>Pay with Card</h2>

          <input type="email" placeholder='Email Address' />

          <input type="text" placeholder='Card Number' />

          <div className="card-details">

            <input type="text" placeholder='MM / YY' />

            <input type="text" placeholder='CVC' />

          </div>

          <input type="text" placeholder='Card Holder Name' />

          <select>
            <option>India</option>
            <option>USA</option>
            <option>Sri Lanka</option>
          </select>

          <div className="payment-method">

            <label>
              <input type="radio" name="payment" />
              Cash on Delivery
            </label>

            <label>
              <input type="radio" name="payment" />
              UPI Payment
            </label>

            <label>
              <input type="radio" name="payment" />
              Credit / Debit Card
            </label>

          </div>

          <button className='pay-btn'>
            Pay Now
          </button>

        </div>

      </div>

    </div>
  )
}

export default Payment