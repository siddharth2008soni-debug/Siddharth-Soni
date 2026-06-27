/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, User, Mail, Phone, Gem, Check, GlassWater } from 'lucide-react';
import { Appointment } from '../types';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AppointmentModal({ isOpen, onClose }: AppointmentModalProps) {
  const [formData, setFormData] = useState<Appointment>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '11:00 AM',
    consultationType: 'Bespoke Engagement ring Design',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const consultationOptions = [
    'Bespoke Engagement ring Design',
    'Private Diamond Collection Viewing',
    'Bridal & Wedding Suite Consultation',
    'Custom Jewelry Restoration / Care',
    'Heirloom Valuation & Appraisal',
  ];

  const timeSlots = [
    '10:00 AM',
    '11:30 AM',
    '1:00 PM',
    '3:00 PM',
    '4:30 PM',
    '6:00 PM',
  ];

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Full Name is required.';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email Address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email Address is invalid.';
    }
    if (!formData.phone.trim()) tempErrors.phone = 'Contact number is required.';
    if (!formData.date) tempErrors.date = 'Appointment date is required.';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // Real flow simulation
      setIsSubmitted(true);
    }
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '11:00 AM',
      consultationType: 'Bespoke Engagement ring Design',
      notes: '',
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
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="relative w-full max-w-2xl bg-[#090909]/95 border border-gold/30 text-white shadow-2xl overflow-hidden max-h-[90vh] flex flex-col backdrop-blur-2xl"
          >
            {/* Header / Title */}
            <div className="flex h-20 items-center justify-between border-b border-white/5 px-6 sm:px-8 shrink-0">
              <div className="flex items-center space-x-2">
                <Gem className="h-5 w-5 text-gold" />
                <h3 className="font-serif text-lg uppercase tracking-[0.15em] text-white">
                  Private Salon Booking
                </h3>
              </div>
              <button
                id="close-appointment-modal-btn"
                onClick={handleClose}
                className="p-1.5 text-zinc-400 hover:text-gold transition-colors cursor-pointer"
                aria-label="Close booking"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Salon Form Area */}
            <div className="overflow-y-auto no-scrollbar flex-1 p-6 sm:p-8">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Explanatory introduction */}
                  <div className="text-center max-w-md mx-auto mb-6">
                    <p className="font-serif text-lg text-gold font-light mb-1">
                      Begin Your Luxury Experience
                    </p>
                    <p className="text-[11px] text-zinc-400 leading-relaxed font-sans">
                      Schedule a private salon viewing. Enjoy dedicated 1-on-1 consultations with our senior GIA-certified gemologists, complete with champagne refreshments.
                    </p>
                  </div>

                  {/* Consultation Type Selector */}
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.15em] text-zinc-400 font-sans block mb-2 font-semibold">
                      Consultation Purpose
                    </label>
                    <select
                      id="appointment-type"
                      value={formData.consultationType}
                      onChange={(e) => setFormData({ ...formData, consultationType: e.target.value })}
                      className="w-full border border-gold/25 bg-black/60 py-3 px-4 text-xs font-sans text-zinc-200 tracking-wider focus:border-gold focus:outline-none"
                    >
                      {consultationOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-black text-zinc-200">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date & Time Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.15em] text-zinc-400 font-sans block mb-2 font-semibold">
                        Preferred Date
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-3.5 h-4 w-4 text-gold/50" />
                        <input
                          id="appointment-date"
                          type="date"
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className={`w-full border py-2.5 pl-11 pr-4 text-xs font-sans bg-black/60 text-white focus:border-gold focus:outline-none ${
                            errors.date ? 'border-red-500/50' : 'border-gold/25'
                          }`}
                        />
                      </div>
                      {errors.date && <p className="text-[10px] text-red-400 mt-1 font-sans">{errors.date}</p>}
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-[0.15em] text-zinc-400 font-sans block mb-2 font-semibold">
                        Preferred Time Slot
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3.5 top-3.5 h-4 w-4 text-gold/50" />
                        <select
                          id="appointment-time"
                          value={formData.time}
                          onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                          className="w-full border border-gold/25 bg-black/60 py-2.5 pl-11 pr-4 text-xs font-sans text-white focus:border-gold focus:outline-none"
                        >
                          {timeSlots.map((time) => (
                            <option key={time} value={time} className="bg-black text-zinc-200">
                              {time}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Personal Info fields */}
                  <div className="space-y-4 pt-2">
                    <span className="text-[10px] uppercase tracking-[0.15em] text-gold font-sans block font-semibold border-b border-white/5 pb-1.5">
                      Personal Confidential Registry
                    </span>

                    {/* Name */}
                    <div>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3.5 h-4 w-4 text-gold/50" />
                        <input
                          id="appointment-name"
                          type="text"
                          placeholder="Your Full Name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`w-full border py-2.5 pl-11 pr-4 text-xs font-sans bg-black/60 text-white placeholder-zinc-500 focus:border-gold focus:outline-none ${
                            errors.name ? 'border-red-500/50' : 'border-gold/25'
                          }`}
                        />
                      </div>
                      {errors.name && <p className="text-[10px] text-red-400 mt-1 font-sans">{errors.name}</p>}
                    </div>

                    {/* Email and Phone Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Email */}
                      <div>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-gold/50" />
                          <input
                            id="appointment-email"
                            type="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className={`w-full border py-2.5 pl-11 pr-4 text-xs font-sans bg-black/60 text-white placeholder-zinc-500 focus:border-gold focus:outline-none ${
                              errors.email ? 'border-red-500/50' : 'border-gold/25'
                            }`}
                          />
                        </div>
                        {errors.email && <p className="text-[10px] text-red-400 mt-1 font-sans">{errors.email}</p>}
                      </div>

                      {/* Phone */}
                      <div>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-gold/50" />
                          <input
                            id="appointment-phone"
                            type="tel"
                            placeholder="Direct Contact Number"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className={`w-full border py-2.5 pl-11 pr-4 text-xs font-sans bg-black/60 text-white placeholder-zinc-500 focus:border-gold focus:outline-none ${
                              errors.phone ? 'border-red-500/50' : 'border-gold/25'
                            }`}
                          />
                        </div>
                        {errors.phone && <p className="text-[10px] text-red-400 mt-1 font-sans">{errors.phone}</p>}
                      </div>
                    </div>

                    {/* Notes */}
                    <div>
                      <textarea
                        id="appointment-notes"
                        placeholder="Please elaborate on any design elements, diamond specifications, or size requirements you would like to prepare beforehand (Optional)"
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        rows={3}
                        className="w-full border border-gold/25 bg-black/60 py-2.5 px-4 text-xs font-sans text-white placeholder-zinc-600 focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Submission Buttons */}
                  <div className="pt-4">
                    <button
                      id="appointment-submit-btn"
                      type="submit"
                      className="w-full bg-gold py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-black hover:bg-gold-400 transition-all cursor-pointer"
                    >
                      Book Your Luxury Experience
                    </button>
                    <span className="block mt-3 text-center text-[9px] text-zinc-500 font-sans tracking-wide">
                      By booking, you agree to our confidential secure treatment of private salon visitors.
                    </span>
                  </div>
                </form>
              ) : (
                /* Beautiful confirmation card representing maximum luxury feel */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 px-4 text-center max-w-md mx-auto space-y-6"
                >
                  <div className="mx-auto bg-gold/10 border border-gold/40 p-4 w-16 h-16 flex items-center justify-center">
                    <Check className="h-8 w-8 text-gold" />
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-serif text-2xl font-light text-white tracking-[0.15em] uppercase">
                      Reservation Confirmed
                    </h4>
                    <p className="text-[10px] tracking-[0.3em] text-gold uppercase font-sans">
                      Salon Pass ID: ATHJ-{(Math.random() * 10000).toFixed(0)}
                    </p>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed font-sans font-light">
                    Your exclusive salon registry is confirmed for <strong className="text-gold">{formData.date}</strong> at <strong className="text-gold">{formData.time}</strong>. An email dossier containing appointment credentials, parking code instructions, and personal gemologist introductions has been dispatched.
                  </p>

                  <div className="border border-white/5 bg-black/40 p-4 text-left space-y-3">
                    <div className="flex items-center space-x-2">
                      <GlassWater className="h-4 w-4 text-gold" />
                      <span className="text-[10px] text-gold uppercase tracking-[0.15em] font-sans font-medium">Salon Inclusions</span>
                    </div>
                    <ul className="text-[9px] text-zinc-400 space-y-1.5 font-sans pl-1.5 list-disc list-inside">
                      <li>One-on-one consulting in private secure display vault.</li>
                      <li>Curated showcase of flawless GIA colorless diamonds.</li>
                      <li>Complimentary champagne, fine teas, and gourmet treats.</li>
                      <li>Bespoke customized sizing & initial conceptual sketches.</li>
                    </ul>
                  </div>

                  <button
                    id="appointment-dismiss-btn"
                    onClick={handleClose}
                    className="border border-gold/30 hover:border-gold px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-gold transition-all cursor-pointer bg-transparent hover:bg-gold hover:text-black"
                  >
                    Return to Pradeep Jewellers
                  </button>
                </motion.div>
              )}
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
