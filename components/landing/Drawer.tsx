import { useState } from "react";

const Drawer = ({open}) => {
  const [isOpen, setIsOpen] = useState(open);

  return (
    <div>
      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-gray-800 text-white shadow-lg transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out`}
      >
        <div className="p-4">
          <h2 className="text-xl font-bold">Drawer Content</h2>
          <p>Here is some content inside the drawer.</p>
          <button
            className="mt-4 bg-red-600 px-4 py-2 rounded-lg"
            onClick={() => setIsOpen(false)}
          >
            Close Drawer
          </button>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default Drawer;
