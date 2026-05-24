import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CardContext } from "../Contex/CardContexProvider";

const Menu = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const { dispatch } = useContext(CardContext);
  const navigate = useNavigate();

  const getRecipe = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/recipes");

      setRecipes(response.data.recipes);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRecipe();
  }, []);

  return (
    <div className="min-h-screen bg-[#FFF9F0] px-6 py-16 md:px-12 lg:px-24">
      {/* Header */}
      <div className="mx-auto mb-16 max-w-7xl text-center">
        <h1 className="mb-4 text-4xl font-black text-slate-900 md:text-5xl">
          Our Full <span className="text-[#0C6967]">Menu</span>
        </h1>

        <p className="text-lg italic text-slate-500">
          Fresh ingredients, timeless recipes.
        </p>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-[#0C6967]/10 border-t-[#0C6967]" />

          <p className="font-medium text-slate-400">Cooking up the menu...</p>
        </div>
      ) : recipes.length > 0 ? (
        <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <div
              key={recipe.id}
              onClick={() =>
                navigate(`/menu/${recipe.id}`, {
                  state: { recipe },
                })
              }
              className="group flex cursor-pointer flex-col overflow-hidden rounded-[2.5rem] border border-slate-100 bg-white shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] transition-all duration-500 hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)]"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-1 shadow-sm backdrop-blur">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0C6967]">
                    {recipe.cuisine}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-grow flex-col p-8">
                {/* Top */}
                <div className="mb-4 flex items-start justify-between">
                  <h2 className="text-2xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-[#0C6967]">
                    {recipe.name}
                  </h2>

                  <div className="flex items-center font-bold text-amber-500">
                    <span className="text-sm">★</span>

                    <span className="ml-1 text-sm text-slate-700">
                      {recipe.rating}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="mb-8 flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-slate-400">
                  <span>{recipe.cookTimeMinutes} min</span>

                  <span>•</span>

                  <span>{recipe.difficulty}</span>
                </div>

                {/* Bottom */}
                <div className="mt-auto flex items-center justify-between gap-4">
                  {/* Price */}
                  <div>
                    <span className="text-xs font-bold uppercase text-slate-400">
                      Price
                    </span>

                    <span className="block text-xl font-black text-slate-900">
                      Rs {recipe.caloriesPerServing}
                    </span>
                  </div>

                  {/* Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      dispatch({
                        type: "ADD_TO_CART",
                        payload: {
                          id: recipe.id,
                          name: recipe.name,
                          image: recipe.image,
                          price: recipe.caloriesPerServing,
                          caloriesPerServing: recipe.caloriesPerServing,
                          rating: recipe.rating,
                        },
                      });
                    }}
                    className="flex-1 rounded-2xl bg-[#de903d] px-6 py-4 text-sm font-bold uppercase tracking-widest text-white shadow-lg shadow-orange-100 transition-all active:scale-95 hover:bg-[#c67a2d]"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="text-2xl font-light text-slate-400">
            Our kitchen is currently empty.
          </p>
        </div>
      )}
    </div>
  );
};

export default Menu;
