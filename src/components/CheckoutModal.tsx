/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, CreditCard, ShieldCheck, MapPin, CheckCircle, ArrowRight, ArrowLeft, Gift } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onClearCart: () => void;
}

export default function CheckoutModal({ isOpen, onClose, cart, onClearCart }: CheckoutModalProps) {
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
  const [shippingForm, setShippingForm] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zip: '',
    country: 'United States',
    phone: '',
    giftWrap: false,
  });

  const [paymentForm, setPaymentForm] = useState({
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const total = subtotal; // Assume promo calculations are finalized

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tempErrors: Record<string, string> = {};
    if (!shippingForm.firstName.trim()) tempErrors.firstName = 'First Name is required.';
    if (!shippingForm.lastName.trim()) tempErrors.lastName = 'Last Name is required.';
    if (!shippingForm.address.trim()) tempErrors.address = 'Address is required.';
    if (!shippingForm.city.trim()) tempErrors.city = 'City is required.';
    if (!shippingForm.zip.trim()) tempErrors.zip = 'Postal code is required.';
    if (!shippingForm.phone.trim()) tempErrors.phone = 'Phone number is required.';
    
    setErrors(tempErrors);
    if (Object.keys(tempErrors).length === 0) {
      setStep(2);
    }
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // format as xxxx xxxx xxxx xxxx
    const v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setPaymentForm({ ...paymentForm, cardNumber: parts.join(' ') });
    } else {
      setPaymentForm({ ...paymentForm, cardNumber: v });
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // format as MM/YY
    const v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      setPaymentForm({ ...paymentForm, expiry: `${v.substring(0, 2)}/${v.substring(2, 4)}` });
    } else {
      setPaymentForm({ ...paymentForm, expiry: v });
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tempErrors: Record<string, string> = {};
    if (!paymentForm.cardName.trim()) tempErrors.cardName = 'Cardholder Name is required.';
    if (paymentForm.cardNumber.replace(/\s+/g, '').length < 16) {
      tempErrors.cardNumber = 'Provide a valid 16-digit card number.';
    }
    if (!paymentForm.expiry.includes('/')) {
      tempErrors.expiry = 'Provide card expiry MM/YY.';
    }
    if (paymentForm.cvv.length < 3) {
      tempErrors.cvv = 'Provide valid security code (CVV).';
    }

    setErrors(tempErrors);
    if (Object.keys(tempErrors).length === 0) {
      setIsProcessing(true);
      // Simulate high secure server processing
      setTimeout(() => {
        setIsProcessing(false);
        setStep(3);
        onClearCart();
      }, 2500);
    }
  };

  const handleClose = () => {
    setStep(1);
    setShippingForm({
      firstName: '',
      lastName: '',
      address: '',
      city: '',
      zip: '',
      country: 'United States',
      phone: '',
      giftWrap: false,
    });
    setPaymentForm({
      cardName: '',
      cardNumber: '',
      expiry: '',
      cvv: '',
    });
    setErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="relative w-full max-w-4xl bg-[#090909]/95 border border-gold/30 text-white shadow-2xl overflow-hidden max-h-[92vh] flex flex-col backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex h-20 items-center justify-between border-b border-white/5 px-6 sm:px-8 shrink-0">
              <div className="flex items-center space-x-2.5">
                <Lock className="h-4.5 w-4.5 text-gold" />
                <span className="font-serif text-sm uppercase tracking-[0.15em] text-zinc-100 font-medium">
                  Pradeep Jewellers Encrypted Checkout
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <span className="hidden sm:inline-block text-[10px] text-zinc-500 font-sans uppercase tracking-[0.15em]">
                  AES-256 Bit SSL Standard
                </span>
                <button
                  id="close-checkout-modal-btn"
                  onClick={handleClose}
                  className="p-1.5 text-zinc-400 hover:text-gold transition-colors cursor-pointer"
                  aria-label="Cancel Checkout"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Stepper Progress Bar */}
            {step < 3 && (
              <div className="bg-black/40 border-b border-white/5 py-3 px-8 flex justify-center space-x-8 text-[10px] font-sans uppercase tracking-[0.15em] text-zinc-500 font-medium select-none shrink-0">
                <span className={`flex items-center gap-1.5 ${step >= 1 ? 'text-gold font-bold' : ''}`}>
                  <span className="flex h-4.5 w-4.5 items-center justify-center border border-gold/30 bg-gold/5 text-[9px]">1</span>
                  Delivery Registry
                </span>
                <span className="text-zinc-800">|</span>
                <span className={`flex items-center gap-1.5 ${step >= 2 ? 'text-gold font-bold' : ''}`}>
                  <span className="flex h-4.5 w-4.5 items-center justify-center border border-gold/30 bg-gold/5 text-[9px]">2</span>
                  Secure Bank Vault
                </span>
              </div>
            )}

            {/* Main content body */}
            <div className="overflow-y-auto no-scrollbar flex-1 p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Form Panel */}
                <div className="lg:col-span-7">
                  
                  {/* STEP 1: SHIPPING REGISTRY */}
                  {step === 1 && (
                    <form onSubmit={handleShippingSubmit} className="space-y-5">
                      <h4 className="font-serif text-lg font-light tracking-wide text-white mb-4 uppercase">
                        I. Shipping Destination
                      </h4>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[9px] uppercase tracking-[0.12em] text-zinc-400 font-sans block mb-1.5">First Name</label>
                          <input
                            id="ship-firstname"
                            type="text"
                            placeholder="Arthur"
                            value={shippingForm.firstName}
                            onChange={(e) => setShippingForm({ ...shippingForm, firstName: e.target.value })}
                            className={`w-full border py-2 px-3 text-xs font-sans bg-black/60 text-white placeholder-zinc-600 focus:border-gold focus:outline-none ${
                              errors.firstName ? 'border-red-500/40' : 'border-gold/25'
                            }`}
                          />
                        </div>
                        <div>
                          <label className="text-[9px] uppercase tracking-[0.12em] text-zinc-400 font-sans block mb-1.5">Last Name</label>
                          <input
                            id="ship-lastname"
                            type="text"
                            placeholder="Wellesley"
                            value={shippingForm.lastName}
                            onChange={(e) => setShippingForm({ ...shippingForm, lastName: e.target.value })}
                            className={`w-full border py-2 px-3 text-xs font-sans bg-black/60 text-white placeholder-zinc-600 focus:border-gold focus:outline-none ${
                              errors.lastName ? 'border-red-500/40' : 'border-gold/25'
                            }`}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[9px] uppercase tracking-[0.12em] text-zinc-400 font-sans block mb-1.5">Street Address</label>
                        <input
                          id="ship-address"
                          type="text"
                          placeholder="84 Piccadilly, Mayfair"
                          value={shippingForm.address}
                          onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                          className={`w-full border py-2 px-3 text-xs font-sans bg-black/60 text-white placeholder-zinc-600 focus:border-gold focus:outline-none ${
                            errors.address ? 'border-red-500/40' : 'border-gold/25'
                          }`}
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-2">
                          <label className="text-[9px] uppercase tracking-[0.12em] text-zinc-400 font-sans block mb-1.5">City</label>
                          <input
                            id="ship-city"
                            type="text"
                            placeholder="London"
                            value={shippingForm.city}
                            onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                            className={`w-full border py-2 px-3 text-xs font-sans bg-black/60 text-white placeholder-zinc-600 focus:border-gold focus:outline-none ${
                              errors.city ? 'border-red-500/40' : 'border-gold/25'
                            }`}
                          />
                        </div>
                        <div>
                          <label className="text-[9px] uppercase tracking-[0.12em] text-zinc-400 font-sans block mb-1.5">Postal Code</label>
                          <input
                            id="ship-zip"
                            type="text"
                            placeholder="W1J 8HN"
                            value={shippingForm.zip}
                            onChange={(e) => setShippingForm({ ...shippingForm, zip: e.target.value })}
                            className={`w-full border py-2 px-3 text-xs font-sans bg-black/60 text-white placeholder-zinc-600 focus:border-gold focus:outline-none ${
                              errors.zip ? 'border-red-500/40' : 'border-gold/25'
                            }`}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[9px] uppercase tracking-[0.12em] text-zinc-400 font-sans block mb-1.5">Country</label>
                          <select
                            id="ship-country"
                            value={shippingForm.country}
                            onChange={(e) => setShippingForm({ ...shippingForm, country: e.target.value })}
                            className="w-full border border-gold/25 bg-black/60 py-2 px-3 text-xs font-sans text-zinc-200 focus:border-gold focus:outline-none"
                          >
                            <option value="United States">United States</option>
                            <option value="United Kingdom">United Kingdom</option>
                            <option value="France">France</option>
                            <option value="Switzerland">Switzerland</option>
                            <option value="United Arab Emirates">United Arab Emirates</option>
                            <option value="Japan">Japan</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[9px] uppercase tracking-[0.12em] text-zinc-400 font-sans block mb-1.5">Phone (Signature Verification)</label>
                          <input
                            id="ship-phone"
                            type="tel"
                            placeholder="+44 20 7493 8000"
                            value={shippingForm.phone}
                            onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                            className={`w-full border py-2 px-3 text-xs font-sans bg-black/60 text-white placeholder-zinc-600 focus:border-gold focus:outline-none ${
                              errors.phone ? 'border-red-500/40' : 'border-gold/25'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Gift wrapping option */}
                      <div className="border border-white/5 bg-black/40 p-3 flex items-center space-x-3 mt-4">
                        <input
                          id="gift-wrap-check"
                          type="checkbox"
                          checked={shippingForm.giftWrap}
                          onChange={(e) => setShippingForm({ ...shippingForm, giftWrap: e.target.checked })}
                          className="h-4 w-4 border-white/20 text-gold focus:ring-0 cursor-pointer animate-none"
                        />
                        <div className="flex items-center space-x-2">
                          <Gift className="h-4 w-4 text-gold shrink-0" />
                          <div className="text-[10px] font-sans">
                            <span className="block text-white font-medium">Bespoke Gift Registry Seal (Complimentary)</span>
                            <span className="text-zinc-500">Includes handcrafted gold calligraphy note and premium red lacquer wrapping wax.</span>
                          </div>
                        </div>
                      </div>

                      {/* Submit */}
                      <div className="pt-4">
                        <button
                          id="checkout-shipping-next"
                          type="submit"
                          className="w-full bg-gold py-3 text-xs font-bold uppercase tracking-[0.15em] text-black hover:bg-gold-400 transition-all flex items-center justify-center space-x-2 cursor-pointer"
                        >
                          <span>Proceed to Secure Vault</span>
                          <ArrowRight className="h-4.5 w-4.5" />
                        </button>
                      </div>
                    </form>
                  )}

                  {/* STEP 2: SECURE CREDIT CARD VAULT */}
                  {step === 2 && (
                    <form onSubmit={handlePaymentSubmit} className="space-y-5">
                      <h4 className="font-serif text-lg font-light tracking-wide text-white mb-4 uppercase">
                        II. Vault Encryption Terminal
                      </h4>

                      {/* Realistic Credit Card Visual UI */}
                      <div className="bg-gradient-to-tr from-black to-[#111] p-6 border border-gold/30 shadow-xl relative overflow-hidden mb-6">
                        <div className="absolute top-0 right-0 h-32 w-32 bg-gold/5 blur-3xl" />
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[8px] font-sans tracking-[0.2em] text-gold uppercase block">Pradeep Jewellers Private Label</span>
                            <span className="font-serif text-sm font-semibold tracking-wide text-white">CHAMBRÉ D'OR</span>
                          </div>
                          <CreditCard className="h-7 w-7 text-gold" />
                        </div>
                        <div className="mt-8">
                          <span className="font-sans text-[10px] text-zinc-500 tracking-wider block uppercase mb-1">Card Number</span>
                          <p className="font-mono text-lg text-gold tracking-widest">
                            {paymentForm.cardNumber || '•••• •••• •••• ••••'}
                          </p>
                        </div>
                        <div className="mt-6 flex justify-between items-end">
                          <div>
                            <span className="font-sans text-[8px] text-zinc-500 block uppercase">Cardholder</span>
                            <p className="font-sans text-xs tracking-wider uppercase text-white font-medium truncate max-w-[180px]">
                              {paymentForm.cardName || 'YOUR FULL NAME'}
                            </p>
                          </div>
                          <div>
                            <span className="font-sans text-[8px] text-zinc-500 block uppercase">Expiry</span>
                            <p className="font-mono text-xs text-white">
                              {paymentForm.expiry || 'MM/YY'}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Card fields */}
                      <div className="space-y-4">
                        <div>
                          <label className="text-[9px] uppercase tracking-[0.12em] text-zinc-400 font-sans block mb-1.5">Cardholder Full Name</label>
                          <input
                            id="pay-cardname"
                            type="text"
                            placeholder="Arthur Wellesley"
                            value={paymentForm.cardName}
                            onChange={(e) => setPaymentForm({ ...paymentForm, cardName: e.target.value })}
                            className={`w-full border py-2 px-3 text-xs font-sans bg-black/60 text-white placeholder-zinc-600 focus:border-gold focus:outline-none ${
                              errors.cardName ? 'border-red-500/40' : 'border-gold/25'
                            }`}
                          />
                        </div>

                        <div>
                          <label className="text-[9px] uppercase tracking-[0.12em] text-zinc-400 font-sans block mb-1.5">Card Number</label>
                          <input
                            id="pay-cardnumber"
                            type="text"
                            placeholder="4000 1234 5678 9010"
                            maxLength={19}
                            value={paymentForm.cardNumber}
                            onChange={handleCardNumberChange}
                            className={`w-full border py-2 px-3 text-xs font-sans bg-black/60 text-white placeholder-zinc-600 focus:border-gold focus:outline-none ${
                              errors.cardNumber ? 'border-red-500/40' : 'border-gold/25'
                            }`}
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="text-[9px] uppercase tracking-[0.12em] text-zinc-400 font-sans block mb-1.5">Expiration Date</label>
                            <input
                              id="pay-expiry"
                              type="text"
                              placeholder="MM/YY"
                              maxLength={5}
                              value={paymentForm.expiry}
                              onChange={handleExpiryChange}
                              className={`w-full border py-2 px-3 text-xs font-sans bg-black/60 text-white placeholder-zinc-600 focus:border-gold focus:outline-none ${
                                errors.expiry ? 'border-red-500/40' : 'border-gold/25'
                              }`}
                            />
                          </div>
                          <div>
                            <label className="text-[9px] uppercase tracking-[0.12em] text-zinc-400 font-sans block mb-1.5">Security Code (CVV)</label>
                            <input
                              id="pay-cvv"
                              type="password"
                              placeholder="•••"
                              maxLength={4}
                              value={paymentForm.cvv}
                              onChange={(e) => setPaymentForm({ ...paymentForm, cvv: e.target.value.replace(/[^0-9]/gi, '') })}
                              className={`w-full border py-2 px-3 text-xs font-sans bg-black/60 text-white placeholder-zinc-600 focus:border-gold focus:outline-none ${
                                errors.cvv ? 'border-red-500/40' : 'border-gold/25'
                              }`}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Encrypted trust symbols */}
                      <div className="border-t border-white/5 pt-4 flex justify-between items-center text-[10px] text-zinc-500 font-sans">
                        <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                          <ShieldCheck className="h-4 w-4 shrink-0" />
                          Vault Encryption Live
                        </span>
                        <span>PCI-DSS Compliant v4.0</span>
                      </div>

                      {/* Action buttons */}
                      <div className="pt-4 flex gap-4">
                        <button
                          id="checkout-pay-prev"
                          type="button"
                          onClick={() => setStep(1)}
                          className="border border-white/10 px-4 text-xs font-semibold uppercase tracking-wider text-gold hover:border-gold hover:text-white transition-all flex items-center space-x-1.5 cursor-pointer bg-transparent"
                        >
                          <ArrowLeft className="h-4.5 w-4.5" />
                          <span>Back</span>
                        </button>
                        <button
                          id="checkout-pay-submit"
                          type="submit"
                          disabled={isProcessing}
                          className="flex-1 bg-gold py-3 text-xs font-bold uppercase tracking-[0.15em] text-black hover:bg-gold-400 transition-all flex items-center justify-center space-x-2 disabled:opacity-80 disabled:cursor-not-allowed cursor-pointer"
                        >
                          <span>{isProcessing ? 'Verifying Safe Deposit...' : `Authorise Allocation ($${total.toLocaleString()})`}</span>
                        </button>
                      </div>
                    </form>
                  )}

                  {/* STEP 3: TRANSACTION SUCCESS & EMBOSSED RECEIPT */}
                  {step === 3 && (
                    <div className="text-center py-8 space-y-6 max-w-md mx-auto">
                      <div className="mx-auto bg-gold/10 border border-gold/40 p-4 w-16 h-16 flex items-center justify-center">
                        <CheckCircle className="h-8 w-8 text-gold" />
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-serif text-2xl font-light text-white tracking-[0.15em] uppercase">
                          Transaction Completed
                        </h4>
                        <p className="text-[10px] tracking-[0.3em] text-gold uppercase font-sans">
                          Aquisition Code: ATHJ-X{(Math.random() * 90000 + 10000).toFixed(0)}
                        </p>
                      </div>

                      <p className="text-xs text-zinc-300 leading-relaxed font-sans font-light">
                        Congratulations, <strong className="text-gold">{shippingForm.firstName}</strong>. Your premium acquisition is authorized. The vault custodians are packaging your diamond treasures with GIA credentials and certification seals.
                      </p>

                      <div className="border border-white/5 bg-black/40 p-4 text-left space-y-3.5 font-sans">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-gold" />
                          <span className="text-[10px] text-gold uppercase tracking-[0.15em] font-semibold">Insured Delivery Log</span>
                        </div>
                        <div className="text-[9.5px] text-zinc-400 space-y-2 leading-relaxed">
                          <p>
                            <strong>Recipient:</strong> {shippingForm.firstName} {shippingForm.lastName}
                          </p>
                          <p>
                            <strong>Transit:</strong> {shippingForm.address}, {shippingForm.city}, {shippingForm.zip}, {shippingForm.country}
                          </p>
                          <p>
                            <strong>Courier:</strong> Brinks Luxury Courier (Signature Required).
                          </p>
                          <p>
                            <strong>Gift Wraps:</strong> {shippingForm.giftWrap ? 'Bespoke red wax lacquer wrapping included.' : 'Standard luxurious leather case.'}
                          </p>
                        </div>
                      </div>

                      <button
                        id="checkout-dismiss-btn"
                        onClick={handleClose}
                        className="border border-gold/30 hover:border-gold px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-gold transition-all cursor-pointer bg-transparent hover:bg-gold hover:text-black"
                      >
                        Return to Salon
                      </button>
                    </div>
                  )}

                </div>

                {/* Right Acquisitions Order Summary (Visible for step 1 & 2) */}
                {step < 3 && (
                  <div className="lg:col-span-5 border border-white/5 bg-black/40 p-5 sm:p-6 self-start space-y-5">
                    <h5 className="font-serif text-sm font-semibold tracking-[0.15em] uppercase text-gold border-b border-white/5 pb-2">
                      Acquisitions Registry
                    </h5>

                    {/* Scrollable list of items */}
                    <div className="max-h-[220px] overflow-y-auto no-scrollbar space-y-4">
                      {cart.map((item) => (
                        <div key={item.id} className="flex gap-3 items-center justify-between text-xs font-sans">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 shrink-0 overflow-hidden bg-black border border-white/10">
                              <img src={item.product.images[0]} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-zinc-100 font-medium truncate max-w-[120px] sm:max-w-[160px]">{item.product.name}</p>
                              <p className="text-[9px] text-zinc-500">Qty: {item.quantity} • {item.selectedPurity}</p>
                            </div>
                          </div>
                          <span className="text-gold">${(item.product.price * item.quantity).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>

                    {/* Cost ledger */}
                    <div className="border-t border-white/5 pt-4 space-y-2 text-[11px] font-sans text-zinc-400">
                      <div className="flex justify-between">
                        <span>Items Subtotal</span>
                        <span className="text-white">${subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Armored Vault Transport</span>
                        <span className="text-gold uppercase font-semibold">Complimentary</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Lloyd's In-Transit Insurance</span>
                        <span className="text-gold uppercase font-semibold">Fully Insured</span>
                      </div>
                      <div className="border-t border-white/5 pt-3 flex justify-between text-xs font-semibold">
                        <span className="font-serif uppercase text-white font-medium tracking-[0.15em]">Total Value</span>
                        <span className="font-serif text-sm text-gold font-bold">${total.toLocaleString()} USD</span>
                      </div>
                    </div>

                    {/* Guarantee Seal */}
                    <div className="border border-white/5 bg-black/20 p-3.5 space-y-2 text-center">
                      <ShieldCheck className="h-5 w-5 text-gold mx-auto" />
                      <p className="text-[9px] text-zinc-500 font-sans leading-relaxed">
                        Every gem includes GIA Certification documents and a unique microscopic laser registry inscription ID.
                      </p>
                    </div>
                  </div>
                )}

              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
