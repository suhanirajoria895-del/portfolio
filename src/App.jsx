import { Analytics } from '@vercel/analytics/react';
import Home from "./home/Home.jsx";
import RoadFooter from "./components/RoadFooter.jsx";

export default function App() {
  return (
    <>
      <Home />
      <RoadFooter />
      <Analytics />
    </>
  );
}
