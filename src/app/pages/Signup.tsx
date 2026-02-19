import { useState } from "react";
import { useNavigate } from "react-router";
import { Sprout } from "lucide-react";
import { API_SIGNUP_PATH, postJson } from "../lib/api";

export function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    primaryCrop: "",
    farmType: "Rice",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    try {
      await postJson(API_SIGNUP_PATH, {
        full_name: formData.fullName,
        mobile_number: formData.mobileNumber,
        primary_crop: formData.primaryCrop,
        farm_type: formData.farmType,
      });

      navigate("/login");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to sign up.";
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#7ad05a] relative overflow-hidden flex items-center justify-center">
      <div
        className="absolute inset-0 blur-[20px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1732098407342-6b6a05e3da3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGZhcm0lMjBmaWVsZCUyMHJpY2UlMjBuYXR1cmV8ZW58MXx8fHwxNzcxMzg4MjYxfDA&ixlib=rb-4.1.0&q=80&w=1080')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative z-10 w-full max-w-md mx-6 my-8">
        <div className="backdrop-blur-[30px] bg-white/20 rounded-[24px] p-8 border border-white/20 shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-[30px] border-2 border-white/40 flex items-center justify-center">
              <Sprout className="w-12 h-12 text-white" strokeWidth={1.5} />
            </div>
          </div>

          <h1 className="text-[32px] font-bold text-white text-center mb-8 font-['Inter']">Join FarmTrack</h1>

          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="text-[14px] text-white/90 block mb-2 font-['Inter']">Full Name</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-4 py-3 backdrop-blur-[30px] bg-white/20 border border-white/40 rounded-[16px] text-white placeholder:text-white/50 focus:outline-none focus:border-white/60"
                placeholder="Juan Dela Cruz"
                required
              />
            </div>

            <div>
              <label className="text-[14px] text-white/90 block mb-2 font-['Inter']">Mobile Number</label>
              <input
                type="tel"
                value={formData.mobileNumber}
                onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                className="w-full px-4 py-3 backdrop-blur-[30px] bg-white/20 border border-white/40 rounded-[16px] text-white placeholder:text-white/50 focus:outline-none focus:border-white/60"
                placeholder="+63 912 345 6789"
                required
              />
            </div>

            <div>
              <label className="text-[14px] text-white/90 block mb-2 font-['Inter']">Primary Crop</label>
              <input
                type="text"
                value={formData.primaryCrop}
                onChange={(e) => setFormData({ ...formData, primaryCrop: e.target.value })}
                className="w-full px-4 py-3 backdrop-blur-[30px] bg-white/20 border border-white/40 rounded-[16px] text-white placeholder:text-white/50 focus:outline-none focus:border-white/60"
                placeholder="e.g., Rice, Corn, Vegetables"
                required
              />
            </div>

            <div>
              <label className="text-[14px] text-white/90 block mb-3 font-['Inter']">Farm Type</label>
              <div className="space-y-2">
                {["Rice", "Corn", "Coconut"].map((type) => (
                  <label key={type} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="farmType"
                      value={type}
                      checked={formData.farmType === type}
                      onChange={(e) => setFormData({ ...formData, farmType: e.target.value })}
                      className="w-5 h-5 text-emerald-600"
                    />
                    <span className="text-[16px] text-white font-['Inter']">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {errorMessage ? <p className="text-sm text-red-100">{errorMessage}</p> : null}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-[16px] text-[18px] font-bold shadow-lg transition-all font-['Inter'] disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                boxShadow: "0 0 20px rgba(16, 185, 129, 0.4)",
              }}
            >
              {isLoading ? "Signing Up..." : "Sign Up"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[14px] text-white/90 font-['Inter']">
              Already have an account?{" "}
              <button onClick={() => navigate("/login")} className="font-bold text-white hover:underline">
                Log In
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
