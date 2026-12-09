import { defineConfig } from "@neon/config/v1";

export default defineConfig({
  // Managed Better Auth signs users in. Each user's todos are scoped by their user id.
  auth: true,
  preview: {
    realtime: {
      allowedOrigins: [
        "http://localhost:3000",
        // The live site on Vercel. See "Live site on Vercel" in the README.
        "https://factory-demo-app-jet.vercel.app",
        "https://factory-demo-app-tonydang.vercel.app",
      ],
    },
  },
});
