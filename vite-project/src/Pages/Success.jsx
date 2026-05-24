import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const decodePaymentData = (value) => {
  if (!value) return null;

  try {
    const normalized = value.replace(/ /g, "+");
    const decoded = atob(normalized);

    return JSON.parse(decoded);
  } catch {
    return null;
  }
};

const Success = () => {
  const [searchParams] = useSearchParams();

  const navigate = useNavigate();

  const paymentData = decodePaymentData(searchParams.get("data"));

  return (
    <div className="min-h-screen bg-[#FFF9F0] px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-[36px] bg-white shadow-xl">
        {/* Top */}
        <div className="bg-[#0C6967] px-8 py-12 text-center text-white">
          <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-white text-5xl">
            ✅
          </div>

          <h1 className="text-4xl font-black">Payment Successful</h1>

          <p className="mt-3 text-lg text-white/80">
            Thank you for your payment 🎉
          </p>
        </div>

        {/* Content */}
        <div className="p-8 md:p-12">
          {paymentData ? (
            <div className="space-y-5 rounded-3xl bg-slate-50 p-8">
              <div className="flex items-center justify-between border-b pb-4">
                <span className="font-bold text-slate-500">Status</span>

                <span className="rounded-full bg-green-100 px-4 py-1 text-sm font-bold text-green-600">
                  {paymentData.status}
                </span>
              </div>

              <div className="flex items-center justify-between border-b pb-4">
                <span className="font-bold text-slate-500">
                  Transaction Code
                </span>

                <span className="font-semibold text-slate-900">
                  {paymentData.transaction_code}
                </span>
              </div>

              <div className="flex items-center justify-between border-b pb-4">
                <span className="font-bold text-slate-500">
                  Transaction UUID
                </span>

                <span className="font-semibold text-slate-900">
                  {paymentData.transaction_uuid}
                </span>
              </div>

              <div className="flex items-center justify-between border-b pb-4">
                <span className="font-bold text-slate-500">Product Code</span>

                <span className="font-semibold text-slate-900">
                  {paymentData.product_code}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xl font-black text-slate-900">
                  Total Amount
                </span>

                <span className="text-3xl font-black text-[#0C6967]">
                  Rs {paymentData.total_amount}
                </span>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl bg-red-50 p-6 text-red-700">
              Could not decode the payment response from the URL.
            </div>
          )}

          {/* Buttons */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {/* Continue Shopping */}
            <button
              onClick={() => navigate("/menu")}
              className="rounded-2xl bg-[#0C6967] px-6 py-5 text-lg font-bold text-white shadow-lg shadow-[#0C6967]/20 transition hover:-translate-y-1 hover:bg-[#095856]"
            >
              Continue Shopping
            </button>

            {/* Back */}
            <button
              onClick={() => navigate(-1)}
              className="rounded-2xl border-2 border-[#0C6967] px-6 py-5 text-lg font-bold text-[#0C6967] transition hover:bg-[#0C6967] hover:text-white"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Success;
