import React from "react";
import { FaUser } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { FaMobileRetro } from "react-icons/fa6";
import { MdOutlinePassword } from "react-icons/md";
import { FaStar } from "react-icons/fa6";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
function InputBox({ label, type, placeholder, value, onChange, required }) {
  const primaryColor = "oklch(76.8% 0.233 130.85)";
  const hoverColor = "#e64323";
  const bgColor = "oklch(98.6% 0.031 120.757)";
  const borderColor = "oklch(81.406% 0.20523 127.412 / 0.416)";

  const [showPassword, setShowPassword] = React.useState(false);
  return (
    <div className="mt-4 flex flex-col">
      <label
        className=" text-md font-medium mb-1 flex items-center gap-1"
        style={{ color: primaryColor }}
      >
        {label === "Full Name" ? (
          <span className="iconColor">
            <FaUser />
          </span>
        ) : label === "Email" ? (
          <span className="iconColor">
            <HiOutlineMail />
          </span>
        ) : label === "Mobile Number" ? (
          <span className="iconColor">
            <FaMobileRetro />
          </span>
        ) : label === "Password" ? (
          <span className="iconColor">
            <MdOutlinePassword />
          </span>
        ) : null}
        <span className="flex items-center gap-1">
          {label}
          {required && (
            <span className="text-red-400 text-xs mt-[-5px] ">
              {" "}
              <FaStar size={8} />
            </span>
          )}
        </span>
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="inputBox p-3 rounded-md border transition-colors duration-200"
      />
      {type === "password" && (
        <span
          className="absolute right-[12%] top-[54%] cursor-pointer text-gray-500 iconColor"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <FaEye /> : <FaEyeSlash />}
        </span>
      )}
    </div>
  );
}

export default InputBox;
