import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider, useParams } from "react-router-dom";
import "./index.css";
import { Layout } from "./components/Layout";
import { Overview } from "./pages/Overview";
import { Swipe } from "./pages/Swipe";
import { Matches } from "./pages/Matches";
import { Ideas } from "./pages/Ideas";
import { Idea } from "./pages/Idea";
import { Shortlist } from "./pages/Shortlist";
import { Profile } from "./pages/Profile";
import { Health } from "./pages/Health";
import { Opportunities } from "./pages/Opportunities";
import { Help } from "./pages/Help";
import { Dump } from "./pages/Dump";
import { Taste } from "./pages/Taste";
import { Faceoff } from "./pages/Faceoff";
import { Activity } from "./pages/Activity";

const qc = new QueryClient({ defaultOptions: { queries: { staleTime: 10_000, retry: 1 } } });
/** One Swipe instance per deck, so moving from one deck to the next starts from clean state. */
function SwipeRoute() {
  const deckId = useParams()["*"] || "l1";
  return <Swipe key={deckId} deckId={deckId} />;
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Overview /> },
      { path: "/dump", element: <Dump /> },
      { path: "/taste", element: <Taste /> },
      { path: "/faceoff", element: <Faceoff /> },
      { path: "/swipe/*", element: <SwipeRoute /> }, // deck ids contain "/"; a full page load can arrive with %2F decoded
      { path: "/matches", element: <Matches /> },
      { path: "/opportunities", element: <Opportunities /> },
      { path: "/activity", element: <Activity /> },
      { path: "/help", element: <Help /> },
      { path: "/help/:slug", element: <Help /> },
      { path: "/ideas", element: <Ideas /> },
      { path: "/ideas/:id", element: <Idea /> },
      { path: "/shortlist", element: <Shortlist /> },
      { path: "/profile", element: <Profile /> },
      { path: "/health", element: <Health /> },
    ],
  },
]);
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={qc}><RouterProvider router={router} /></QueryClientProvider>
  </React.StrictMode>,
);
