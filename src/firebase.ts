import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAWZs8JjeRpDt5h1NtzWluQGKcv5vorKOI",
  authDomain: "palpite-67ac2.firebaseapp.com",
  projectId: "palpite-67ac2",
  storageBucket: "palpite-67ac2.firebasestorage.app",
  messagingSenderId: "755167960442",
  appId: "1:755167960442:web:8fa9737e9ee23e58b28ac3",
  measurementId: "G-CLKKYB78YJ",
  databaseURL: "https://palpite-67ac2-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);

// Helper to get or generate player ID
export function getOrCreatePlayerId(): string {
  let playerId = localStorage.getItem("top10_player_id");
  if (!playerId) {
    playerId = "player_" + Math.random().toString(36).substring(2, 11);
    localStorage.setItem("top10_player_id", playerId);
  }
  return playerId;
}
