/** SOSANYA STYLE REMINDER — The Next.js App Router preserves clear escape routes across every audience journey. */
import Home from "./pages/Home";

/**
 * Legacy compatibility entry retained while the App Router owns public routes
 * through the root-level /app directory.
 */
export default function App() {
  return <Home />;
}
