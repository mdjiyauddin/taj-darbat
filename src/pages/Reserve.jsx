import React, { useState, useEffect } from 'react';
import GoldDivider from '../components/ui/GoldDivider';
import SectionLabel from '../components/ui/SectionLabel';
import PrimaryButton from '../components/ui/PrimaryButton';
import GhostButton from '../components/ui/GhostButton';
import * as images from '../utils/imageUrls';

export default function Reserve() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    timeSlot: 'Dinner Slot 1 (06:00 PM - 08:30 PM)',
    guests: '2',
    zone: 'Central Walnut Hall (Family Seating)',
    kidsChair: false,
    specialRequests: ''
  });
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    document.title = "Taj Dabar — Reserve a Table";
    const metaDesc = document.querySelector('meta[name="description"]');
    const contentText = "Reserve a table at Taj Dabar, Azamgarh. Select your seating zone, including family booths near the kids zone or the central corridor, and send a direct WhatsApp booking request.";
    
    if (metaDesc) {
      metaDesc.setAttribute("content", contentText);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!formData.phone.trim()) {
      setError('Please enter your phone number.');
      return;
    }
    if (!formData.date) {
      setError('Please select a date.');
      return;
    }

    // Build WhatsApp message
    const text = `Hi Taj Dabar! I'd like to reserve a table:
  
Name: ${formData.name}
Phone: ${formData.phone}
Date: ${formData.date}
Time Slot: ${formData.timeSlot}
Guests: ${formData.guests} Guests
Seating Zone: ${formData.zone}
Need Kids High Chair: ${formData.kidsChair ? 'Yes' : 'No'}
Special Request: ${formData.specialRequests || 'None'}`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/919999999999?text=${encodedText}`;

    window.open(whatsappUrl, '_blank');
    setIsSuccess(true);
    setError('');
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      date: '',
      timeSlot: 'Dinner Slot 1 (06:00 PM - 08:30 PM)',
      guests: '2',
      zone: 'Central Walnut Hall (Family Seating)',
      kidsChair: false,
      specialRequests: ''
    });
    setIsSuccess(false);
  };

  const todayDateStr = new Date().toISOString().split('T')[0];

  return (
    <div className="bg-obsidian min-h-screen text-cream relative z-10 pt-20">
      
      {/* Page Header */}
      <section className="bg-mahogany py-32 text-center relative overflow-hidden border-b border-gold-true/10">
        <div className="absolute inset-0 noise-overlay opacity-30 pointer-events-none" />
        
        <div className="relative z-10 px-6">
          <h1 className="font-accent text-5xl md:text-6xl text-gold-true tracking-widest select-text">
            RESERVE A TABLE
          </h1>
          <p className="font-royal italic text-xl md:text-2xl text-cream mt-4 select-text">
            Azamgarh's premier fine-dining experience awaits you.
          </p>
          <GoldDivider className="!mt-8" />
        </div>
      </section>

      {/* Booking Form Layout */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Panel: Form (col-span-7) */}
          <div className="lg:col-span-7 bg-walnut border border-gold-true/20 p-8 rounded-sm shadow-card select-none">
            {isSuccess ? (
              <div className="text-center py-10 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-gold-true/20 border border-gold-true flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl text-gold-bright">✓</span>
                </div>
                <h3 className="font-royal italic text-3xl text-ivory select-text">
                  Table Request Forwarded!
                </h3>
                <p className="font-clean text-sm text-smoke mt-3 leading-relaxed max-w-md mx-auto select-text">
                  Your details have been successfully prepared and opened in WhatsApp. Please click send in WhatsApp to submit the reservation request to our desk. We will confirm your table shortly.
                </p>
                <div className="mt-8 border-t border-gold-true/10 pt-6 text-left max-w-xs mx-auto text-xs space-y-2 select-text">
                  <p><span className="text-gold-true uppercase font-medium">Zone:</span> {formData.zone}</p>
                  <p><span className="text-gold-true uppercase font-medium">Date:</span> {formData.date}</p>
                  <p><span className="text-gold-true uppercase font-medium">Time:</span> {formData.timeSlot}</p>
                  <p><span className="text-gold-true uppercase font-medium">Guests:</span> {formData.guests} Guests</p>
                </div>
                <button
                  onClick={handleReset}
                  className="mt-8 text-gold-true hover:text-gold-bright font-clean text-xs uppercase tracking-widest border-b border-gold-true hover:border-gold-bright pb-1 focus:outline-none"
                >
                  Make Another Reservation
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <SectionLabel text="GENERAL RESERVATIONS" />
                <h2 className="font-royal italic text-2xl text-ivory mb-6">
                  Book Your Seating Zone
                </h2>

                {/* Name */}
                <div>
                  <label htmlFor="reserve-name-input" className="font-clean text-[10px] text-gold-deep tracking-widest uppercase block mb-1">
                    Your Name
                  </label>
                  <input
                    id="reserve-name-input"
                    type="text"
                    name="name"
                    placeholder="e.g., Pooja Sen"
                    value={formData.name}
                    onChange={handleChange}
                    className="luxury-input"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="reserve-phone-input" className="font-clean text-[10px] text-gold-deep tracking-widest uppercase block mb-1">
                    Phone Number
                  </label>
                  <input
                    id="reserve-phone-input"
                    type="tel"
                    name="phone"
                    placeholder="e.g., +91 99999 99999"
                    value={formData.phone}
                    onChange={handleChange}
                    className="luxury-input"
                    required
                  />
                </div>

                {/* Grid Date & Guests */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Date */}
                  <div>
                    <label htmlFor="reserve-date-input" className="font-clean text-[10px] text-gold-deep tracking-widest uppercase block mb-1">
                      Date
                    </label>
                    <input
                      id="reserve-date-input"
                      type="date"
                      name="date"
                      min={todayDateStr}
                      value={formData.date}
                      onChange={handleChange}
                      className="luxury-input"
                      required
                    />
                  </div>

                  {/* Guests */}
                  <div>
                    <label htmlFor="reserve-guests-input" className="font-clean text-[10px] text-gold-deep tracking-widest uppercase block mb-1">
                      Guests
                    </label>
                    <select
                      id="reserve-guests-input"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="luxury-input"
                    >
                      {[...Array(19)].map((_, i) => (
                        <option key={i} value={i + 1} className="bg-walnut text-ivory">
                          {i + 1} {i + 1 === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                      <option value="20+" className="bg-walnut text-ivory">
                        20+ Guests (Grand Feast)
                      </option>
                    </select>
                  </div>

                </div>

                {/* Grid Seating Zone & Time Slot */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Zone */}
                  <div>
                    <label htmlFor="reserve-zone-input" className="font-clean text-[10px] text-gold-deep tracking-widest uppercase block mb-1">
                      Seating Zone
                    </label>
                    <select
                      id="reserve-zone-input"
                      name="zone"
                      value={formData.zone}
                      onChange={handleChange}
                      className="luxury-input"
                    >
                      <option value="Central Walnut Hall (Family Seating)" className="bg-walnut text-ivory">
                        Central Walnut Hall (Family booths)
                      </option>
                      <option value="Amber Corridor (Cozy niches)" className="bg-walnut text-ivory">
                        Amber Corridor (Cozy niches)
                      </option>
                      <option value="Near Kids Play Area" className="bg-walnut text-ivory">
                        Near Kids Play Area
                      </option>
                      <option value="Outer Wooden Deck" className="bg-walnut text-ivory">
                        Outer Wooden Deck
                      </option>
                    </select>
                  </div>

                  {/* Time Slot */}
                  <div>
                    <label htmlFor="reserve-time-input" className="font-clean text-[10px] text-gold-deep tracking-widest uppercase block mb-1">
                      Time Slot
                    </label>
                    <select
                      id="reserve-time-input"
                      name="timeSlot"
                      value={formData.timeSlot}
                      onChange={handleChange}
                      className="luxury-input"
                    >
                      <option value="Afternoon Slot (12:00 PM - 03:00 PM)" className="bg-walnut text-ivory">
                        Lunch (12:00 PM - 03:00 PM)
                      </option>
                      <option value="Dinner Slot 1 (06:00 PM - 08:30 PM)" className="bg-walnut text-ivory">
                        Dinner 1 (06:00 PM - 08:30 PM)
                      </option>
                      <option value="Dinner Slot 2 (09:00 PM - 11:30 PM)" className="bg-walnut text-ivory">
                        Dinner 2 (09:00 PM - 11:30 PM)
                      </option>
                    </select>
                  </div>

                </div>

                {/* Checkbox for kids chair */}
                <div className="flex items-center gap-3 pt-2">
                  <input
                    id="kidsChairCheckbox"
                    type="checkbox"
                    name="kidsChair"
                    checked={formData.kidsChair}
                    onChange={handleChange}
                    className="w-4 h-4 accent-gold-true rounded border-gold-true/30 bg-transparent text-gold-true cursor-pointer"
                  />
                  <label htmlFor="kidsChairCheckbox" className="font-clean text-xs text-smoke cursor-pointer">
                    We require a kids high chair at our table.
                  </label>
                </div>

                {/* Special Request */}
                <div>
                  <label htmlFor="reserve-request-input" className="font-clean text-[10px] text-gold-deep tracking-widest uppercase block mb-1">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="reserve-request-input"
                    name="specialRequests"
                    rows="3"
                    placeholder="e.g., anniversary celebration details, allergies, seating preferences..."
                    value={formData.specialRequests}
                    onChange={handleChange}
                    className="luxury-input resize-none"
                  />
                </div>

                {/* Error */}
                {error && (
                  <p className="text-red-400 text-xs tracking-wider animate-pulse">
                    ✕ {error}
                  </p>
                )}

                {/* Submit */}
                <PrimaryButton type="submit" className="w-full text-center flex justify-center py-4">
                  Confirm Table Booking →
                </PrimaryButton>
              </form>
            )}
          </div>

          {/* Right Panel: Seating Policy & Image (col-span-5) */}
          <div className="lg:col-span-5 space-y-10">
            {/* Dining details list */}
            <div className="bg-walnut border border-gold-true/25 p-8 rounded-sm select-text">
              <h3 className="font-royal italic text-xl text-gold-bright mb-4">
                Dining Policy & Notes
              </h3>
              <ul className="space-y-4 font-clean text-xs text-smoke uppercase tracking-wider leading-relaxed">
                <li className="flex items-start gap-3">
                  <span>✦</span>
                  <span><strong>Grace Period:</strong> We hold reservations for a maximum of 15 minutes past the scheduled seating time.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span>✦</span>
                  <span><strong>Dress Code:</strong> Smart casuals are encouraged. Singlets and athletic sportswear are discouraged.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span>✦</span>
                  <span><strong>Kids Play Area:</strong> Supervised play zone is free of charge for dining families. Socks are required.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span>✦</span>
                  <span><strong>Valet Parking:</strong> Complimentary secure valet parking is available at the entrance gates.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span>✦</span>
                  <span><strong>Support Line:</strong> Dial +91 99999 99999 for bulk party bookings and corporate meetups.</span>
                </li>
              </ul>
            </div>

            {/* Photo frame */}
            <div className="relative max-w-[420px] w-full mx-auto">
              <div className="image-frame w-full h-[280px] overflow-hidden rounded-sm bg-walnut">
                <img
                  src={images.INTERIOR_3}
                  alt="Taj Dabar table reservation preview"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
