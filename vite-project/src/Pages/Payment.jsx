import React from "react";
import { useLocation } from "react-router-dom";
import CryptoJS from "crypto-js";
import { v4 as uuidv4 } from "uuid";

const Payment = () => {
  const location = useLocation();

  const amount = Number(
    location.state?.amount ?? location.state?.totalAmount ?? 100,
  );

  const taxAmount = 0;
  const serviceCharge = 0;
  const deliveryCharge = 0;

  const totalAmount = amount + taxAmount + serviceCharge + deliveryCharge;

  const transaction_uuid = uuidv4();

  const message = `total_amount=${totalAmount},transaction_uuid=${transaction_uuid},product_code=EPAYTEST`;

  const hash = CryptoJS.HmacSHA256(message, "8gBm/:&EnhH.1/q");

  const signature = CryptoJS.enc.Base64.stringify(hash);

  return (
    <div className="min-h-screen bg-[#FFF9F0] px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-[40px] bg-white shadow-2xl">
        {/* Top Section */}
        <div className="bg-[#60BB46] px-10 py-12 text-center text-white">
          <h1 className="text-4xl font-black md:text-5xl">eSewa Payment</h1>

          <p className="mt-3 text-lg text-white/80">
            Secure online payment gateway 💳
          </p>
        </div>

        {/* Content */}
        <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-2">
          {/* Left */}
          <div>
            <h2 className="mb-8 text-3xl font-black text-slate-900">
              Order Summary
            </h2>

            <div className="space-y-5">
              <div className="flex items-center justify-between rounded-2xl bg-[#FFF9F0] p-5">
                <span className="font-medium text-slate-500">Amount</span>

                <span className="text-xl font-bold text-slate-900">
                  Rs {amount}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-2xl bg-[#FFF9F0] p-5">
                <span className="font-medium text-slate-500">Tax Amount</span>

                <span className="text-xl font-bold text-slate-900">
                  Rs {taxAmount}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-2xl bg-[#FFF9F0] p-5">
                <span className="font-medium text-slate-500">
                  Service Charge
                </span>

                <span className="text-xl font-bold text-slate-900">
                  Rs {serviceCharge}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-2xl bg-[#FFF9F0] p-5">
                <span className="font-medium text-slate-500">
                  Delivery Charge
                </span>

                <span className="text-xl font-bold text-slate-900">
                  Rs {deliveryCharge}
                </span>
              </div>

              <div className="border-t pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-slate-900">
                    Total
                  </span>

                  <span className="text-4xl font-black text-[#0C6967]">
                    Rs {totalAmount}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div>
            <h2 className="mb-8 text-3xl font-black text-slate-900">
              Payment Details
            </h2>

            <form
              action="https://rc-epay.esewa.com.np/api/epay/main/v2/form"
              method="POST"
              className="space-y-5"
            >
              {/* Visible Inputs */}
              <div>
                <label className="mb-2 block font-bold text-slate-700">
                  Amount
                </label>

                <input
                  type="text"
                  value={amount}
                  readOnly
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block font-bold text-slate-700">
                  Transaction ID
                </label>

                <input
                  type="text"
                  value={transaction_uuid}
                  readOnly
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none"
                />
              </div>

              {/* Hidden Inputs */}
              <input
                type="hidden"
                id="amount"
                name="amount"
                defaultValue={amount}
                required
              />

              <input
                type="hidden"
                id="tax_amount"
                name="tax_amount"
                defaultValue={taxAmount}
                required
              />

              <input
                type="hidden"
                id="total_amount"
                name="total_amount"
                defaultValue={totalAmount}
                required
              />

              <input
                type="hidden"
                id="transaction_uuid"
                name="transaction_uuid"
                defaultValue={transaction_uuid}
                required
              />

              <input
                type="hidden"
                id="product_code"
                name="product_code"
                defaultValue="EPAYTEST"
                required
              />

              <input
                type="hidden"
                id="product_service_charge"
                name="product_service_charge"
                defaultValue={serviceCharge}
                required
              />

              <input
                type="hidden"
                id="product_delivery_charge"
                name="product_delivery_charge"
                defaultValue={deliveryCharge}
                required
              />

              <input
                type="hidden"
                id="success_url"
                name="success_url"
                defaultValue="http://localhost:5173/success"
                required
              />

              <input
                type="hidden"
                id="failure_url"
                name="failure_url"
                defaultValue="http://localhost:5173/failure"
                required
              />

              <input
                type="hidden"
                id="signed_field_names"
                name="signed_field_names"
                defaultValue="total_amount,transaction_uuid,product_code"
                required
              />

              <input
                type="hidden"
                id="signature"
                name="signature"
                defaultValue={signature}
                required
              />

              {/* Button */}
              <button
                type="submit"
                className="mt-6 w-full rounded-3xl bg-[#60BB46] py-5 text-lg font-black uppercase tracking-widest text-white shadow-lg shadow-[#60BB46]/20 transition hover:-translate-y-1 hover:bg-[#4fa63a]"
              >
                Pay With eSewa
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
