import GetsImg from '/src/assets/user.png'
import PackImg from '/src/assets/package.png'
import RockImg from '/src/assets/rocket.png'
import React from "react";

const Gets = () => {
  return (
    <div className="bg-gray-100 py-16 px-6">

      {/* Get Started Section */}
      <div className="text-center mb-16 mt-10">
        <h1 className="text-3xl font-bold">
          Get Started In 3 Steps
        </h1>

        <p className="text-gray-500 mt-2">
          Start using premium digital tools in minutes, not hours.
        </p>

        <div className="grid md:grid-cols-3 mt-10 space-x-5 px-36">

          {/* Card 1 */}
          <div className="bg-white p-6 rounded-xl shadow relative">
            <span className="absolute top-3 right-3 bg-purple-600 text-white text-xs px-2 py-1 rounded-full">
              01
            </span>
            <img className=" bg-gray-400" src={GetsImg} alt="" />

            <h3 className="font-semibold text-lg">
              Create Account
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Sign up for free in seconds. No credit card required.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-xl shadow relative">
            <span className="absolute top-3 right-3 bg-purple-600 text-white text-xs px-2 py-1 rounded-full">
              02
            </span>
             <img src={PackImg} alt="" />
            <h3 className="font-semibold text-lg">
              Choose Products
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Browse our catalog and select tools that fit your needs.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-xl shadow relative">
            <span className="absolute top-3 right-3 bg-purple-600 text-white text-xs px-2 py-1 rounded-full">
              03
            </span>
              <img src={ RockImg} alt="" />
            <h3 className="font-semibold text-lg">
              Start Creating
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Download and start using tools instantly.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Gets;