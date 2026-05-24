import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { CardContext } from "../Contex/CardContexProvider";

const MenuDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const { dispatch } = useContext(CardContext);

  const [recipe, setRecipe] = useState(location.state?.recipe || null);
  const [loading, setLoading] = useState(!location.state?.recipe);

  useEffect(() => {
    if (recipe) return;

    const fetchRecipe = async () => {
      try {
        const response = await axios.get(`https://dummyjson.com/recipes/${id}`);
        setRecipe(response.data);
      } catch (error) {
        console.error("Failed to load recipe details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id, recipe]);

  return (
    <div className="min-h-screen bg-[#FFF9F0] px-6 py-28 md:px-12 lg:px-24">
      {loading ? (
        <div className="text-center text-lg font-medium text-gray-500">
          Loading recipe details...
        </div>
      ) : recipe ? (
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-white shadow-xl">
          <div className="relative">
            <img
              src={recipe.image}
              alt={recipe.name}
              className="h-[420px] w-full object-cover"
            />

            <div className="absolute left-6 top-6 rounded-full bg-[#0C6967] px-5 py-2 text-sm font-semibold text-white">
              {recipe.cuisine}
            </div>

            <div className="absolute right-6 top-6 rounded-full bg-[#D92D0B] px-5 py-2 text-sm font-semibold text-white">
              ⭐ {recipe.rating}
            </div>
          </div>

          <div className="p-8 md:p-12">
            <h1 className="mb-4 text-3xl font-bold text-gray-900 md:text-5xl">
              {recipe.name}
            </h1>

            <p className="mb-8 text-gray-600">
              {recipe.difficulty} level • {recipe.servings} servings • Rs{" "}
              {recipe.caloriesPerServing}
            </p>

            <div className="mb-10 grid gap-5 md:grid-cols-3">
              <div className="rounded-3xl bg-[#FFF9F0] p-6 text-center">
                <p className="text-3xl">⏱</p>
                <h3 className="mt-2 font-bold text-gray-900">Prep Time</h3>
                <p className="text-gray-600">{recipe.prepTimeMinutes} min</p>
              </div>

              <div className="rounded-3xl bg-[#FFF9F0] p-6 text-center">
                <p className="text-3xl">🔥</p>
                <h3 className="mt-2 font-bold text-gray-900">Cook Time</h3>
                <p className="text-gray-600">{recipe.cookTimeMinutes} min</p>
              </div>

              <div className="rounded-3xl bg-[#FFF9F0] p-6 text-center">
                <p className="text-3xl">🍽</p>
                <h3 className="mt-2 font-bold text-gray-900">Meal Type</h3>
                <p className="text-gray-600">{recipe.mealType?.join(", ")}</p>
              </div>
            </div>

            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <h2 className="mb-5 text-2xl font-bold text-[#0C6967]">
                  Ingredients
                </h2>

                <ul className="space-y-3">
                  {recipe.ingredients?.map((item, index) => (
                    <li
                      key={index}
                      className="rounded-2xl bg-[#FFF9F0] px-5 py-3 text-gray-700"
                    >
                      ✅ {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="mb-5 text-2xl font-bold text-[#D92D0B]">
                  Instructions
                </h2>

                <ol className="space-y-4">
                  {recipe.instructions?.map((step, index) => (
                    <li
                      key={index}
                      className="flex gap-4 rounded-2xl bg-[#FFF9F0] p-4 text-gray-700"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0C6967] text-sm font-bold text-white">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              {recipe.tags?.map((tag, index) => (
                <span
                  key={index}
                  className="rounded-full bg-[#0C6967]/10 px-5 py-2 text-sm font-medium text-[#0C6967]"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <button
                onClick={() => navigate("/menu")}
                className="rounded-2xl border border-[#0C6967] px-8 py-4 text-sm font-bold uppercase tracking-widest text-[#0C6967] transition hover:bg-[#0C6967] hover:text-white"
              >
                Back to Menu
              </button>

              <button
                onClick={() => {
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

                  navigate("/cart");
                }}
                className="rounded-2xl bg-[#de903d] px-8 py-4 text-sm font-bold uppercase tracking-widest text-white shadow-lg shadow-orange-100 transition active:scale-95 hover:bg-[#c67a2d]"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center text-lg font-medium text-gray-500">
          Recipe not found.
        </div>
      )}
    </div>
  );
};

export default MenuDetails;
