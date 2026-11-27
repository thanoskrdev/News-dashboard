import { Routes, Route, Navigate } from "react-router-dom"
import { AppLayout } from "./components/app-layout"
import { OverviewPage } from "./modules/overview";
import { FootballPage } from "./modules/sports/football/FootballPage";
import { BasketballPage }  from "./modules/sports/basketball/BasketballPage";
import  { TennisPage }  from "./modules/sports/tennis/TennisPage";
import { GamingPage } from "./modules/gaming/GamingPage";
import { WeatherPage } from "./modules/weather";



export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/overview" replace />} />
        <Route path="/overview" element={<OverviewPage />} />

        <Route path="/sports">
          <Route path="football" element={<FootballPage />} />
          <Route path="basketball" element={<BasketballPage />} />
          <Route path="tennis" element={<TennisPage />} />
          <Route index element={<Navigate to="football" replace />} />
        </Route>

        <Route path="/hobbies">
          <Route path="gaming" element={<GamingPage />} />
          <Route index element={<Navigate to="gaming" replace />} />
        </Route>

        <Route path="/weather" element={<WeatherPage />} />

        <Route path="*" element={<Navigate to="/overview" replace />} />
      </Route>
    </Routes>
  );
}