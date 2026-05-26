import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCabinStore } from '../../store/cabinStore';
import { cabins } from '../../data/cabins';
import PrimaryButton from '../ui/PrimaryButton';
import GoldDivider from '../ui/GoldDivider';

export default function CabinBookingForm() {
  const selectedCabinId = useCabinStore((s) => s.selectedCabinId);
  const selectedCabinName = useCabinStore((s) => s.selectedCabinName);
  const selectedCabin = cabins.find((c) => c.id === selectedCabinId);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    guests: '2',
    date: '',
    timeSlot: 'Dinner 7–11 PM',
    occasion: 'Family Gathering',
    requests: '',
  });
  const [error, setError] = useState('');
  const [toast, setToast] = useState(false);

  useEffect(() => {
    if (selectedCabin && parseInt(formData.guests, 10) > selectedCabin.capacity) {
      setFormData((p) => ({ ...p, guests: String(selectedCabin.capacity) }));
    }
  }, [selectedCabinId, selectedCabin, formData.guests]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedCabinId) {
      setError('Select a cabin from the map or cards above.');
      return;
    }
    if (!formData.name.trim() || !formData.phone.trim() || !formData.date) {
      setError('Please fill name, phone, and date.');
      return;
    }

    const text = `Hi Taj Dabar! Cabin reservation:
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email || '—'}
Cabin: ${selectedCabinName}
Date: ${formData.date}
Time: ${formData.timeSlot}
Guests: ${formData.guests}
Occasion: ${formData.occasion}
Requests: ${formData.requests || '—'}`;

    window.open(`https://wa.me/919999999999?text=${encodeURIComponent(text)}`, '_blank');
    setToast(true);
    setTimeout(() => setToast(false), 5000);
  };

  const today = new Date().toISOString().split('T')[0];
  const maxG = selectedCabin?.capacity || 6;

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 max-w-6xl mx-auto">
        <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-6">
          <h2 className="font-royal italic text-4xl text-ivory">Reserve Your Cabin</h2>
          <GoldDivider className="!justify-start !mb-6" />

          {['name', 'phone', 'email'].map((field) => (
            <div key={field}>
              <label className="font-clean text-[10px] text-gold-deep tracking-widest uppercase block mb-1">
                {field === 'name' ? 'Full Name' : field === 'phone' ? 'Phone Number' : 'Email Address'}
              </label>
              <input
                type={field === 'email' ? 'email' : field === 'phone' ? 'tel' : 'text'}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                className="luxury-input"
              />
            </div>
          ))}

          <div>
            <label className="font-clean text-[10px] text-gold-deep tracking-widest uppercase block mb-1">
              Select Cabin
            </label>
            <select
              name="cabin"
              value={selectedCabinId || ''}
              onChange={(e) => {
                const c = cabins.find((x) => x.id === Number(e.target.value));
                if (c) useCabinStore.getState().setSelectedCabin(c.id, c.name);
              }}
              className="luxury-input"
            >
              <option value="">Choose a cabin…</option>
              {cabins.map((c) => (
                <option key={c.id} value={c.id} className="bg-walnut">
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="font-clean text-[10px] text-gold-deep tracking-widest uppercase block mb-1">
                Number of Guests
              </label>
              <select name="guests" value={formData.guests} onChange={handleChange} className="luxury-input">
                {Array.from({ length: maxG }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n} className="bg-walnut">
                    {n}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-clean text-[10px] text-gold-deep tracking-widest uppercase block mb-1">
                Date
              </label>
              <input type="date" name="date" min={today} value={formData.date} onChange={handleChange} className="luxury-input" />
            </div>
          </div>

          <div>
            <label className="font-clean text-[10px] text-gold-deep tracking-widest uppercase block mb-1">
              Time Slot
            </label>
            <select name="timeSlot" value={formData.timeSlot} onChange={handleChange} className="luxury-input">
              <option className="bg-walnut">Lunch 12–3 PM</option>
              <option className="bg-walnut">Evening 5–7 PM</option>
              <option className="bg-walnut">Dinner 7–11 PM</option>
            </select>
          </div>

          <div>
            <label className="font-clean text-[10px] text-gold-deep tracking-widest uppercase block mb-1">
              Occasion
            </label>
            <select name="occasion" value={formData.occasion} onChange={handleChange} className="luxury-input">
              {['Birthday', 'Anniversary', 'Family Gathering', 'Date Night', 'Business Lunch', 'Other'].map((o) => (
                <option key={o} className="bg-walnut">
                  {o}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-clean text-[10px] text-gold-deep tracking-widest uppercase block mb-1">
              Special Requests
            </label>
            <textarea
              name="requests"
              rows={4}
              value={formData.requests}
              onChange={handleChange}
              className="luxury-input resize-none"
            />
          </div>

          {error && <p className="text-nonveg text-sm">{error}</p>}

          <PrimaryButton type="submit" className="w-full flex justify-center">
            Reserve My Cabin
          </PrimaryButton>
          <p className="font-clean text-xs text-smoke text-center">
            Cabin bookings require ₹500 advance (adjustable against bill). Cancellation free up to 4 hours before.
          </p>
        </form>

        <aside className="lg:col-span-2 lg:sticky lg:top-28 h-fit">
          {selectedCabin ? (
            <div className="bg-walnut border border-gold-true/20 rounded-sm overflow-hidden shadow-card">
              <img src={selectedCabin.image} alt={selectedCabin.name} className="w-full h-[200px] object-cover" loading="lazy" />
              <div className="p-6">
                <h3 className="font-royal italic text-2xl text-ivory">{selectedCabin.name}</h3>
                <p className="font-clean text-sm text-smoke mt-2">Seats up to {selectedCabin.capacity} guests</p>
                <p className="font-clean text-sm text-smoke mt-3 leading-relaxed">{selectedCabin.description}</p>
                <a
                  href="https://wa.me/919999999999?text=Hi!%20I%20need%20help%20booking%20a%20cabin%20at%20Taj%20Dabar."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-veg font-clean text-sm mt-4 hover:underline"
                >
                  💬 Need help? Chat on WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <div className="bg-walnut border border-gold-true/20 rounded-sm p-8 text-center">
              <p className="font-clean text-smoke italic text-sm">Select a cabin from the map above</p>
            </div>
          )}
        </aside>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-8 right-8 z-[200] bg-walnut border border-gold-true/50 rounded-sm px-6 py-4 shadow-gold font-clean text-sm text-ivory max-w-sm"
          >
            🙏 Your cabin is reserved. We&apos;ll WhatsApp you within 30 minutes.
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
