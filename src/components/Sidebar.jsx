export default function Sidebar({ collapsed, setCollapsed }) {
  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  return (
    <aside
      id="logo-sidebar"
      className={`fixed top-0 left-4 z-40 h-screen transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      } bg-white`}
      aria-label="Sidebar"
    >
      <div className="flex items-center justify-between p-4">
        {!collapsed && (
          <a href="#" className="flex items-center">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmUlw6PKGN7FkXxvjqHwyGhAow1Hf5XccGXA&s"
              className="h-10 me-3 sm:h-7"
              alt="Flowbite Logo"
            />
            <span className="self-center text-2xl font-bold whitespace-nowrap text-gray-900">
              NSTYLE
            </span>
          </a>
        )}
        <button
          className="flex items-center p-2 text-gray-900 rounded-lg hover:bg-gray-100 group"
          aria-label="Toggle Sidebar"
          onClick={toggleSidebar}
        >
          {collapsed ? (
            <svg
              className="w-10 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 5l7 7-7 7M5 5l7 7-7 7"
              />
            </svg>
          ) : (
            <svg
              className="w-10 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
              />
            </svg>
          )}
        </button>
      </div>
      <div className="h-full px-3 py-4 overflow-y-auto">
        <ul className="space-y-9">
          {/* Dashboard */}
          <li>
            <a
              href="#"
              className={`flex items-center p-2 text-gray-900 rounded-lg hover:bg-gray-100 group ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <svg
                className="w-10 h-10 text-gray-900 transition duration-75 group-hover:text-gray-900"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 22 21"
              >
                <path d="M16.975 11H10V4.025a1 1 0 0 0-1.066-.998 8.5 8.5 0 1 0 9.039 9.039.999.999 0 0 0-1-1.066h.002Z" />
                <path d="M12.5 0c-.157 0-.311.01-.565.027A1 1 0 0 0 11 1.02V10h8.975a1 1 0 0 0 1-.935c.013-.188.028-.374.028-.565A8.51 8.51 0 0 0 12.5 0Z" />
              </svg>
              {!collapsed && <span className="ms-3 text-xl">Dashboard</span>}
            </a>
          </li>

          {/* Kanban */}
          <li>
            <a
              href="#"
              className={`flex items-center p-2 text-gray-900 rounded-lg hover:bg-gray-100 group ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <svg
                className="w-10 h-8 text-gray-900 transition duration-75 group-hover:text-gray-900"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 18 18"
              >
                <path d="M6.143 0H1.857A1.857 1.857 0 0 0 0 1.857v4.286C0 7.169.831 8 1.857 8h4.286A1.857 1.857 0 0 0 8 6.143V1.857A1.857 1.857 0 0 0 6.143 0Zm10 0h-4.286A1.857 1.857 0 0 0 10 1.857v4.286C10 7.169 10.831 8 11.857 8h4.286A1.857 1.857 0 0 0 18 6.143V1.857A1.857 1.857 0 0 0 16.143 0Zm-10 10H1.857A1.857 1.857 0 0 0 0 11.857v4.286C0 17.169.831 18 1.857 18h4.286A1.857 1.857 0 0 0 8 16.143v-4.286A1.857 1.857 0 0 0 6.143 10Zm10 0h-4.286A1.857 1.857 0 0 0 10 11.857v4.286c0 1.026.831 1.857 1.857 1.857h4.286A1.857 1.857 0 0 0 18 16.143v-4.286A1.857 1.857 0 0 0 16.143 10Z" />
              </svg>
              {!collapsed && (
                <>
                  <span className="flex-1 ms-3 text-xl whitespace-nowrap">
                    Kanban
                  </span>
                  <span className="inline-flex items-center justify-center px-2 ml-3 text-sm font-medium text-green-800 bg-green-100 rounded-2xl">
                    Pro
                  </span>
                </>
              )}
            </a>
          </li>

          {/* Inbox */}
          <li>
            <a
              href="#"
              className={`flex items-center p-2 text-gray-900 rounded-lg hover:bg-gray-100 group ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <svg
                className="w-10 h-9 text-gray-900 transition duration-75 group-hover:text-gray-900"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="m17.418 3.623-.018-.008a6.713 6.713 0 0 0-2.4-.569V2h1a1 1 0 1 0 0-2h-2a1 1 0 0 0-1 1v2H9.89A6.977 6.977 0 0 1 12 8v5h-2V8A5 5 0 1 0 0 8v6a1 1 0 0 0 1 1h8v4a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-4h6a1 1 0 0 0 1-1V8a5 5 0 0 0-2.582-4.377ZM6 12H4a1 1 0 0 1 0-2h2a1 1 0 0 1 0 2Z" />
              </svg>
              {!collapsed && (
                <>
                  <span className="flex-1 ms-3 text-xl whitespace-nowrap">
                    Inbox
                  </span>
                  <span className="inline-flex items-center justify-center w-3 h-3 p-3 ml-3 text-sm font-medium text-blue-800 bg-blue-100 rounded-2xl">
                    8+
                  </span>
                </>
              )}
            </a>
          </li>

          {/* Users */}
          <li>
            <a
              href="#"
              className={`flex items-center p-2 text-gray-900 rounded-lg hover:bg-gray-100 group ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <svg
                className="w-10 h-8 text-gray-900 transition duration-75 group-hover:text-gray-900"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 20 18"
              >
                <path d="M14 2a3.963 3.963 0 0 0-1.4.267 6.439 6.439 0 0 1-1.331 6.638A4 4 0 1 0 14 2Zm1 9h-1.264A6.957 6.957 0 0 1 15 15v2a2.97 2.97 0 0 1-.184 1H19a1 1 0 0 0 1-1v-1a5.006 5.006 0 0 0-5-5ZM6.5 9a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM8 10H5a5.006 5.006 0 0 0-5 5v2a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-2a5.006 5.006 0 0 0-5-5Z" />
              </svg>
              {!collapsed && (
                <>
                  <span className="flex-1 ms-3 text-xl whitespace-nowrap">
                    Users
                  </span>
                  <span className="inline-flex items-center justify-center px-2 ml-3 text-sm font-medium text-yellow-800 bg-yellow-100 rounded-2xl">
                    100+
                  </span>
                </>
              )}
            </a>
          </li>

          {/* Products */}
          <li>
            <a
              href="#"
              className={`flex items-center p-2 text-gray-900 rounded-lg hover:bg-gray-100 group ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <svg
                className="w-10 h-8 text-gray-900 transition duration-75 group-hover:text-gray-900"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 18 20"
              >
                <path d="M17 5.923A1 1 0 0 0 16 5h-3V4a4 4 0 1 0-8 0v1H2a1 1 0 0 0-1 .923L.086 17.846A2 2 0 0 0 2.08 20h13.84a2 2 0 0 0 1.994-2.153L17 5.923ZM7 9a1 1 0 0 1-2 0V7h2v2Zm0-5a2 2 0 1 1 4 0v1H7V4Zm6 5a1 1 0 1 1-2 0V7h2v2Z" />
              </svg>
              {!collapsed && (
                <>
                  <span className="flex-1 ms-3 text-xl whitespace-nowrap">
                    Products
                  </span>
                  <span className="inline-flex items-center justify-center px-2 ml-3 text-sm font-medium text-red-800 bg-red-100 rounded-2xl">
                    Brand
                  </span>
                </>
              )}
            </a>
          </li>

          {/* Messages */}
          <li>
            <a
              href="#"
              className={`flex items-center p-2 text-gray-900 rounded-lg hover:bg-gray-100 group ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth={0}
                viewBox="0 0 512 512"
                className="w-10 h-8 text-gray-900 group-hover:text-gray-900"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z" />
              </svg>
              {!collapsed && (
                <>
                  <span className="flex-1 ms-3 text-xl whitespace-nowrap">
                    Messages
                  </span>
                  <span className="inline-flex items-center justify-center px-2 ml-3 text-sm font-medium text-yellow-800 bg-yellow-100 rounded-2xl">
                    10+
                  </span>
                </>
              )}
            </a>
          </li>

          {/* Projects */}
          <li>
            <a
              href="#"
              className={`flex items-center p-2 text-gray-900 rounded-lg hover:bg-gray-100 group ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth={0}
                viewBox="0 0 512 512"
                className="w-10 h-8 text-gray-900 group-hover:text-gray-900"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M464 128H272l-64-64H48C21.49 64 0 85.49 0 112v288c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V176c0-26.51-21.49-48-48-48z" />
              </svg>
              {!collapsed && (
                <>
                  <span className="flex-1 ms-3 text-xl whitespace-nowrap">
                    Projects
                  </span>
                  <span className="inline-flex items-center justify-center px-2 ml-3 text-sm font-medium text-green-800 bg-green-100 rounded-2xl">
                    Pro
                  </span>
                </>
              )}
            </a>
          </li>

          {/* Settings */}
          <li>
            <a
              href="#"
              className={`flex items-center p-2 text-gray-900 rounded-lg hover:bg-gray-100 group ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth={0}
                viewBox="0 0 512 512"
                className="w-10 h-8 text-gray-900 group-hover:text-gray-900"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M487.4 315.7l-42.6-24.6c4.3-23.2 4.3-47 0-70.2l42.6-24.6c4.9-2.8 7.1-8.6 5.5-14-11.1-35.6-30-67.8-54.7-94.6-3.8-4.1-10-5.1-14.8-2.3L380.8 110c-17.9-15.4-38.5-27.3-60.8-35.1V25.8c0-5.6-3.9-10.5-9.4-11.7-36.7-8.2-74.3-7.8-109.2 0-5.5 1.2-9.4 6.1-9.4 11.7V75c-22.2 7.9-42.8 19.8-60.8 35.1L88.7 85.5c-4.9-2.8-11-1.9-14.8 2.3-24.7 26.7-43.6 58.9-54.7 94.6-1.7 5.4.6 11.2 5.5 14L67.3 221c-4.3 23.2-4.3 47 0 70.2l-42.6 24.6c-4.9 2.8-7.1 8.6-5.5 14 11.1 35.6 30 67.8 54.7 94.6 3.8 4.1 10 5.1 14.8 2.3l42.6-24.6c17.9 15.4 38.5 27.3 60.8 35.1v49.2c0 5.6 3.9 10.5 9.4 11.7 36.7 8.2 74.3 7.8 109.2 0 5.5-1.2 9.4-6.1 9.4-11.7v-49.2c22.2-7.9 42.8-19.8 60.8-35.1l42.6 24.6c4.9 2.8 11 1.9 14.8-2.3 24.7-26.7 43.6-58.9 54.7-94.6 1.5-5.5-.7-11.3-5.6-14.1zM256 336c-44.1 0-80-35.9-80-80s35.9-80 80-80 80 35.9 80 80-35.9 80-80 80z" />
              </svg>
              {!collapsed && (
                <span className="flex-1 ms-3 text-xl whitespace-nowrap">
                  Settings
                </span>
              )}
            </a>
          </li>

          {/* Sign In */}
          <li>
            <a
              href="#"
              className={`flex items-center p-2 text-gray-900 rounded-lg hover:bg-gray-100 group ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <svg
                className="w-10 h-8 text-gray-900 transition duration-75 group-hover:text-gray-900"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 18 16"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M1 8h11m0 0L8 4m4 4-4 4m4-11h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3"
                />
              </svg>
              {!collapsed && (
                <>
                  <span className="flex-1 ms-3 text-xl whitespace-nowrap">
                    Sign In
                  </span>
                  <span className="inline-flex items-center justify-center px-2 ml-3 text-sm font-medium text-yellow-800 bg-yellow-100 rounded-2xl">
                    1000+
                  </span>
                </>
              )}
            </a>
          </li>
          {/* Sign Up */}
          <li>
            <a
              href="#"
              className={`flex items-center p-2 text-gray-900 rounded-lg hover:bg-gray-100 group ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <svg
                className="w-10 h-8 text-gray-900 transition duration-75 group-hover:text-gray-900"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M5 5V.13a2.96 2.96 0 0 0-1.293.749L.879 3.707A2.96 2.96 0 0 0 .13 5H5Z" />
                <path d="M6.737 11.061a2.961 2.961 0 0 1 .81-1.515l6.117-6.116A4.839 4.839 0 0 1 16 2.141V2a1.97 1.97 0 0 0-1.933-2H7v5a2 2 0 0 1-2 2H0v11a1.969 1.969 0 0 0 1.933 2h12.134A1.97 1.97 0 0 0 16 18v-3.093l-1.546 1.546c-.413.413-.94.695-1.513.81l-3.4.679a2.947 2.947 0 0 1-1.85-.227 2.96 2.96 0 0 1-1.635-3.257l.681-3.397Z" />
                <path d="M8.961 16a.93.93 0 0 0 .189-.019l3.4-.679a.961.961 0 0 0 .49-.263l6.118-6.117a2.884 2.884 0 0 0-4.079-4.078l-6.117 6.117a.96.96 0 0 0-.263.491l-.679 3.4A.961.961 0 0 0 8.961 16Zm7.477-9.8a.958.958 0 0 1 .68-.281.961.961 0 0 1 .682 1.644l-.315.315-1.36-1.36.313-.318Zm-5.911 5.911 4.236-4.236 1.359 1.359-4.236 4.237-1.7.339.341-1.699Z" />
              </svg>
              {!collapsed && (
                <>
                  <span className="flex-1 ms-3 text-xl whitespace-nowrap">
                    Sign Up
                  </span>
                  <span className="inline-flex items-center justify-center px-2 ml-3 text-sm font-medium text-red-800 bg-red-100 rounded-2xl">
                    40+
                  </span>
                </>
              )}
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}
