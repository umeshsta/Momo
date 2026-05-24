import React, { useContext } from "react";
import { CardContext } from "../Contex/CardContexProvider";
import { useNavigate } from "react-router-dom";


const Cart = () => {
  const { state, dispatch } = useContext(CardContext);
  const navigate = useNavigate();

  // Total Price
  const totalPrice = state.cart.reduce(
    (total, item) => total + (item.price || 0) * item.quantity,
    0,
  );

  // Total Items
  const totalItems = state.cart.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <div className="min-h-screen bg-[#FFF9F0] px-6 py-20 md:px-12 lg:px-24">
      {/* Header */}
      <div className="mb-14 text-center">
        <h1 className="text-4xl font-black text-slate-900 md:text-5xl">
          Your <span className="text-[#0C6967]">Cart</span>
        </h1>

        <p className="mt-3 text-slate-500">Fresh food. Fast delivery. 🍜</p>
      </div>

      {/* Empty Cart */}
      {state.cart.length === 0 ? (
        <div className="rounded-[40px] bg-white py-24 text-center shadow-sm">
          <h2 className="text-3xl font-bold text-slate-300">
            Your cart is empty 🛒
          </h2>

          <p className="mt-3 text-slate-400">Add some delicious recipes.</p>
        </div>
      ) : (
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_380px]">
          {/* Cart Items */}
          <div className="space-y-6">
            {state.cart.map((recipe) => (
              <div
                key={recipe.id}
                className="group flex flex-col gap-6 rounded-[36px] bg-white p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl md:flex-row"
              >
                {/* Image */}
                <div className="overflow-hidden rounded-[28px]">
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="h-44 w-full object-cover transition duration-500 group-hover:scale-110 md:w-52"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="mb-3 flex items-start justify-between gap-4">
                      <h2 className="text-2xl font-black text-slate-900">
                        {recipe.name}
                      </h2>

                      <span className="rounded-full bg-[#0C6967]/10 px-4 py-1 text-sm font-bold text-[#0C6967]">
                        ⭐ {recipe.rating || 4.5}
                      </span>
                    </div>

                    <p className="text-slate-400">
                      Delicious premium food for your cravings.
                    </p>
                  </div>

                  {/* Bottom */}
                  <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                    {/* Price */}
                    <div>
                      <p className="text-sm font-bold uppercase tracking-widest text-slate-400">
                        Total
                      </p>

                      <h3 className="text-3xl font-black text-[#0C6967]">
                        Rs {(recipe.price || 0) * recipe.quantity}
                      </h3>
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center gap-4">
                      {/* Decrease */}
                      <button
                        onClick={() =>
                          dispatch({
                            type: "DECREASE_QUANTITY",
                            payload: recipe.id,
                          })
                        }
                        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100 text-2xl font-black text-red-500 transition hover:scale-110 hover:bg-red-200"
                      >
                        -
                      </button>

                      {/* Quantity */}
                      <div className="flex h-12 min-w-15 items-center justify-center rounded-2xl bg-slate-100 px-5 text-xl font-black text-slate-900">
                        {recipe.quantity}
                      </div>

                      {/* Increase */}
                      <button
                        onClick={() =>
                          dispatch({
                            type: "INCREASE_QUANTITY",
                            payload: recipe.id,
                          })
                        }
                        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0C6967] text-2xl font-black text-white transition hover:scale-110 hover:bg-[#095856]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Remove */}
                <button
                  onClick={() =>
                    dispatch({
                      type: "REMOVE_FROM_CART",
                      payload: recipe.id,
                    })
                  }
                  className="self-start rounded-2xl bg-red-50 px-5 py-3 font-bold text-red-500 transition hover:bg-red-100"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="h-fit rounded-[36px] bg-white p-8 shadow-xl">
            <h2 className="mb-8 text-3xl font-black text-slate-900">
              Order Summary
            </h2>

            <div className="space-y-5">
              {/* Total Items */}
              <div className="flex items-center justify-between text-slate-500">
                <span>Total Items</span>

                <span className="font-bold text-slate-900">{totalItems}</span>
              </div>

              {/* Delivery */}
              <div className="flex items-center justify-between text-slate-500">
                <span>Delivery Fee</span>

                <span className="font-bold text-slate-900">Rs 100</span>
              </div>

              {/* Grand Total */}
              <div className="border-t pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-slate-900">
                    Grand Total
                  </span>

                  <span className="text-3xl font-black text-[#0C6967]">
                    Rs {(totalPrice || 0) + 100}
                  </span>
                </div>
              </div>

              {/* Checkout */}
              <button
                onClick={() => navigate("/payment",{state:{amount:(totalPrice || 0) + 100}})}
                className="mt-8 w-full rounded-3xl bg-[#0C6967] py-5 text-lg font-black uppercase tracking-widest text-white shadow-lg shadow-[#0C6967]/20 transition hover:-translate-y-1 hover:bg-[#095856]"
              >
                Checkout Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
