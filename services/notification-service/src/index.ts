import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import {
  startConsumer,
  addWebSocketClient,
  removeWebSocketClient,
} from "./consumer";

const app = new Elysia()
  .use(
    swagger({
      documentation: {
        info: {
          title: "Notification Service API",
          version: "1.0.0",
          description: "API for notifications and real-time WebSocket updates",
        },
        tags: [
          { name: "Health", description: "Health check" },
          { name: "WebSocket", description: "Real-time notification stream" },
        ],
      },
    }),
  )
  .get("/health", () => ({ status: "ok", service: "notification-service" }), {
    detail: {
      tags: ["Health"],
      summary: "Health check",
      description: "Returns service health status",
    },
  })
  .ws("/ws/notifications", {
    open(ws) {
      console.log("WebSocket client connected");
      addWebSocketClient(ws);
    },
    close(ws) {
      console.log("WebSocket client disconnected");
      removeWebSocketClient(ws);
    },
    message(ws, message) {
      console.log("Received message from client:", message);
    },
  })
  .listen(3003);

startConsumer().catch(console.error);
console.log(`Notification Service running on port ${app.server?.port}`);
