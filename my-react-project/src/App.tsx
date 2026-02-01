import SideNavBar from "./navbar/SideNavBar"
import { BrowserRouter, createBrowserRouter, RouterProvider, Outlet } from "react-router-dom"
import Home from "./pages/home/Home"
import VideoContainer from "./pages/video/VideoContainer";
import { useState } from "react";
import TopNavBar from "./navbar/TopNavBar";
import Tickets from "./pages/ticket/tickets";
import Profile from "./pages/profile/Profile";

function App() {

  const Layout = () => {
    const [openSidebar, setOpenSidebar] = useState(false);
    return (
      <div className="w-full min-h-screen bg-linear-to-b from-[#00033D] from-35% via-[#0600AB] via-90% to-[#061963] to-100% flex text-white">
        <SideNavBar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />

        <div className="flex flex-col flex-1">
          <TopNavBar onMenuClick={() => setOpenSidebar(true)} />
          <main className="flex-1 overflow-y-auto">
            <Outlet />
          </main>
        </div>

      </div>
    );
  };

  const router = createBrowserRouter([
    {
      path: "/",
      // eslint-disable-next-line react-hooks/static-components
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "/profile",
          element: <Profile />
        },
        {
          path: "/tickets",
          element: <Tickets />
        },
        {
          path: "/videos",
          element: <VideoContainer />
        },
      ]
    }
  ])
  return (
    <RouterProvider router={router} />
  )
}

export default App
