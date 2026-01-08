import React from "react";

const ScrollbarTest = () => {
  return (
    <div className="h-screen overflow-y-auto p-4 bg-gray-100">
      <h1 className="text-xl font-bold mb-4">Scrollable Content</h1>

      <div className="space-y-4">
        {Array.from({ length: 50 }).map((_, index) => (
          <div
            key={index}
            className="p-4 bg-white rounded shadow-md border border-gray-300"
          >
            Task #{index + 1}: This is some dummy content to test vertical
            scroll bar appearance.
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrollbarTest;
