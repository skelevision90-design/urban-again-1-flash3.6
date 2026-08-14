import React, { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShieldCheck, Lock, Check, AlertCircle, CreditCard, Smartphone, Truck, Leaf, Droplet, ArrowLeft, ShoppingBag, MapPin, Phone } from 'lucide-react';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  deliveryOption: 'standard' | 'express';
  paymentMethod: 'upi' | 'card' | 'cod';
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
}

interface FormErrors {
  [key: string]: string;
}

export const CheckoutPage: React.FC = () => {
  const { cart, total, subtotal, shippingFee, clearCart } = useCart();
  const navigate = useNavigate();

  const [activeStep, setActiveStep] = useState<1 | 2 | 3>(1);

  const [form, setForm] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'Maharashtra',
    pincode: '',
    deliveryOption: 'standard',
    paymentMethod: 'upi',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState<string | null>(null);

  // Field refs for auto-focusing the first invalid field on failed submit
  const fieldRefs = {
    fullName: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    phone: useRef<HTMLInputElement>(null),
    address: useRef<HTMLInputElement>(null),
    city: useRef<HTMLInputElement>(null),
    pincode: useRef<HTMLInputElement>(null),
    cardNumber: useRef<HTMLInputElement>(null),
    cardExpiry: useRef<HTMLInputElement>(null),
    cardCvc: useRef<HTMLInputElement>(null)
  };

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'fullName':
        return value.trim().length < 2 ? 'Enter your full legal name' : '';
      case 'email':
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Enter a valid email address' : '';
      case 'phone':
        return !/^[6-9]\d{9}$/.test(value.trim()) ? 'Enter a valid 10-digit mobile number' : '';
      case 'address':
        return value.trim().length < 5 ? 'Enter complete street address' : '';
      case 'city':
        return value.trim().length < 2 ? 'Enter city name' : '';
      case 'pincode':
        return !/^\d{6}$/.test(value.trim()) ? 'Enter a valid 6-digit Indian PIN code' : '';
      case 'cardNumber':
        if (form.paymentMethod === 'card') {
          return value.replace(/\s/g, '').length < 16 ? 'Enter a valid 16-digit card number' : '';
        }
        return '';
      case 'cardExpiry':
        if (form.paymentMethod === 'card') {
          return !/^\d{2}\/\d{2}$/.test(value.trim()) ? 'Enter expiration MM/YY' : '';
        }
        return '';
      case 'cardCvc':
        if (form.paymentMethod === 'card') {
          return !/^\d{3,4}$/.test(value.trim()) ? 'Enter 3 or 4 digit CVC' : '';
        }
        return '';
      default:
        return '';
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const err = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: err }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    let { name, value } = e.target;

    // Auto-formatting for Card details
    if (name === 'cardNumber') {
      value = value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
    } else if (name === 'cardExpiry') {
      value = value.replace(/\D/g, '');
      if (value.length >= 2) {
        value = value.slice(0, 2) + '/' + value.slice(2, 4);
      }
      value = value.slice(0, 5);
    } else if (name === 'cardCvc') {
      value = value.replace(/\D/g, '').slice(0, 4);
    }

    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleStepSubmit = (targetStep: 1 | 2 | 3) => {
    const newErrors: FormErrors = {};
    let fieldsToValidate: string[] = [];

    if (activeStep === 1) {
      fieldsToValidate = ['fullName', 'email', 'phone', 'address', 'city', 'pincode'];
    } else if (activeStep === 2) {
      fieldsToValidate = [];
    } else if (activeStep === 3) {
      fieldsToValidate = form.paymentMethod === 'card' ? ['cardNumber', 'cardExpiry', 'cardCvc'] : [];
    }

    fieldsToValidate.forEach(key => {
      const val = form[key as keyof FormData] as string;
      const err = validateField(key, val);
      if (err) newErrors[key] = err;
    });

    setErrors(newErrors);

    const firstInvalidKey = Object.keys(newErrors)[0] as keyof typeof fieldRefs;
    if (firstInvalidKey && fieldRefs[firstInvalidKey]?.current) {
      fieldRefs[firstInvalidKey].current?.focus();
      return;
    }

    setActiveStep(targetStep);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: FormErrors = {};
    const allFields = ['fullName', 'email', 'phone', 'address', 'city', 'pincode'];
    if (form.paymentMethod === 'card') {
      allFields.push('cardNumber', 'cardExpiry', 'cardCvc');
    }

    allFields.forEach(key => {
      const val = form[key as keyof FormData] as string;
      const err = validateField(key, val);
      if (err) newErrors[key] = err;
    });

    setErrors(newErrors);

    const firstInvalidKey = Object.keys(newErrors)[0] as keyof typeof fieldRefs;
    if (firstInvalidKey && fieldRefs[firstInvalidKey]?.current) {
      fieldRefs[firstInvalidKey].current?.focus();
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const generatedOrderNumber = `UV-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderComplete(generatedOrderNumber);
      clearCart();
    }, 1200);
  };

  // Final Order Success Screen View
  if (orderComplete) {
    return (
      <main className="min-h-screen bg-[var(--cream)] py-16">
        <div className="container mx-auto max-w-xl text-center">
          <div className="bg-white rounded-3xl p-10 border border-[var(--ink)]/10 shadow-xl relative overflow-hidden">
            
            {/* Leaf Burst Animation Accent */}
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-emerald-700" />
            </div>

            <span className="eyebrow-label text-[var(--berry)] mb-1 inline-block">Order Confirmed</span>
            <h1 className="font-headline text-3xl text-[var(--ink)] mb-2">Thank You, {form.fullName}!</h1>
            <p className="text-sm text-secondary mb-6">
              Your order <strong className="text-[var(--ink)]">#{orderComplete}</strong> has been placed successfully. A confirmation email has been sent to <strong>{form.email}</strong>.
            </p>

            <div className="bg-[var(--cream)] p-4 rounded-2xl border border-[var(--ink)]/10 text-left text-xs text-secondary space-y-2 mb-8">
              <p className="font-bold text-[var(--ink)]">Delivery Summary</p>
              <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" /> {form.address}, {form.city}, {form.state} - {form.pincode}</p>
              <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" /> {form.phone}</p>
              <p className="flex items-center gap-1.5"><CreditCard className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" /> Payment via {form.paymentMethod.toUpperCase()}</p>
            </div>

            <Link
              to="/shop"
              className="bg-[var(--berry)] hover:bg-[var(--berry)]/90 text-white font-bold text-sm px-8 py-3.5 rounded-xl shadow-md inline-flex items-center gap-2 min-h-[44px]"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[var(--cream)] py-16 flex items-center justify-center">
        <div className="text-center p-8 bg-white rounded-3xl border border-[var(--ink)]/10 max-w-md shadow-md">
          <ShoppingBag className="w-12 h-12 text-[var(--berry)] mx-auto mb-4" />
          <h1 className="font-headline text-xl text-[var(--ink)] mb-2">No Items in Cart to Checkout</h1>
          <p className="text-xs text-secondary mb-6">Please add a multivitamin powder to your cart before proceeding.</p>
          <button onClick={() => navigate('/shop')} className="bg-[var(--berry)] text-white px-6 py-3 rounded-xl text-xs font-bold min-h-[44px]">
            Return to Shop
          </button>
        </div>
      </main>
    );
  }

  const deliveryFee = form.deliveryOption === 'express' ? 99 : shippingFee;
  const finalPayableTotal = subtotal + deliveryFee - (subtotal > 999 ? 0 : 0);

  return (
    <main className="min-h-screen bg-[var(--cream)] py-12">
      <div className="container mx-auto max-w-5xl">
        
        {/* Header & Escape Link Back to Cart */}
        <div className="mb-8 flex items-center justify-between">
          <Link to="/cart" className="text-xs font-bold text-secondary hover:text-primary flex items-center gap-1.5 min-h-[44px]">
            <ArrowLeft className="w-4 h-4" /> Return to Cart
          </Link>
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--ink)]">
            <Lock className="w-4 h-4 text-emerald-700" />
            <span>256-Bit Encrypted Checkout</span>
          </div>
        </div>

        {/* Step Indicator */}
        <nav aria-label="Checkout Progress" className="mb-8 bg-white p-4 rounded-2xl border border-[var(--ink)]/10 shadow-xs">
          <ol className="flex items-center justify-between text-xs font-bold text-secondary max-w-2xl mx-auto">
            
            <li className="flex items-center gap-2">
              <button
                onClick={() => setActiveStep(1)}
                aria-current={activeStep === 1 ? 'step' : undefined}
                className={`flex items-center gap-2 ${activeStep >= 1 ? 'text-[var(--berry)] font-bold' : 'text-tertiary'}`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${activeStep >= 1 ? 'bg-[var(--berry)] text-white' : 'bg-gray-200'}`}>1</span>
                <span>Information</span>
              </button>
            </li>

            <span className="text-tertiary">•</span>

            <li className="flex items-center gap-2">
              <button
                onClick={() => handleStepSubmit(2)}
                aria-current={activeStep === 2 ? 'step' : undefined}
                className={`flex items-center gap-2 ${activeStep >= 2 ? 'text-[var(--berry)] font-bold' : 'text-tertiary'}`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${activeStep >= 2 ? 'bg-[var(--berry)] text-white' : 'bg-gray-200'}`}>2</span>
                <span>Delivery</span>
              </button>
            </li>

            <span className="text-tertiary">•</span>

            <li className="flex items-center gap-2">
              <button
                onClick={() => handleStepSubmit(3)}
                aria-current={activeStep === 3 ? 'step' : undefined}
                className={`flex items-center gap-2 ${activeStep >= 3 ? 'text-[var(--berry)] font-bold' : 'text-tertiary'}`}
              >
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${activeStep === 3 ? 'bg-[var(--berry)] text-white' : 'bg-gray-200'}`}>3</span>
                <span>Payment</span>
              </button>
            </li>

          </ol>
        </nav>

        <form onSubmit={handleFinalSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Form Fields Container */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Information Form */}
            <div className={`bg-white p-6 sm:p-8 rounded-3xl border border-[var(--ink)]/10 shadow-sm space-y-6 ${activeStep !== 1 ? 'hidden lg:block opacity-75' : ''}`}>
              <h2 className="font-headline text-lg text-[var(--ink)] pb-3 border-b border-[var(--ink)]/10 flex items-center justify-between">
                <span>1. Contact & Shipping Address</span>
                {activeStep > 1 && <span className="text-xs text-emerald-700 font-bold">✓ Saved</span>}
              </h2>

              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-1">
                  Full Name *
                </label>
                <input
                  ref={fieldRefs.fullName}
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="e.g. Priya Sharma"
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none ${
                    errors.fullName ? 'border-red-500 bg-red-50' : 'border-[var(--ink)]/20 focus:border-[var(--berry)]'
                  }`}
                />
                {errors.fullName && (
                  <p className="text-xs text-red-600 font-semibold mt-1 flex items-center gap-1" role="alert">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
                  </p>
                )}
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-1">
                    Email Address *
                  </label>
                  <input
                    ref={fieldRefs.email}
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="parent@example.com"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none ${
                      errors.email ? 'border-red-500 bg-red-50' : 'border-[var(--ink)]/20 focus:border-[var(--berry)]'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 font-semibold mt-1" role="alert">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-1">
                    Mobile Number *
                  </label>
                  <input
                    ref={fieldRefs.phone}
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={10}
                    value={form.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="10-digit mobile number"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none ${
                      errors.phone ? 'border-red-500 bg-red-50' : 'border-[var(--ink)]/20 focus:border-[var(--berry)]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 font-semibold mt-1" role="alert">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Street Address */}
              <div>
                <label htmlFor="address" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-1">
                  Street Address / House No. *
                </label>
                <input
                  ref={fieldRefs.address}
                  id="address"
                  name="address"
                  type="text"
                  autoComplete="address-line1"
                  value={form.address}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Flat, House no., Building, Apartment"
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none ${
                    errors.address ? 'border-red-500 bg-red-50' : 'border-[var(--ink)]/20 focus:border-[var(--berry)]'
                  }`}
                />
                {errors.address && (
                  <p className="text-xs text-red-600 font-semibold mt-1" role="alert">{errors.address}</p>
                )}
              </div>

              {/* City & PIN Code */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="city" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-1">
                    City *
                  </label>
                  <input
                    ref={fieldRefs.city}
                    id="city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    value={form.city}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="e.g. Mumbai"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none ${
                      errors.city ? 'border-red-500 bg-red-50' : 'border-[var(--ink)]/20 focus:border-[var(--berry)]'
                    }`}
                  />
                  {errors.city && (
                    <p className="text-xs text-red-600 font-semibold mt-1" role="alert">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="pincode" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-1">
                    6-Digit PIN Code *
                  </label>
                  <input
                    ref={fieldRefs.pincode}
                    id="pincode"
                    name="pincode"
                    type="text"
                    inputMode="numeric"
                    autoComplete="postal-code"
                    maxLength={6}
                    value={form.pincode}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="e.g. 400001"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none ${
                      errors.pincode ? 'border-red-500 bg-red-50' : 'border-[var(--ink)]/20 focus:border-[var(--berry)]'
                    }`}
                  />
                  {errors.pincode && (
                    <p className="text-xs text-red-600 font-semibold mt-1" role="alert">{errors.pincode}</p>
                  )}
                </div>
              </div>

              {activeStep === 1 && (
                <button
                  type="button"
                  onClick={() => handleStepSubmit(2)}
                  className="w-full bg-[var(--ink)] text-white font-bold py-3.5 rounded-xl text-sm min-h-[44px] hover:bg-black/90 transition-colors"
                >
                  Continue to Delivery Step
                </button>
              )}
            </div>

            {/* Step 2: Delivery Option Radio Cards */}
            <div className={`bg-white p-6 sm:p-8 rounded-3xl border border-[var(--ink)]/10 shadow-sm space-y-4 ${activeStep !== 2 ? 'hidden lg:block opacity-75' : ''}`}>
              <h2 className="font-headline text-lg text-[var(--ink)] pb-3 border-b border-[var(--ink)]/10">
                2. Delivery Method
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className={`p-4 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${form.deliveryOption === 'standard' ? 'border-2 border-[var(--berry)] bg-[var(--cream)]' : 'border-[var(--ink)]/10'}`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="deliveryOption"
                      value="standard"
                      checked={form.deliveryOption === 'standard'}
                      onChange={handleChange}
                      className="w-4 h-4 text-[var(--berry)]"
                    />
                    <div>
                      <strong className="block text-sm text-[var(--ink)]">Standard Delivery</strong>
                      <span className="text-xs text-secondary">3 - 5 business days</span>
                    </div>
                  </div>
                  <span className="font-bold text-xs text-emerald-700">FREE</span>
                </label>

                <label className={`p-4 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${form.deliveryOption === 'express' ? 'border-2 border-[var(--berry)] bg-[var(--cream)]' : 'border-[var(--ink)]/10'}`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="deliveryOption"
                      value="express"
                      checked={form.deliveryOption === 'express'}
                      onChange={handleChange}
                      className="w-4 h-4 text-[var(--berry)]"
                    />
                    <div>
                      <strong className="block text-sm text-[var(--ink)]">Express Air Delivery</strong>
                      <span className="text-xs text-secondary">1 - 2 business days</span>
                    </div>
                  </div>
                  <span className="font-bold text-xs text-[var(--ink)]">₹99</span>
                </label>
              </div>

              {activeStep === 2 && (
                <button
                  type="button"
                  onClick={() => handleStepSubmit(3)}
                  className="w-full bg-[var(--ink)] text-white font-bold py-3.5 rounded-xl text-sm min-h-[44px] hover:bg-black/90 transition-colors mt-4"
                >
                  Continue to Payment Step
                </button>
              )}
            </div>

            {/* Step 3: Encrypted Payment Options */}
            <div className={`bg-white p-6 sm:p-8 rounded-3xl border border-[var(--ink)]/10 shadow-sm space-y-6 ${activeStep !== 3 ? 'hidden lg:block opacity-75' : ''}`}>
              <h2 className="font-headline text-lg text-[var(--ink)] pb-3 border-b border-[var(--ink)]/10">
                3. Payment Details
              </h2>

              <div className="p-3 bg-white/80 rounded-xl border border-[var(--ink)]/10 flex items-center gap-2 text-xs text-secondary mb-4">
                <Lock className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Payments are encrypted — card details never touch our servers.</span>
              </div>

              <div className="space-y-3">
                <label className={`p-4 rounded-2xl border cursor-pointer flex items-center gap-3 transition-all ${form.paymentMethod === 'upi' ? 'border-2 border-[var(--berry)] bg-[var(--cream)]' : 'border-[var(--ink)]/10'}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={form.paymentMethod === 'upi'}
                    onChange={handleChange}
                    className="w-4 h-4 text-[var(--berry)]"
                  />
                  <Smartphone className="w-5 h-5 text-[var(--berry)]" />
                  <div>
                    <strong className="block text-sm text-[var(--ink)]">UPI Instant (GPay / PhonePe / Paytm)</strong>
                    <span className="text-xs text-secondary">Zero extra transaction fee</span>
                  </div>
                </label>

                <label className={`p-4 rounded-2xl border cursor-pointer flex flex-col transition-all ${form.paymentMethod === 'card' ? 'border-2 border-[var(--berry)] bg-[var(--cream)]' : 'border-[var(--ink)]/10'}`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={form.paymentMethod === 'card'}
                      onChange={handleChange}
                      className="w-4 h-4 text-[var(--berry)]"
                    />
                    <CreditCard className="w-5 h-5 text-[var(--berry)]" />
                    <div>
                      <strong className="block text-sm text-[var(--ink)]">Credit or Debit Card</strong>
                      <span className="text-xs text-secondary">Visa, Mastercard, RuPay</span>
                    </div>
                  </div>

                  {form.paymentMethod === 'card' && (
                    <div className="mt-4 pt-4 border-t border-[var(--ink)]/10 space-y-3 w-full">
                      <div>
                        <label htmlFor="cardNumber" className="block text-[11px] font-bold uppercase tracking-wider text-secondary mb-1">
                          Card Number
                        </label>
                        <input
                          ref={fieldRefs.cardNumber}
                          id="cardNumber"
                          name="cardNumber"
                          type="text"
                          inputMode="numeric"
                          value={form.cardNumber}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="4532 •••• •••• 8901"
                          className="w-full px-3 py-2 border border-[var(--ink)]/20 rounded-xl text-xs"
                        />
                        {errors.cardNumber && <p className="text-[11px] text-red-600 font-semibold mt-1">{errors.cardNumber}</p>}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="cardExpiry" className="block text-[11px] font-bold uppercase tracking-wider text-secondary mb-1">
                            Expiry (MM/YY)
                          </label>
                          <input
                            ref={fieldRefs.cardExpiry}
                            id="cardExpiry"
                            name="cardExpiry"
                            type="text"
                            inputMode="numeric"
                            value={form.cardExpiry}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="08/28"
                            className="w-full px-3 py-2 border border-[var(--ink)]/20 rounded-xl text-xs"
                          />
                          {errors.cardExpiry && <p className="text-[11px] text-red-600 font-semibold mt-1">{errors.cardExpiry}</p>}
                        </div>
                        <div>
                          <label htmlFor="cardCvc" className="block text-[11px] font-bold uppercase tracking-wider text-secondary mb-1">
                            CVC / CVV
                          </label>
                          <input
                            ref={fieldRefs.cardCvc}
                            id="cardCvc"
                            name="cardCvc"
                            type="text"
                            inputMode="numeric"
                            value={form.cardCvc}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="123"
                            className="w-full px-3 py-2 border border-[var(--ink)]/20 rounded-xl text-xs"
                          />
                          {errors.cardCvc && <p className="text-[11px] text-red-600 font-semibold mt-1">{errors.cardCvc}</p>}
                        </div>
                      </div>
                    </div>
                  )}
                </label>

                <label className={`p-4 rounded-2xl border cursor-pointer flex items-center gap-3 transition-all ${form.paymentMethod === 'cod' ? 'border-2 border-[var(--berry)] bg-[var(--cream)]' : 'border-[var(--ink)]/10'}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={form.paymentMethod === 'cod'}
                    onChange={handleChange}
                    className="w-4 h-4 text-[var(--berry)]"
                  />
                  <Truck className="w-5 h-5 text-[var(--berry)]" />
                  <div>
                    <strong className="block text-sm text-[var(--ink)]">Cash on Delivery (COD)</strong>
                    <span className="text-xs text-secondary">Pay cash upon delivery at your doorstep</span>
                  </div>
                </label>
              </div>

            </div>

          </div>

          {/* Sticky Order Summary Column */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-[var(--ink)]/10 shadow-lg space-y-6 sticky top-28">
            <div className="flex items-center justify-between pb-4 border-b border-[var(--ink)]/10">
              <h2 className="font-headline text-xl text-[var(--ink)]">
                Order Summary
              </h2>
              <Link to="/cart" className="text-xs font-bold text-[var(--berry)] hover:underline">
                Edit Cart
              </Link>
            </div>

            {/* Cart Thumbnails */}
            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product.id} className="flex items-center justify-between text-xs py-1.5 border-b border-[var(--ink)]/5">
                  <div className="flex items-center gap-3">
                    <img src={item.product.image} alt={item.product.line} width={40} height={40} className="w-10 h-10 object-contain bg-[var(--cream)] rounded-lg p-1" />
                    <div>
                      <span className="font-bold text-[var(--ink)] block">{item.product.line} ({item.product.flavour})</span>
                      <span className="text-tertiary">Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <span className="font-bold text-[var(--ink)] tabular-nums">
                    ₹{item.product.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm text-secondary pt-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-[var(--ink)] tabular-nums">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-[var(--ink)] pt-4 border-t border-[var(--ink)]/10 font-headline">
                <span>Total</span>
                <span className="text-[var(--berry)] tabular-nums">₹{finalPayableTotal}</span>
              </div>
            </div>

            {/* Place Order CTA Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[var(--berry)] hover:bg-[var(--berry)]/90 text-white font-bold py-4 rounded-xl text-base shadow-lg transition-all flex items-center justify-center gap-2 min-h-[48px] focus-visible:outline-none active:scale-98"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Check className="w-5 h-5" /> Place Order — ₹{finalPayableTotal}
                </>
              )}
            </button>
          </div>

        </form>

        {/* Repeat 3-claim ribbon for trust near bottom */}
        <section className="claim-ribbon-dark py-6 mt-16 rounded-2xl">
          <div className="flex flex-col md:flex-row items-center justify-around gap-6 text-center text-xs">
            <span className="inline-flex items-center gap-2 text-white font-semibold">
              <Leaf className="w-4 h-4 text-[var(--leaf)]" /> 100% Natural Ingredients
            </span>
            <span className="inline-flex items-center gap-2 text-white font-semibold">
              <ShieldCheck className="w-4 h-4 text-[var(--berry)]" /> No Preservatives or Chemicals
            </span>
            <span className="inline-flex items-center gap-2 text-white font-semibold">
              <Droplet className="w-4 h-4 text-[var(--gold)]" /> Mixes with Water or Milk
            </span>
          </div>
        </section>

      </div>
    </main>
  );
};

