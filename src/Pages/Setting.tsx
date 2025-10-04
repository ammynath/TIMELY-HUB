import { Eye, EyeOff } from "lucide-react";
import React, { useState } from "react";
import pic from "./P.png";

const Setting: React.FC = () => {
  // Load saved values from localStorage on first render
  const [fullName, setFullName] = useState(
    () => localStorage.getItem("fullName") || "My Name"
  );
  const [email, setEmail] = useState(
    () => localStorage.getItem("email") || "My@gmail.com"
  );

  const [currentPassword, setCurrentPassword] = useState(
    () => localStorage.getItem("currentPassword") || ""
  );
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Visibility toggles
  const [seeCurrent, setSeeCurrent] = useState(false);
  const [seeNew, setSeeNew] = useState(false);
  const [seeConfirm, setSeeConfirm] = useState(false);

  // Editable state
  const [isEditable, setIsEditable] = useState(false);

  const handleEdit = () => {
    setIsEditable(true);
    // setCurrentPassword("");
    // setNewPassword("");
    // setConfirmPassword("");
  };

  const handleSave = () => {
    localStorage.setItem("fullName", fullName);
    localStorage.setItem("email", email);
    localStorage.setItem("currentPassword", currentPassword);
    localStorage.setItem("newPassword", newPassword);
    localStorage.setItem("confirmPassword", confirmPassword);
    alert("Changes saved ✅");
    setIsEditable(false); // lock inputs again
  };

  const handleCancel = () => {
    setFullName(localStorage.getItem("fullName") || "My Name");
    setEmail(localStorage.getItem("email") || "omotolaniadele@gmail.com");
    setCurrentPassword(localStorage.getItem("currentPassword") || "");
    setNewPassword(localStorage.getItem("newPassword") || "");
    setConfirmPassword(localStorage.getItem("confirmPassword") || "");
    setIsEditable(false); // lock inputs again
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4 sm:p-6">
      <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8 w-full max-w-3xl">
        {/* Profile Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 mb-8">
          <div className="flex items-center gap-4">
            <img
              src={pic}
              alt="Profile"
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h2 className="text-lg font-semibold">
                {fullName.trim() !== "" ? fullName : "Your Name"}
              </h2>
              <p className="text-gray-500 text-sm">
                {email.trim() !== "" ? email : "Your Email"}
              </p>
            </div>
          </div>

          {/* Edit button */}
          <button
            onClick={handleEdit}
            disabled={isEditable}
            className={`w-full sm:w-auto px-4 py-2 rounded-lg text-center text-white ${
              isEditable
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 cursor-pointer"
            }`}
          >
            Edit
          </button>
        </div>

        {/* Profile Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              disabled={!isEditable}
              className="mt-2 w-full rounded h-10 bg-gray-100 disabled:bg-gray-200 disabled:cursor-not-allowed focus:outline-none focus:border-2 focus:border-green-500 p-2"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={!isEditable}
              className="mt-2 w-full rounded h-10 bg-gray-100 disabled:bg-gray-200 disabled:cursor-not-allowed focus:outline-none focus:border-2 focus:border-green-500 p-2"
            />
          </div>
        </div>

        {/* Change Password */}
        <h3 className="text-md font-semibold mb-4">Change Password</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Current Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Current Password
            </label>
            <div className="relative w-full mt-2">
              <input
                type={seeCurrent ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                disabled={!isEditable}
                className="w-full p-2 bg-gray-100 disabled:bg-gray-200 disabled:cursor-not-allowed rounded-md text-black focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              {isEditable && (
                <button
                  type="button"
                  onClick={() => setSeeCurrent(!seeCurrent)}
                  className="absolute right-3 top-2.5 text-gray-600 cursor-pointer hover:text-gray-900"
                >
                  {seeCurrent ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              )}
            </div>
          </div>

          {/* New Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              New Password
            </label>
            <div className="relative w-full mt-2">
              <input
                type={seeNew ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                disabled={!isEditable}
                className="w-full p-2 bg-gray-100 disabled:bg-gray-200 disabled:cursor-not-allowed rounded-md text-black focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              {isEditable && (
                <button
                  type="button"
                  onClick={() => setSeeNew(!seeNew)}
                  className="absolute right-3 top-2.5 text-gray-600 cursor-pointer hover:text-gray-900"
                >
                  {seeNew ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              )}
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Confirm Password
            </label>
            <div className="relative w-full mt-2">
              <input
                type={seeConfirm ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={!isEditable}
                className="w-full p-2 bg-gray-100 disabled:bg-gray-200 disabled:cursor-not-allowed rounded-md text-black focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              {isEditable && (
                <button
                  type="button"
                  onClick={() => setSeeConfirm(!seeConfirm)}
                  className="absolute right-3 top-2.5 text-gray-600 cursor-pointer hover:text-gray-900"
                >
                  {seeConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
          <button
            onClick={handleSave}
            disabled={!isEditable}
            className={`px-6 py-2 rounded-lg text-white ${
              isEditable
                ? "bg-green-600 hover:bg-green-700 cursor-pointer"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Save changes
          </button>
          <button
            onClick={handleCancel}
            disabled={!isEditable}
            className={`px-6 py-2 rounded-lg text-white ${
              isEditable
                ? "bg-red-600 hover:bg-red-700 cursor-pointer"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default Setting;
