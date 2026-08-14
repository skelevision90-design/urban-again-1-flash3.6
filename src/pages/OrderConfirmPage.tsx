import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle2, Package, Truck, Calendar, Printer, ArrowRight, ShieldCheck, Leaf } from 'lucide-react';

export const OrderConfirmPage: React.FC = () => {
  const location = useLocation();
  const orderDetails = location.state?.orderDetails || {
    fullName: 'Parent',
    address: 'Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    paymentMethod: 'UPI'
  };
  const orderTotal = location.state?.orderTotal || 599;

  const orderId = location.state?.orderId || `UV-${Math.floor(100000 + Math.random() * 900000)}`;
  const estimatedDelivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  });

  return (
    <main className="min-h-screen bg-[var(--cream)] py-12 lg:py-20">
      <div className="container mx-auto max-w-3xl">
        
        {/* Success Card with Brand Monogram & Leaf Shield */}
        <div className="bg-white rounded-3xl border border-[var(--ink)]/10 p-8 sm:p-12 shadow-xl relative overflow-hidden text-center">
          
          {/* Top Decorative Monogram Stamp */}
          <div className="mx-auto w-20 h-20 rounded-full bg-[var(--cream)] border-2 border-[var(--leaf)]/40 flex items-center justify-center mb-6 shadow-sm overflow-hidden p-3">
            <img
              src="/assets/logo.png"
              alt="Urban Vital Logo"
              width={56}
              height={56}
              className="w-full h-full object-contain"
            />
          </div>

          <span className="eyebrow-label text-[var(--berry)] mb-1 inline-block">Order Confirmed</span>
          <h1 className="font-headline text-3xl sm:text-4xl text-[var(--ink)] mt-1 mb-2">
            Welcome to the Urban Vital Family
          </h1>
          <p className="text-sm text-secondary max-w-lg mx-auto">
            Thank you, <strong>{orderDetails.fullName}</strong>. We have received your order and our certified packaging team is preparing your 100% natural multivitamin pouches!
          </p>

          {/* Order ID & Estimated Delivery Strip */}
          <div className="my-8 p-6 rounded-2xl bg-[var(--cream)] border border-[var(--ink)]/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-tertiary block">Order Number</span>
              <strong className="text-base font-headline text-[var(--ink)]">#{orderId}</strong>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-tertiary block">Estimated Delivery</span>
              <strong className="text-base font-bold text-[var(--berry)] flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[var(--berry)]" /> {estimatedDelivery}
              </strong>
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-tertiary block">Total Paid</span>
              <strong className="text-base font-bold text-[var(--ink)] tabular-nums">₹{orderTotal}</strong>
            </div>
          </div>

          {/* Shipment Tracker Steps */}
          <div className="my-8 pt-6 border-t border-[var(--ink)]/10 text-left">
            <h3 className="font-headline text-sm text-[var(--ink)] mb-4">Shipment Progress</h3>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-3 rounded-xl bg-[var(--ink)] text-white font-bold flex flex-col items-center gap-1 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-[var(--leaf)]" /> Order Placed
              </div>
              <div className="p-3 rounded-xl bg-[var(--cream)] text-secondary font-semibold flex flex-col items-center gap-1 border border-[var(--ink)]/10">
                <Package className="w-4 h-4 text-[var(--berry)]" /> Packing at Lab
              </div>
              <div className="p-3 rounded-xl bg-[var(--cream)] text-tertiary font-medium flex flex-col items-center gap-1 border border-[var(--ink)]/10">
                <Truck className="w-4 h-4 text-tertiary" /> Out for Delivery
              </div>
            </div>
          </div>

          {/* Delivery Address Summary */}
          <div className="p-4 rounded-xl border border-[var(--ink)]/10 bg-[var(--cream)] text-left text-xs text-secondary mb-8">
            <strong className="block font-bold text-[var(--ink)] mb-1">Delivering To:</strong>
            <p>{orderDetails.fullName}, {orderDetails.address}, {orderDetails.city} - {orderDetails.pincode}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => window.print()}
              className="border-2 border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white font-bold px-6 py-3 rounded-xl text-sm transition-all flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto"
            >
              <Printer className="w-4 h-4" /> Print Receipt
            </button>

            <Link
              to="/shop"
              className="bg-[var(--berry)] hover:bg-[var(--berry)]/90 text-white font-bold px-8 py-3.5 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>

      </div>
    </main>
  );
};

