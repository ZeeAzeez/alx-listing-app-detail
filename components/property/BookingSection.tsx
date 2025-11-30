import React from "react";

const BookingSection: React.FC<{ price: number }> = ({ price }) => {
  return (
    <div className="bg-white p-6 shadow-md rounded-lg border border-gray-200">
      <h3 className="text-xl font-semibold">
        <span className="text-2xl">${price}</span>/night
      </h3>
      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Check-in
        </label>
        <input
          type="date"
          className="border border-gray-300 p-2 w-full rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Check-out
        </label>
        <input
          type="date"
          className="border border-gray-300 p-2 w-full rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Total payment */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-600">${price} × 7 nights</span>
          <span className="text-gray-900">${price * 7}</span>
        </div>
        <div className="flex justify-between items-center font-semibold text-lg">
          <span>Total</span>
          <span>${price * 7}</span>
        </div>
      </div>

      {/* Reserve button */}
      <button className="mt-4 w-full bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-md font-semibold transition-colors">
        Reserve now
      </button>
      <p className="text-center text-sm text-gray-500 mt-2">
        You won&apos;t be charged yet
      </p>
    </div>
  );
};

export default BookingSection;
