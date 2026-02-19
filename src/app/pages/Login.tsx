import { useState } from "react";
import { useNavigate } from "react-router";
import { Sprout } from "lucide-react";
import { API_LOGIN_PATH, postJson } from "../lib/api";

type LoginResponse = {
  access_token?: string;
  token?: string;
};

export function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await postJson<LoginResponse>(API_LOGIN_PATH, {
        email: formData.email,
        password: formData.password,
      });

      const token = response.access_token ?? response.token;
      if (token) {
        localStorage.setItem("auth_token", token);
      }

      navigate("/");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to sign in.";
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

      <div className="relative z-10 w-full max-w-md mx-6">
        <div className="backdrop-blur-[30px] bg-white/20 rounded-[24px] p-8 border border-white/20 shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-[30px] border-2 border-white/40 flex items-center justify-center">
              <Sprout className="w-12 h-12 text-white" strokeWidth={1.5} />
            </div>
          </div>

          <h1 className="text-[32px] font-bold text-white text-center mb-8 font-['Inter']">FarmTrack</h1>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="text-[14px] text-white/90 block mb-2 font-['Inter']">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 backdrop-blur-[30px] bg-white/20 border border-white/40 rounded-[16px] text-white placeholder:text-white/50 focus:outline-none focus:border-white/60"
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label className="text-[14px] text-white/90 block mb-2 font-['Inter']">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-3 backdrop-blur-[30px] bg-white/20 border border-white/40 rounded-[16px] text-white placeholder:text-white/50 focus:outline-none focus:border-white/60"
                placeholder="********"
                required
              />
            </div>

            {errorMessage ? <p className="text-sm text-red-100">{errorMessage}</p> : null}

            <button type="button" className="text-[14px] text-white/80 hover:text-white text-right w-full">
              Forgot Password?
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-[16px] text-[18px] font-bold shadow-lg transition-all font-['Inter'] disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                boxShadow: "0 0 20px rgba(16, 185, 129, 0.4)",
              }}
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[14px] text-white/90 font-['Inter']">
              Don't have an account?{" "}
              <button onClick={() => navigate("/signup")} className="font-bold text-white hover:underline">
                Sign Up
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
