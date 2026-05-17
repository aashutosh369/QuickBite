import React from "react";
import "../index.css";
import InputBox from "../commonComponents/InputBox";
import { SelectRoleButton } from "../commonComponents/Buttons";
function SignUp() {
  const primaryColor = "oklch(76.8% 0.233 130.85)";
  const hoverColor = "#e64323";
  const bgColor = "oklch(98.6% 0.031 120.757)";
  const borderColor = "oklch(81.406% 0.20523 127.412 / 0.416)";
  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4"
      style={{ backgroundColor: bgColor }}
    >
      <div className={`w-full max-w-md rounded-xl shadow-xl p-8 boxContainer`}>
        <h1
          className={`text-3xl font-bold mb-2`}
          style={{ color: primaryColor }}
        >
          QuickBite
        </h1>
        <p className={` mb-6 font-medium `} style={{ color: primaryColor }}>
          Create your account to start ordering delicious meals!
        </p>

        {/* fullNmme */}
        <InputBox
          label="Full Name"
          type="text"
          placeholder="Enter your full name"
          value=""
          onChange={() => {}}
          required={true}
        />
        {/* email */}
        <InputBox
          label="Email"
          type="email"
          placeholder="Enter your email"
          value=""
          onChange={() => {}}
          required={true}
        />
        {/* mobile number */}
        <InputBox
          label="Mobile Number"
          type="tel"
          placeholder="Enter your mobile number"
          value=""
          onChange={() => {}}
          required={true}
        />
        {/* password */}
        
        <InputBox
          label="Password"
          type="password"
          placeholder="Enter your password"
          value=""
          onChange={() => {}}
          required={true}
          
        />
        
        
        <div className="grid grid-cols-2 sm:flex sm:flex-row items-center justify-center gap-4 mt-4">
          <SelectRoleButton
            role="User"
            onClick={() => setSelectedRole("User")}
          />

          <SelectRoleButton
            role="Owner"
            onClick={() => setSelectedRole("Owner")}
          />

          <div className="col-span-2 flex justify-center sm:block">
            <SelectRoleButton
              role="Delivery Boy"
              onClick={() => setSelectedRole("Delivery Boy")}
            />
          </div>
        </div>
        <button
          className={`w-full text-white py-3 rounded-md mt-5 font-semibold transition-transform duration-200 hover:scale-105 mainButtonClass` }
          style={{ backgroundColor: primaryColor }}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}

export default SignUp;
