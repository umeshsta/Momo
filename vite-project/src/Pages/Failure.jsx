import React from "react";
import { useSearchParams } from "react-router-dom";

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

const Failure = () => {
  const [searchParams] = useSearchParams();
  const paymentData = decodePaymentData(searchParams.get("data"));

  return (
    <div className="min-h-screen bg-[#FFF9F0] px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-3xl rounded-[36px] bg-white p-8 shadow-xl md:p-12">
        <h1 className="text-4xl font-black text-red-600">Payment Failed</h1>
        <p className="mt-3 text-slate-600">
          Sorry, your payment was not completed.
        </p>

        {paymentData ? (
          <div className="mt-8 space-y-4 rounded-3xl bg-slate-50 p-6">
            <p>
              <span className="font-bold">Status:</span> {paymentData.status}
            </p>
            <p>
              <span className="font-bold">Transaction UUID:</span>{" "}
              {paymentData.transaction_uuid}
            </p>
            <p>
              <span className="font-bold">Total Amount:</span>{" "}
              {paymentData.total_amount}
            </p>
            <p>
              <span className="font-bold">Product Code:</span>{" "}
              {paymentData.product_code}
            </p>
          </div>
        ) : (
          <div className="mt-8 rounded-3xl bg-red-50 p-6 text-red-700">
            Could not decode the failure response from the URL.
          </div>
        )}
      </div>
    </div>
  );
};

export default Failure;
