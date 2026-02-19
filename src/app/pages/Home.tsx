import { useNavigate } from "react-router";
import { Cloud, CloudRain, Calendar, DollarSign, BarChart3, User, Bell } from "lucide-react";

export function Home() {
  const navigate = useNavigate();

  const handlePress = async () => {
    try {
      const response = await fetch("http://192.168.1.17:8000/test-connection", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: "Request from my phone!",
        }),
      });

      const data = await response.json();
      console.log("Success:", data);
      alert("Connected to Python!");
    } catch (error) {
      console.error("Connection Error:", error);
      alert("Fail: Check if Python is running on 0.0.0.0");
    }
  };

  return (
    <div className="min-h-screen bg-[#7ad05a] relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1732098407342-6b6a05e3da3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGZhcm0lMjBmaWVsZCUyMHJpY2UlMjBuYXR1cmV8ZW58MXx8fHwxNzcxMzg4MjYxfDA&ixlib=rb-4.1.0&q=80&w=1080')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Content */}
      <div className="relative z-10 px-6 py-8 max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-[32px] font-extrabold text-white font-['Inter']">Hi Jan!</h1>
          </div>
          <div className="flex gap-4">
            <button onClick={() => navigate("/notifications")} className="p-2">
              <Bell className="w-6 h-6 text-white" />
            </button>
            <button onClick={() => navigate("/profile")} className="w-[70px] h-[70px] rounded-full bg-gray-300 overflow-hidden">
              <User className="w-full h-full text-gray-600" />
            </button>
          </div>
        </div>

        {/* Weather Widget */}
        <div
          className="backdrop-blur-[30px] bg-white/20 rounded-[24px] p-6 mb-6 border border-white/20 shadow-xl cursor-pointer"
          onClick={() => navigate("/weather")}
        >
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-3 h-3" viewBox="0 0 10.5 14" fill="none">
              <path d="M5.25 0C2.625 0 0.5 2.125 0.5 4.75C0.5 8.125 5.25 14 5.25 14C5.25 14 10 8.125 10 4.75C10 2.125 7.875 0 5.25 0ZM5.25 6.5C4.25 6.5 3.5 5.75 3.5 4.75C3.5 3.75 4.25 3 5.25 3C6.25 3 7 3.75 7 4.75C7 5.75 6.25 6.5 5.25 6.5Z" fill="#F3F4F6"/>
            </svg>
            <p className="text-[14px] text-[#f3f4f6] font-['Inter']">San Francisco Farm</p>
          </div>

          <h2 className="text-[30px] font-bold text-white mb-1 font-['Inter']">Heavy Rain</h2>
          <p className="text-[14px] text-[#e5e7eb] mb-6 font-['Inter']">Feels like 24°C</p>

          <div className="flex items-center justify-between mb-6">
            <div className="relative w-24 h-24">
              {/* Sun */}
              <div className="absolute left-0 top-0">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="24" r="12" fill="#FACC15"/>
                  <path d="M24 4V8M24 40V44M44 24H40M8 24H4M38.36 9.64L35.54 12.46M12.46 35.54L9.64 38.36M38.36 38.36L35.54 35.54M12.46 12.46L9.64 9.64" stroke="#FACC15" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              {/* Cloud */}
              <div className="absolute left-0 top-6">
                <svg width="75" height="60" viewBox="0 0 75 60" fill="none">
                  <path d="M60 20C60 8.96 51.04 0 40 0C30.6 0 22.8 6.28 20.4 15C8.8 16 0 25.6 0 37.5C0 49.92 10.08 60 22.5 60H58.75C67.92 60 75.5 52.42 75.5 43.25C75.5 34.56 68.68 27.32 60 20Z" fill="#E5E7EB"/>
                </svg>
              </div>
              {/* Rain */}
              <div className="absolute bottom-0 left-0">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                  <path d="M8 10L10 18L8 26M18 6L20 18L18 30M28 10L30 18L28 26" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[60px] font-bold text-white leading-none tracking-[-3px] font-['Inter']">22°</p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex justify-around text-white">
            <div className="text-center">
              <div className="flex items-center gap-1 mb-1">
                <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
                  <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z" fill="#D1D5DB"/>
                </svg>
                <p className="text-[12px] text-[#d1d5db]">Wind</p>
              </div>
              <p className="text-[18px] font-semibold">12 <span className="text-[12px] font-normal">km/h</span></p>
            </div>
            <div className="text-center border-l border-r border-white/10 px-4">
              <div className="flex items-center gap-1 mb-1">
                <svg className="w-3 h-3" viewBox="0 0 9 12" fill="none">
                  <path d="M4.5 0C2.01 0 0 2.01 0 4.5C0 7.5 4.5 12 4.5 12C4.5 12 9 7.5 9 4.5C9 2.01 6.99 0 4.5 0Z" fill="#D1D5DB"/>
                </svg>
                <p className="text-[12px] text-[#d1d5db]">Humidity</p>
              </div>
              <p className="text-[18px] font-semibold">87 <span className="text-[12px] font-normal">%</span></p>
            </div>
            <div className="text-center">
              <div className="flex items-center gap-1 mb-1">
                <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
                  <path d="M6 0C3.79 0 2 1.79 2 4C2 6.5 6 12 6 12C6 12 10 6.5 10 4C10 1.79 8.21 0 6 0ZM6 5.5C5.17 5.5 4.5 4.83 4.5 4C4.5 3.17 5.17 2.5 6 2.5C6.83 2.5 7.5 3.17 7.5 4C7.5 4.83 6.83 5.5 6 5.5Z" fill="#D1D5DB"/>
                </svg>
                <p className="text-[12px] text-[#d1d5db]">Precip</p>
              </div>
              <p className="text-[18px] font-semibold">8.2 <span className="text-[12px] font-normal">mm</span></p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <button
            onClick={() => navigate("/schedule")}
            className="backdrop-blur-[30px] bg-white/20 rounded-[20px] h-[115px] flex flex-col items-center justify-center border border-white/20 shadow-lg"
          >
            <Calendar className="w-12 h-12 text-black/80 mb-2" />
            <p className="text-[15px] font-extrabold text-black/80 font-['Inter']">Schedule</p>
          </button>
          <button
            onClick={() => navigate("/financials")}
            className="backdrop-blur-[30px] bg-white/20 rounded-[20px] h-[115px] flex flex-col items-center justify-center border border-white/20 shadow-lg"
          >
            <DollarSign className="w-12 h-12 text-black/80 mb-2" />
            <p className="text-[15px] font-extrabold text-black/80 font-['Inter']">Financials</p>
          </button>
          <button
            onClick={() => navigate("/insights")}
            className="backdrop-blur-[30px] bg-white/20 rounded-[20px] h-[115px] flex flex-col items-center justify-center border border-white/20 shadow-lg"
          >
            <BarChart3 className="w-12 h-12 text-black/80 mb-2" />
            <p className="text-[15px] font-extrabold text-black/80 font-['Inter']">Insights</p>
          </button>
        </div>

        <button
          onClick={handlePress}
          className="w-full mb-6 bg-emerald-700/80 hover:bg-emerald-800 text-white py-3 rounded-[16px] font-bold border border-white/20"
        >
          Test Backend Connection
        </button>

        {/* Recent Projects */}
        <div>
          <h3 className="text-[20px] font-extrabold text-white mb-4 font-['Inter']">Recent Project</h3>

          {/* Project Cards */}
          {[
            { title: "RICE", phase: "Land Preparation", date: "Tue Dec 02 2025", days: 1 },
            { title: "CORN", phase: "Land Preparation", date: "Tue Dec 02 2025", days: 1 },
            { title: "Coconut", phase: "Land Preparation", date: "Tue Dec 02 2025", days: 1 },
          ].map((project, index) => (
            <div
              key={index}
              className="backdrop-blur-[30px] bg-white/20 rounded-[20px] p-4 mb-3 border border-white/20 shadow-lg cursor-pointer"
              onClick={() => navigate("/farm-cycle")}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-[24px] font-extrabold text-black/80 font-['Inter']">{project.title}</h4>
                  <p className="text-[17px] text-black/80 font-['Inter']">{project.phase}</p>
                  <p className="text-[15px] text-black/80 font-['Inter']">Started: {project.date}</p>
                </div>
                <div className="bg-[rgba(88,130,30,0.83)] opacity-70 rounded-[15px] w-[55px] h-[55px] flex flex-col items-center justify-center">
                  <p className="text-[24px] font-extrabold text-white leading-none font-['Inter']">{project.days}</p>
                  <p className="text-[13px] font-extrabold text-white font-['Inter']">Days</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
