import React from "react";
import "../index.css";
export const SelectRoleButton = ({ role, selectedRole, onClick }) => {
  const primaryColor = "oklch(76.8% 0.233 130.85)";
  const hoverColor = "#e64323";
  const bgColor = "oklch(98.6% 0.031 120.757)";
  const borderColor = "oklch(81.406% 0.20523 127.412 / 0.416)";
  return (
    <button
      className={`w-auto p-2 px-4 rounded-md mt-4 font-semibold mainButtonClass`}
      onClick={onClick}
    >
      {" "}
      {role}{" "}
    </button>
  );
}

