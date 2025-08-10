import { useState } from "react";
import Sidebar from "./components/Sidebar";
import CourseCard from "./components/CourseCard";
import ProductInventory from "./components/ProductInventory";
import AnalyticsChart from "./components/AnalyticsChart";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

function App() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div class="flex">
      <div
        className={`p-4 trasition-all duration-300 ${
          collapsed ? "ml-20" : "ml-64"
        } flex-1`}
      >
        <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
        <header className="flex justify-between items-center p-4 transition-transform duration-300 translate-y-0">
          <h1 class="text-2xl text-gray-900">
            Good Morning, <span class="font-bold">Jone Doe</span>
          </h1>
          <div className="flex items-center space-x-4 ml-auto mr-5">
            <div className="relative w-16 h-16 shadow-xl rounded-full">
              <img
                alt="Profile Picture"
                className="rounded-full object-cover shadow-lg w-16 h-16"
                src="../profile.jpg"
              />
            </div>
            <div className="text-left text-xl mr-2">
              <p className="text-xl font-bold text-gray-900">Jone Doe</p>
              <p className="text-sm text-gray-900 font-normal">
                Joined: Dec 12, 2025
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                className="p-2 rounded-md text-black hover:bg-gray-100 focus:outline-none"
                aria-label="Notifications"
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  className="w-10 h-9"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M289.7 403c-6.1 0-11.4 4.2-12.7 10.2-1 4.5-2.7 8.2-5 10.9-1.3 1.5-5.1 5.9-16.1 5.9-11 0-14.8-4.5-16.1-5.9-2.3-2.7-4-6.4-5-10.9-1.3-6-6.6-10.2-12.7-10.2-8.4 0-14.5 7.8-12.7 15.9 5 22.3 21 37.1 46.5 37.1s41.5-14.7 46.5-37.1c1.8-8.1-4.4-15.9-12.7-15.9zM412 352.2c-15.4-20.3-45.7-32.2-45.7-123.1 0-93.3-41.2-130.8-79.6-139.8-3.6-.9-6.2-2.1-6.2-5.9v-2.9c0-13.3-10.8-24.6-24-24.6h-.6c-13.2 0-24 11.3-24 24.6v2.9c0 3.7-2.6 5-6.2 5.9-38.5 9.1-79.6 46.5-79.6 139.8 0 90.9-30.3 102.7-45.7 123.1-9.9 13.1-.5 31.8 15.9 31.8h280.1c16.1 0 25.4-18.8 15.6-31.8zm-39 5.8H139.8c-3.8 0-5.8-4.4-3.3-7.3 7-8 14.7-18.5 21-33.4 9.6-22.6 14.3-51.5 14.3-88.2 0-37.3 7-66.5 20.9-86.8 12.4-18.2 27.9-25.1 38.7-27.6 8.4-2 14.4-5.8 18.6-10.5 3.2-3.6 8.7-3.8 11.9-.2 5.1 5.7 12 9.1 18.8 10.7 10.8 2.5 26.3 9.4 38.7 27.6 13.9 20.3 20.9 49.5 20.9 86.8 0 36.7 4.7 65.6 14.3 88.2 6.5 15.2 14.4 25.9 21.5 33.9 2.2 2.7.4 6.8-3.1 6.8z" />
                </svg>
              </button>
              <button
                className="p-2 rounded-md text-black hover:bg-gray-100 focus:outline-none"
                aria-label="Settings"
              >
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth={0}
                  viewBox="0 0 512 512"
                  className="w-7 h-9"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M487.4 315.7l-42.6-24.6c4.3-23.2 4.3-47 0-70.2l42.6-24.6c4.9-2.8 7.1-8.6 5.5-14-11.1-35.6-30-67.8-54.7-94.6-3.8-4.1-10-5.1-14.8-2.3L380.8 110c-17.9-15.4-38.5-27.3-60.8-35.1V25.8c0-5.6-3.9-10.5-9.4-11.7-36.7-8.2-74.3-7.8-109.2 0-5.5 1.2-9.4 6.1-9.4 11.7V75c-22.2 7.9-42.8 19.8-60.8 35.1L88.7 85.5c-4.9-2.8-11-1.9-14.8 2.3-24.7 26.7-43.6 58.9-54.7 94.6-1.7 5.4.6 11.2 5.5 14L67.3 221c-4.3 23.2-4.3 47 0 70.2l-42.6 24.6c-4.9 2.8-7.1 8.6-5.5 14 11.1 35.6 30 67.8 54.7 94.6 3.8 4.1 10 5.1 14.8 2.3l42.6-24.6c17.9 15.4 38.5 27.3 60.8 35.1v49.2c0 5.6 3.9 10.5 9.4 11.7 36.7 8.2 74.3 7.8 109.2 0 5.5-1.2 9.4-6.1 9.4-11.7v-49.2c22.2-7.9 42.8-19.8 60.8-35.1l42.6 24.6c4.9 2.8 11 1.9 14.8-2.3 24.7-26.7 43.6-58.9 54.7-94.6 1.5-5.5-.7-11.3-5.6-14.1zM256 336c-44.1 0-80-35.9-80-80s35.9-80 80-80 80 35.9 80 80-35.9 80-80 80z" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        <CourseCard />
        <ProductInventory />
        <AnalyticsChart />
      </div>
    </div>
  );
}

export default App;
