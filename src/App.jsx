import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "./css/Override.css";
import "primeicons/primeicons.css";
import OverviewSlides from "../src/pages/OverviewSlides";
import EditSlidePage from "./pages/EditSlidePage";
import CreateSlide from "./pages/CreateSlidePage";
import CreateUser from "./pages/CreateUser";
import Createscreens from "./pages/CreateScreen";
import ViewScreen from "./pages/ViewScreen.jsx";
import Sidenav from "./components/SideNav";
import Login from "./pages/Login.jsx";
import EditScreen from "./pages/EditScreen";
import Dashboard from "./pages/Dashboard";
import RequireAuth from "./components/RequireAuth";
import Playlists from "./pages/OverviewPlaylists.jsx";
import PlaylistManager from "./pages/PlaylistManager.jsx";
import OverviewScreens from "./pages/OverviewScreens";
import OverviewUsers from "./pages/OverviewUsers";
import OverviewRaspberrys from "./pages/OverviewRaspberrys";
import OverviewEducations from "./pages/OverviewEducations";
import EditUser from "./pages/EditUser";
import OverviewBreakTimes from "./pages/OverviewBreakTimes.jsx";
import CreateBreakTime from "./pages/CreateBreakTime.jsx";
import EditBreakTime from "./pages/EditBreakTime.jsx"

function App() {
  const location = useLocation();
  const showSidenav =
    location.pathname !== "/login" &&
    !location.pathname.startsWith("/bekijkscherm");

  return (
    <div style={{ display: "flex" }}>
      {showSidenav && <Sidenav />}
      <div style={{ flex: 1 }}>
        <RequireAuth>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Dashboard />} />
            <Route path="/schermen" element={<OverviewScreens />} />
            <Route
              path="/schermen/aanpassen/:screenId"
              element={<EditScreen />}
            />
            <Route path="/schermen/aanmaken" element={<Createscreens />} />
            <Route path="/bekijkscherm/:screenId" element={<ViewScreen />} />
            <Route path="/gebruikers" element={<OverviewUsers />} />
            <Route path="/gebruikers/aanmaken" element={<CreateUser />} />
            <Route path="/gebruikers/bewerken/:userId" element={<EditUser />} />
            <Route path="/raspberries" element={<OverviewRaspberrys />} />
            <Route path="/Slide" element={<OverviewSlides />} />
            <Route path="/Slide/aanmaken" element={<CreateSlide />} />
            <Route path="/Slide/Edit" element={<EditSlidePage />} />
            <Route path="/Pauzes" element={<OverviewBreakTimes />} />
            <Route path="/Pauzes/aanmaken" element={<CreateBreakTime />} />
            <Route path="/Pauzes/bewerken/:breakId" element={<EditBreakTime />} />
            {/* <Route path="/opleidingen" element={<Education />} /> */}
            <Route path="Playlists">
              <Route index element={<Playlists />} />
              <Route path="create" element={<PlaylistManager />} />
              <Route path="edit/:id" element={<PlaylistManager />} />
            </Route>
            <Route path="/opleidingen" element={<OverviewEducations />} />
          </Routes>
        </RequireAuth>
      </div>
    </div>
  );
}

export default function WrappedApp() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
