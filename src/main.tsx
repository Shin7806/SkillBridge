import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { AuthProvider } from "./lib/auth";
import App from "./App";
import "./styles.css";

// Supabase falls back to the Site URL (the landing page) when a return address isn't on its allow-list.
// Send those sign-ins through the callback route so people reach the app, not the landing page.
if (window.location.pathname === "/") {
  const { search, hash } = window.location;
  const isAuthReturn = new URLSearchParams(search).has("code") || /[?&#]error_description=/.test(search + hash);
  if (isAuthReturn) window.history.replaceState(null, "", `/auth/callback${search}${hash}`);
}

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: true } },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <App />
          <Toaster theme="dark" position="top-center" closeButton toastOptions={{ style: { background: "var(--popover)", border: "1px solid var(--border)", color: "var(--foreground)" } }} />
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
