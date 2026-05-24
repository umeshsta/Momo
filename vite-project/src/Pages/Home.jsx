import React, { useEffect, useState } from "react";
import axios from "axios";
import Hero from "../Components/Hero";
import SecondSection from "../Components/SecondSection";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const getRecipe = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/recipes?limit=3");
      setRecipes(response.data.recipes);
    } catch (error) {
      console.error("Error fetching recipes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRecipe();
  }, []);

  return (
    <div className="bg-[#FFF9F0] min-h-screen font-sans antialiased">
      <Hero />
      <SecondSection />

      <section className="max-w-7xl mx-auto px-6 py-24 md:px-12">
        {/* Header Section */}
        <div className="mb-16 text-center">
          <span className="inline-block mb-4 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#D92D0B] bg-red-50 rounded-full">
            Our Menu
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Popular <span className="text-[#0C6967]">Recipes</span>
          </h2>
          <p className="mt-4 text-slate-500 max-w-2xl mx-auto">
            Discover our hand-picked favorites that bring the world's best
            flavors straight to your kitchen.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-10 w-10 border-4 border-[#0C6967]/20 border-t-[#0C6967] rounded-full animate-spin" />
          </div>
        ) : recipes.length > 0 ? (
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe) => (
              <div
                key={recipe.id}
                className="group relative flex flex-col overflow-hidden rounded-[2.5rem] bg-white border border-slate-100 shadow-sm transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
              >
                {/* Image Container */}
                <div className="relative h-72 w-full overflow-hidden">
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-slate-800 shadow-sm">
                    ⭐ {recipe.rating}
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-8">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#0C6967] px-2 py-0.5 bg-emerald-50 rounded">
                      {recipe.cuisine}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      • {recipe.difficulty}
                    </span>
                  </div>

                  <h3 className="mb-4 text-2xl font-bold text-slate-900 group-hover:text-[#0C6967] transition-colors">
                    {recipe.name}
                  </h3>

                  <div className="mt-auto pt-6 flex items-center justify-between border-t border-slate-50">
                    <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-sm">
                        {recipe.cookTimeMinutes} min
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        navigate(`/menu/${recipe.id}`, { state: { recipe } });
                      }}
                      className="text-sm font-bold text-[#0C6967] flex items-center gap-1 group/btn"
                    >
                      View Recipe
                      <span className="transition-transform group-hover/btn:translate-x-1">
                        →
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <p className="text-slate-400 font-medium">
              No recipes found at the moment.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
