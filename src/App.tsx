import React, { useState, useEffect } from "react";
import { ListOrdered, HelpCircle, X, ChevronRight, Sparkles, BookOpen } from "lucide-react";
import { Top10Category, Player, GameMode, GameHistoryEntry } from "./types";
import { loadCategories, saveCategories } from "./utils";
import Lobby from "./components/Lobby";
import GameBoard from "./components/GameBoard";
import Podium from "./components/Podium";
import { socket } from "./socket";

export default function App() {
  // Category cache
  const [categories, setCategories] = useState<Top10Category[]>([]);
  
  // Game session states (synced from server)
  const [gameState, setGameState] = useState<"lobby" | "playing" | "podium">("lobby");
  const [activeCategory, setActiveCategory] = useState<Top10Category | null>(null);
  const [activePlayers, setActivePlayers] = useState<Player[]>([]);
  const [gameMode, setGameMode] = useState<GameMode>("competitive");
  const [sessionHistory, setSessionHistory] = useState<GameHistoryEntry[]>([]);

  // Local state for joining
  const [hasJoined, setHasJoined] = useState(false);
  const [localName, setLocalName] = useState("");

  // Instruction overlay modal state
  const [instructionsOpen, setInstructionsOpen] = useState(false);

  // Initial load
  useEffect(() => {
    const loaded = loadCategories();
    setCategories(loaded);

    socket.on("state_update", (serverState) => {
      setGameState(serverState.gameState);
      setActiveCategory(serverState.activeCategory);
      setActivePlayers(serverState.activePlayers || []);
      setGameMode(serverState.gameMode || "competitive");
      setSessionHistory(serverState.sessionHistory || []);
    });

    socket.on("room_cleared", () => {
      setHasJoined(false);
      setLocalName("");
    });

    return () => {
      socket.off("state_update");
      socket.off("room_cleared");
    };
  }, []);

  // Sync category additions to local storage
  const handleAddCategory = (newCat: Top10Category) => {
    const updated = [newCat, ...categories];
    setCategories(updated);
    saveCategories(updated);
  };

  // Sync category deletions to local storage
  const handleDeleteCategory = (id: string) => {
    const updated = categories.filter((c) => c.id !== id);
    setCategories(updated);
    saveCategories(updated);
  };

  // Launch fresh game board session
  const handleStartGame = (players: Player[], category: Top10Category, mode: GameMode) => {
    // Send to server instead of setting locally
    socket.emit("start_game", { category, mode });
  };

  // Save session state outcomes and transfer to podium view
  const handleFinishGame = (players: Player[], history: GameHistoryEntry[]) => {
    socket.emit("sync_state", { gameState: "podium", activePlayers: players, sessionHistory: history });
  };

  // Return to setup lobby
  const handleRestartLobby = () => {
    socket.emit("sync_state", { gameState: "lobby", activeCategory: null });
  };

  const joinGlobalRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!localName.trim()) return;
    socket.emit("join_game", localName.trim());
    setHasJoined(true);
  };

  return (
    <div className="min-h-screen bg-[#05050a] text-slate-100 flex flex-col justify-between relative overflow-hidden font-sans">
      
      {/* Animated Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute -top-48 -left-48 w-[500px] h-[500px] bg-purple-900/15 rounded-full blur-[140px]"></div>
        <div className="absolute -bottom-48 -right-48 w-[500px] h-[500px] bg-indigo-900/15 rounded-full blur-[140px]"></div>
      </div>

      {/* GLOBAL BRAND STYLIZED HEADER */}
      <header className="relative z-40 flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)]">
              <ListOrdered className="w-5.5 h-5.5 text-white stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                TOP 10 ARENA
              </h1>
              <p className="text-[10px] text-indigo-400 font-mono tracking-widest uppercase">TOP 10 PALPITES • PARTY GAME</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-rules-modal"
              onClick={() => setInstructionsOpen(true)}
              className="bg-white/5 hover:bg-white/10 text-indigo-300 hover:text-white text-xs px-3.5 py-2 rounded-xl border border-white/10 transition flex items-center gap-1.5 font-bold cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-indigo-400" />
              Como Jogar?
            </button>
          </div>
        </div>
      </header>

      {/* CORE VIEW MACHINE */}
      <main className="flex-1 flex flex-col justify-start">
        {!hasJoined ? (
          <div className="flex-1 flex items-center justify-center p-4">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 max-w-md w-full shadow-2xl backdrop-blur-md">
              <h2 className="text-2xl font-bold text-center mb-6 text-white">Entrar na Sala Global</h2>
              <form onSubmit={joinGlobalRoom} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-2">
                    Seu Nome de Jogador:
                  </label>
                  <input
                    type="text"
                    required
                    value={localName}
                    onChange={(e) => setLocalName(e.target.value)}
                    placeholder="Ex: João"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white font-bold placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-3.5 rounded-xl uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)] mt-2 flex items-center justify-center gap-2 cursor-pointer"
                >
                  Entrar no Jogo
                </button>
              </form>
            </div>
          </div>
        ) : (
          <>
            {gameState === "lobby" && (
              <Lobby
                categories={categories}
                onStartGame={handleStartGame}
                onAddCategory={handleAddCategory}
                onDeleteCategory={handleDeleteCategory}
                globalPlayers={activePlayers}
              />
            )}

            {gameState === "playing" && activeCategory && (
              <GameBoard
                category={activeCategory}
                players={activePlayers}
                mode={gameMode}
                onFinishGame={handleFinishGame}
                onRestartLobby={handleRestartLobby}
                localPlayerName={localName}
              />
            )}

            {gameState === "podium" && activeCategory && (
              <Podium
                players={activePlayers}
                history={sessionHistory}
                categoryTitle={activeCategory.title}
                onRestart={handleRestartLobby}
              />
            )}
          </>
        )}
      </main>

      {/* INSTRUCTIONS MODAL CARD OVERLAY */}
      {instructionsOpen && (
        <div id="rules-overlay" className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0b0b14]/95 border border-white/10 max-w-lg w-full rounded-3xl p-6 md:p-8 shadow-2xl relative animate-scaleIn">
            <button
              id="btn-close-rules"
              onClick={() => setInstructionsOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-4">
              <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/25">
                <BookOpen className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">Manual da Arena</h3>
                <p className="text-xs text-indigo-400 font-mono uppercase tracking-widest mt-0.5">Veloz • Inteligente • Social</p>
              </div>
            </div>

            <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
              <div className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">1</span>
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-0.5">O Objetivo</h4>
                  <p className="text-slate-400">
                    Adivinhar as 10 posições do tema escolhido. O Rank 1 vale mais pontos (10), enquanto o Rank 10 vale menos (1).
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">2</span>
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-0.5">Modo Competitivo (Vez por vez)</h4>
                  <p className="text-slate-400">
                    Cada indivíduo joga durante a sua própria rodada. Se acertar, revela um item, ganha pontos e passa o controle. Se errar, assume um strike. 3 strikes e você é eliminado!
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">3</span>
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-0.5">Modo Cooperativo / Livre</h4>
                  <p className="text-slate-400">
                    Sem turnos fixos ou punição de erros. Ideal para responder de forma coletiva conversando na mesa ou no sofá.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">4</span>
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-0.5">Gerador Inteligente 🤖</h4>
                  <p className="text-slate-400">
                    Você pode digitar *qualquer* categoria absurda ou histórica no menu de criação. O motor do Gemini irá responder de forma automática com fatos reais!
                  </p>
                </div>
              </div>
            </div>

            <button
              id="btn-rules-ok"
              onClick={() => setInstructionsOpen(false)}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)] mt-6 flex items-center justify-center gap-1 cursor-pointer"
            >
              Iniciar Desafio <ChevronRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        </div>
      )}

      {/* FOOTER METADATA INDICATOR */}
      <footer className="relative z-10 px-8 py-5 bg-black/40 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono uppercase tracking-widest mt-auto">
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© 2026 TOP 10 ARENA. FEITO PARA JOGAR COM AMIGOS.</p>
          <div className="flex items-center gap-4">
            <span className="text-indigo-400">DB: TOP10_ARENA_GEOMINI</span>
            <span className="text-purple-400">PING: 14ms</span>
            <div className="h-3 w-[1px] bg-white/10 hidden md:block"></div>
            <div className="flex items-center gap-1.5 text-slate-400 font-normal normal-case tracking-normal">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Gemini 3.5 Active</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
