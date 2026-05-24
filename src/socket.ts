import { db, getOrCreatePlayerId } from "./firebase";
import { ref, onValue, set, update, get } from "firebase/database";

const colors = ["#ef4444", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", "#06b6d4", "#14b8a6"];

class FirebaseSocketWrapper {
  private listeners: { [event: string]: Function[] } = {};
  private cachedState: any = null;

  constructor() {
    const roomRef = ref(db, "globalRoom");
    onValue(roomRef, (snapshot) => {
      const data = snapshot.val();
      const previousState = this.cachedState;
      this.cachedState = data;

      const state = {
        gameState: data?.gameState || "lobby",
        activeCategory: data?.activeCategory || null,
        activePlayers: data?.activePlayers || [],
        gameMode: data?.gameMode || "competitive",
        sessionHistory: data?.sessionHistory || [],
        currentPlayerIdx: data?.currentPlayerIdx ?? 0,
        revealedRanks: data?.revealedRanks || [],
        revealedByPlayer: data?.revealedByPlayer || {}
      };

      // Call state_update listeners
      if (this.listeners["state_update"]) {
        this.listeners["state_update"].forEach((cb) => cb(state));
      }

      // Check if room was cleared
      const prevPlayersCount = previousState?.activePlayers?.length || 0;
      const newPlayersCount = data?.activePlayers?.length || 0;
      if (prevPlayersCount > 0 && newPlayersCount === 0) {
        if (this.listeners["room_cleared"]) {
          this.listeners["room_cleared"].forEach((cb) => cb());
        }
      }
    });
  }

  on(event: string, callback: Function) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);

    if (event === "state_update" && this.cachedState) {
      const state = {
        gameState: this.cachedState.gameState || "lobby",
        activeCategory: this.cachedState.activeCategory || null,
        activePlayers: this.cachedState.activePlayers || [],
        gameMode: this.cachedState.gameMode || "competitive",
        sessionHistory: this.cachedState.sessionHistory || [],
        currentPlayerIdx: this.cachedState.currentPlayerIdx ?? 0,
        revealedRanks: this.cachedState.revealedRanks || [],
        revealedByPlayer: this.cachedState.revealedByPlayer || {}
      };
      callback(state);
    }
  }

  off(event: string, callback?: Function) {
    if (!callback) {
      this.listeners[event] = [];
      return;
    }
    if (this.listeners[event]) {
      this.listeners[event] = this.listeners[event].filter((cb) => cb !== callback);
    }
  }

  async emit(event: string, data?: any) {
    const roomRef = ref(db, "globalRoom");

    if (event === "join_game") {
      const playerName = data as string;
      const playerId = getOrCreatePlayerId();

      const snapshot = await get(roomRef);
      const currentRoom = snapshot.val() || {};
      const players = currentRoom.activePlayers ? [...currentRoom.activePlayers] : [];

      const existingIdx = players.findIndex((p: any) => p.id === playerId);
      if (existingIdx === -1) {
        players.push({
          id: playerId,
          name: playerName,
          score: 0,
          strikes: 0,
          color: colors[players.length % colors.length],
          isEliminated: false
        });
      } else {
        players[existingIdx].name = playerName;
      }

      await update(roomRef, { activePlayers: players });
    } 
    else if (event === "start_game") {
      const { category, mode } = data;
      const snapshot = await get(roomRef);
      const currentRoom = snapshot.val() || {};
      const players = currentRoom.activePlayers ? [...currentRoom.activePlayers] : [];

      const resetPlayers = players.map((p: any) => ({
        ...p,
        score: 0,
        strikes: 0,
        isEliminated: false
      }));

      await set(roomRef, {
        gameState: "playing",
        activeCategory: category,
        activePlayers: resetPlayers,
        gameMode: mode,
        sessionHistory: [],
        currentPlayerIdx: 0,
        revealedRanks: [],
        revealedByPlayer: {}
      });
    } 
    else if (event === "sync_state") {
      await update(roomRef, data);
    } 
    else if (event === "clear_users") {
      await set(roomRef, {
        gameState: "lobby",
        activeCategory: null,
        activePlayers: [],
        gameMode: "competitive",
        sessionHistory: [],
        currentPlayerIdx: 0,
        revealedRanks: [],
        revealedByPlayer: {}
      });
    } 
    else if (event === "request_sync") {
      if (this.listeners["state_update"] && this.cachedState) {
        const state = {
          gameState: this.cachedState.gameState || "lobby",
          activeCategory: this.cachedState.activeCategory || null,
          activePlayers: this.cachedState.activePlayers || [],
          gameMode: this.cachedState.gameMode || "competitive",
          sessionHistory: this.cachedState.sessionHistory || [],
          currentPlayerIdx: this.cachedState.currentPlayerIdx ?? 0,
          revealedRanks: this.cachedState.revealedRanks || [],
          revealedByPlayer: this.cachedState.revealedByPlayer || {}
        };
        this.listeners["state_update"].forEach((cb) => cb(state));
      }
    }
  }
}

export const socket = new FirebaseSocketWrapper();
