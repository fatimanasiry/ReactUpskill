import React from "react";
import { navigation_constants } from "../Constant/Indexx";
import { styles, layout } from "../constants/style";

const NAVIGATION_STYLES = {
  ACTIVE:
    "px-4 py-2 font-bold border-b-2 border-indigo-600 text-indigo-800 cursor-pointer",
  INACTIVE: "px-4 py-2 text-gray-600 hover:text-indigo-600 cursor-pointer",
};

function Navbar() {
  return (
    <div className="flex justify-between items-center px-10 py-4 bg-white shadow-md">
      {/* Logo */}
      <div>
        <h1 className={`${styles.heading2} text-indigo-600`}>Developer</h1>
      </div>

      {/* Navigation Links */}
      <div className={`${layout.sectionInfo} flex-row space-x-6`}>
        {navigation_constants.map((item, index) => (
          <a
            key={item.id}
            href={item.path}
            className={
              index === 0
                ? NAVIGATION_STYLES.ACTIVE
                : NAVIGATION_STYLES.INACTIVE
            }
          >
            {item.title}
          </a>
        ))}
      </div>

      {/* Button */}
      <div>
        <button className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
          Sign In
        </button>
      </div>
    </div>
  );
}

export default Navbar;
