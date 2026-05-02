import { FaCheck } from "react-icons/fa";
import React from "react";

const Simple = () => {
  return (
    <div className="">

      {/* Pricing Section */}
      <h2 className="text-5xl font-bold text-center mt-20">
        Simple, Transparent Pricing
      </h2>

      <p className="text-gray-500 mt-2 text-center">
        Choose the plan that fits your needs.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mt-10 px-36">

        {/* Starter */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-semibold text-lg">Starter</h3>

          <p className="text-3xl font-bold mt-2">$0</p>

          <p className="text-gray-500 mb-4">/month</p>

          <ul className="text-sm text-gray-600 space-y-2">
            <li>Access to free tools</li>
            <li>Basic templates</li>
            <li>Community support</li>
          </ul>

          <button className="mt-6 w-full bg-purple-600 text-white py-2 rounded-full">
            Get Started Free
          </button>
        </div>

        {/* Pro */}
        <div className="bg-gradient-to-r to-indigo-600  from-purple-600 text-white p-6 rounded-xl shadow scale-105">
          <h3 className="font-semibold text-lg">Pro</h3>

          <p className="text-3xl font-bold mt-2">$29</p>

          <p className="mb-4">/month</p>

          <ul className="text-sm space-y-2">
            <li>All premium tools</li>
            <li>Unlimited downloads</li>
            <li>Priority support</li>
          </ul>

          <button className="mt-6 w-full bg-white text-purple-600 py-2 rounded-full font-semibold">
            Start Pro Trial
          </button>
        </div>

        {/* Enterprise */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-semibold text-lg">Enterprise</h3>

          <p className="text-3xl font-bold mt-2">$99</p>

          <p className="text-gray-500 mb-4">/month</p>

          <ul className="text-sm text-gray-600 space-y-2">
            <li>Everything in Pro</li>
            <li>Team collaboration</li>
            <li>Dedicated support</li>
          </ul>

          <button className="mt-6 w-full bg-purple-600 text-white py-2 rounded-full">
            Contact Sales
          </button>
        </div>

      </div>
    </div>
  );
};

export default Simple;