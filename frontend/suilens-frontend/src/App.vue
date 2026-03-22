<template>
  <v-app>
    <v-main>
      <HelloWorld :notifications="notifications" />
    </v-main>
    <AppFooter />
  </v-app>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import HelloWorld from "./components/HelloWorld.vue";
import AppFooter from "./components/AppFooter.vue";

const notifications = ref([]);

const NOTIFICATION_WS_URL =
  import.meta.env.VITE_NOTIFICATION_WS_URL || "ws://localhost:3003/ws/notifications";

let ws = null;

function connectWebSocket() {
  ws = new WebSocket(NOTIFICATION_WS_URL);

  ws.onopen = () => console.log("WebSocket connected");

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    notifications.value.unshift({
      data: {
        lensName: data.lensName,
        customerName: data.customerName,
      },
      timestamp: data.timestamp,
    });
  };

  ws.onclose = () => {
    console.log("WebSocket disconnected, reconnecting in 3s...");
    setTimeout(connectWebSocket, 3000);
  };

  ws.onerror = (err) => console.error("WebSocket error:", err);
}

onMounted(() => connectWebSocket());
onUnmounted(() => {
  if (ws) ws.close();
});
</script>