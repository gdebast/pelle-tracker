import { beforeMount } from "@playwright/experimental-ct-react/hooks";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "../src/index.css";

// Every mounted component gets a fresh QueryClient with retries disabled,
// otherwise a failing request is retried 3 times and the error state appears late.
beforeMount(async ({ App }) => {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return (
    <QueryClientProvider client={client}>
      <App />
    </QueryClientProvider>
  );
});
