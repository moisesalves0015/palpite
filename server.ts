import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { createServer as createHttpServer } from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for parsing JSON
app.use(express.json());



// --- MULTIPLAYER GLOBAL STATE ---
const colors = ["#ef4444", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", "#06b6d4", "#14b8a6"];
let nextColorIdx = 0;

let globalState: any = {
  gameState: "lobby", // 'lobby', 'playing', 'podium'
  activeCategory: null,
  activePlayers: [], // array of Player objects
  gameMode: "competitive",
  sessionHistory: [],
  currentPlayerIdx: 0,
  revealedRanks: [],
  revealedByPlayer: {}
};

function broadcastState(io: Server) {
  io.emit("state_update", globalState);
}

// Configure Vite middleware in development vs static setup in production
async function setupServer() {
  const httpServer = createHttpServer(app);
  const io = new Server(httpServer, {
    cors: { origin: "*" }
  });

  io.on("connection", (socket) => {
    console.log(`[Socket] Jogador conectado: ${socket.id}`);
    
    // Envia o estado atual assim que conecta
    socket.emit("state_update", globalState);

    socket.on("join_game", (playerName: string) => {
      // Check se já existe
      const existing = globalState.activePlayers.find((p: any) => p.id === socket.id);
      if (!existing) {
        globalState.activePlayers.push({
          id: socket.id,
          name: playerName,
          score: 0,
          strikes: 0,
          color: colors[nextColorIdx % colors.length],
          isEliminated: false
        });
        nextColorIdx++;
        broadcastState(io);
      }
    });

    socket.on("start_game", ({ category, mode }: { category: any, mode: any }) => {
      globalState.activeCategory = category;
      globalState.gameMode = mode;
      globalState.gameState = "playing";
      globalState.sessionHistory = [];
      globalState.revealedRanks = [];
      globalState.revealedByPlayer = {};
      globalState.currentPlayerIdx = 0;
      
      // Reseta os status dos jogadores
      globalState.activePlayers = globalState.activePlayers.map((p: any) => ({
        ...p, score: 0, strikes: 0, isEliminated: false
      }));

      broadcastState(io);
    });

    socket.on("submit_guess", ({ guess, player }: { guess: string, player: any }) => {
      // Para manter simples e evitar mover toda a lógica de checagem pro servidor, 
      // o cliente que acertou pode apenas emitir um "guess_result" com o acerto/erro já processado.
      // Mas a lógica ideal é o servidor processar. Vamos apenas receber o estado atualizado do cliente por enquanto
      // para facilitar a migração! (Modelo Host-less com ações transmitidas)
    });

    // Uma forma mais simples de migrar um jogo local para global rápido:
    // Os clientes processam as ações e mandam o estado novo para o servidor salvar e distribuir.
    // Como a sala é de amigos e não há risco de trapaça (anti-cheat), os clientes podem enviar "sync_state".
    socket.on("sync_state", (newState: any) => {
      // O cliente avisa que algo mudou (ex: alguém chutou, alguém passou a vez)
      globalState = { ...globalState, ...newState };
      broadcastState(io);
    });

    socket.on("clear_users", () => {
      globalState.activePlayers = [];
      io.emit("room_cleared");
      broadcastState(io);
    });

    socket.on("request_sync", () => {
      socket.emit("state_update", globalState);
    });

    socket.on("disconnect", () => {
      console.log(`[Socket] Jogador desconectado: ${socket.id}`);
      // Opcional: remover o jogador ou deixá-lo ali caso reconecte
      // globalState.activePlayers = globalState.activePlayers.filter((p: any) => p.id !== socket.id);
      // broadcastState(io);
    });
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`[Top 10 Backend] Servidor rodando em http://localhost:${PORT}`);
  });
}

setupServer();
