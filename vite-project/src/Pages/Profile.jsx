import React, { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import axios from "axios";

const Profile = () => {
  const { user, isAuthenticated } = useAuth0();

  const [recipes, setRecipes] = useState([]);

  // Fetch API Data
  const getRecipes = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/recipes?limit=3");

      setRecipes(response.data.recipes);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getRecipes();
  }, []);

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFF9F0]">
        <h1 className="text-3xl font-bold text-slate-700">
          Please Login First
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF9F0] px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[40px] bg-white shadow-2xl">
        {/* Top Banner */}
        <div className="relative h-60 bg-gradient-to-r from-[#0C6967] to-[#14B8A6]">
          <div className="absolute -bottom-20 left-1/2 -translate-x-1/2">
            <img
              src={user?.picture}
              alt={user?.name}
              className="h-40 w-40 rounded-full border-8 border-white object-cover shadow-2xl"
            />
          </div>
        </div>

        {/* User Info */}
        <div className="px-8 pb-12 pt-28 text-center md:px-16">
          <h1 className="text-4xl font-black text-slate-900">{user?.name}</h1>

          <p className="mt-3 text-lg text-slate-500">{user?.email}</p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {/* User ID */}
            <div className="rounded-3xl bg-[#FFF9F0] p-6 text-left shadow-sm">
              <p className="text-sm font-bold uppercase tracking-widest text-[#0C6967]">
                User ID
              </p>

              <p className="mt-3 break-all text-slate-700">{user?.sub}</p>
            </div>

            {/* Account */}
            <div className="rounded-3xl bg-[#FFF9F0] p-6 text-left shadow-sm">
              <p className="text-sm font-bold uppercase tracking-widest text-[#0C6967]">
                Account Status
              </p>

              <p className="mt-3 font-semibold text-green-600">
                Active Account ✅
              </p>
            </div>
          </div>

          {/* API Response Section */}
          <div className="mt-16">
            <h2 className="mb-10 text-3xl font-black text-slate-900">
              Your Favorite Recipes 🍜
            </h2>

            <div className="grid gap-8 md:grid-cols-3">
              {recipes.map((recipe) => (
                <div
                  key={recipe.id}
                  className="overflow-hidden rounded-[30px] bg-[#FFF9F0] shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
                >
                  {/* Image */}
                  <div className="h-52 overflow-hidden">
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      className="h-full w-full object-cover transition duration-500 hover:scale-110"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6 text-left">
                    <h3 className="text-2xl font-bold text-slate-900">
                      {recipe.name}
                    </h3>

                    <p className="mt-3 text-sm text-slate-500">
                      {recipe.cuisine} • {recipe.difficulty}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="font-bold text-[#0C6967]">
                        ⭐ {recipe.rating}
                      </span>

                      <span className="rounded-full bg-[#0C6967]/10 px-4 py-2 text-sm font-bold text-[#0C6967]">
                        {recipe.cookTimeMinutes} min
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <button className="rounded-2xl bg-[#0C6967] px-8 py-4 font-bold text-white shadow-lg shadow-[#0C6967]/20 transition hover:-translate-y-1 hover:bg-[#095856]">
              Edit Profile
            </button>

            <button className="rounded-2xl border border-[#0C6967] px-8 py-4 font-bold text-[#0C6967] transition hover:bg-[#0C6967] hover:text-white">
              View Orders
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
