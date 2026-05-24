import React, { useState, useEffect, useRef } from "react";
import { CheckCircle2, AlertCircle, HelpCircle, ArrowRight, UserCheck, Eye, EyeOff, Trophy, Volume2, Timer, StopCircle, RefreshCw, Sparkles } from "lucide-react";
import { Top10Category, Player, GameMode, GameHistoryEntry } from "../types";
import { checkMatch, PLAYER_COLORS } from "../utils";

import { socket } from "../socket";

interface GameBoardProps {
  category: Top10Category;
  players: Player[];
  mode: GameMode;
  onFinishGame: (players: Player[], history: GameHistoryEntry[]) => void;
  onRestartLobby: () => void;
  localPlayerName: string;
}

export default function GameBoard({ category, players, mode, onFinishGame, onRestartLobby, localPlayerName }: GameBoardProps) {
  // We use players directly from props since it's synced globally
  const activePlayers = players;
  const [currentPlayerIdx, setCurrentPlayerIdx] = useState(0);
  const [revealedRanks, setRevealedRanks] = useState<number[]>([]);
  const [revealedByPlayer, setRevealedByPlayer] = useState<Record<number, string>>({}); // rank -> player ID

  // Guess control states
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState<{ message: string; isCorrect: boolean } | null>(null);

  // Timer states
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  // General feed histories
  const [history, setHistory] = useState<GameHistoryEntry[]>([]);

  useEffect(() => {
    // Listen for global state updates for GameBoard specific state
    const handleStateUpdate = (serverState: any) => {
      if (serverState.currentPlayerIdx !== undefined) setCurrentPlayerIdx(serverState.currentPlayerIdx);
      if (serverState.revealedRanks) setRevealedRanks(serverState.revealedRanks);
      if (serverState.revealedByPlayer) setRevealedByPlayer(serverState.revealedByPlayer);
      if (serverState.sessionHistory) setHistory(serverState.sessionHistory);
    };

    socket.on("state_update", handleStateUpdate);
    
    // Request current state on mount
    socket.emit("request_sync");

    return () => {
      socket.off("state_update", handleStateUpdate);
    };
  }, []);

  // Host dashboard backdoor
  const [hostDashboardOpen, setHostDashboardOpen] = useState(false);

  // Focus ref for guess input
  const inputRef = useRef<HTMLInputElement>(null);
  const historyEndRef = useRef<HTMLDivElement>(null);

  // Keep track of the active competitive players
  const availablePlayers = activePlayers.filter(p => !p.isEliminated);

  const currentPlayer = activePlayers[currentPlayerIdx] || activePlayers[0] || null;
  const isMyTurn = mode === "competitive" ? (currentPlayer?.name === localPlayerName) : true;

  // Handles dynamic competitive turn switching clock
  useEffect(() => {
    let interval: any;
    if (mode === "competitive" && timerEnabled && availablePlayers.length > 0 && isMyTurn) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimeOut();
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [mode, timerEnabled, currentPlayerIdx, availablePlayers.length, isMyTurn]);

  // Scroll to bottom on history logs
  useEffect(() => {
    historyEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  // Automatically focus on guess input
  useEffect(() => {
    inputRef.current?.focus();
  }, [currentPlayerIdx]);

  // Handle Turn timeout
  const handleTimeOut = () => {
    if (!currentPlayer) return;

    // Log timeout error
    const logId = Date.now().toString() + "-timeout";
    const newLog: GameHistoryEntry = {
      id: logId,
      timestamp: new Date().toLocaleTimeString(),
      playerName: currentPlayer.name,
      playerColor: currentPlayer.color,
      guess: "[Tempo Esgotado]",
      isCorrect: false
    };

    setHistory((prev) => [...prev, newLog]);

    // Apply strict strike penalty
    applyStrike();
  };

  const applyStrike = () => {
    if (!currentPlayer) return;

    // Direct mutational copy for react updating
    const updatedPlayers = activePlayers.map((p) => {
      if (p.id === currentPlayer.id) {
        const nextStrikes = p.strikes + 1;
        const isEliminated = nextStrikes >= 3;
        return {
          ...p,
          strikes: nextStrikes,
          isEliminated
        };
      }
      return p;
    });

    socket.emit("sync_state", { activePlayers: updatedPlayers });

    // Filter who is still alive
    const remainingCompetitive = updatedPlayers.filter((p) => !p.isEliminated);

    if (remainingCompetitive.length === 0) {
      // Direct pass to podium end screen
      setFeedback({
        message: "Todos os jogadores acumularam 3 strikes! O jogo terminou.",
        isCorrect: false
      });
      setTimeout(() => {
        onFinishGame(updatedPlayers, history);
      }, 3500);
      return;
    }

    // Change feedback state briefly
    setFeedback({
      message: `${currentPlayer.name} errou/passou! Strike acumulado! ❌`,
      isCorrect: false
    });

    setTimeout(() => {
      setFeedback(null);
      // Advance tour safely
      advanceTurn(updatedPlayers);
    }, 2000);
  };

  // Find next player index
  const advanceTurn = (currPlayersList: Player[]) => {
    const listToCheck = currPlayersList || activePlayers;
    const count = listToCheck.length;
    if (count <= 1) return; // Keep same index

    let nextIdx = (currentPlayerIdx + 1) % count;

    // Loop through players until we find one not eliminated
    for (let i = 0; i < count; i++) {
      if (!listToCheck[nextIdx].isEliminated) {
        socket.emit("sync_state", { currentPlayerIdx: nextIdx });
        setTimeLeft(30);
        return;
      }
      nextIdx = (nextIdx + 1) % count;
    }
  };

  // Reset feedback state inside timeout helpers
  const clearLocalFeedback = () => {
    setFeedback(null);
  };

  // Run guess evaluation mechanics
  const submitGuess = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!guess.trim()) return;

    // Cleaned search term
    const cleanGuess = guess.trim();
    if (!cleanGuess) return;

    // Check if guess already matched a revealed item
    let alreadyMatched = false;
    for (const rank of revealedRanks) {
      const item = category.items.find(i => i.rank === rank);
      if (item) {
        const isMatch = checkMatch(cleanGuess, item.name, item.acceptedMatches);
        if (isMatch) {
          alreadyMatched = true;
          break;
        }
      }
    }

    if (alreadyMatched) {
      setFeedback({
        message: "Este item já foi adivinhado e está revelado na mesa!",
        isCorrect: false
      });
      setTimeout(clearLocalFeedback, 2500);
      setGuess("");
      return;
    }

    // Search against all unrevealed elements
    let correctItem = null;
    for (const item of category.items) {
      if (!revealedRanks.includes(item.rank)) {
        if (checkMatch(cleanGuess, item.name, item.acceptedMatches)) {
          correctItem = item;
          break;
        }
      }
    }

    if (correctItem) {
      // CORRECT GUESS CELEBRATION!
      const rank = correctItem.rank;
      const points = 11 - rank; // Rank 1 = 10 pts, Rank 10 = 1 pt

      const logId = Date.now().toString() + "-correct";
      const newLog: GameHistoryEntry = {
        id: logId,
        timestamp: new Date().toLocaleTimeString(),
        playerName: mode === "competitive" ? currentPlayer.name : localPlayerName,
        playerColor: mode === "competitive" ? currentPlayer.color : "#fbbf24",
        guess: cleanGuess,
        isCorrect: true,
        rankRevealed: rank,
        rewardPoints: points,
        itemRevealed: correctItem.name
      };

      const newHistory = [...history, newLog];
      const newRevealedRanks = [...revealedRanks, rank].sort((a, b) => a - b);
      let updatedPlayers = activePlayers;
      let newRevealedByPlayer = revealedByPlayer;
      
      if (mode === "competitive" && currentPlayer) {
        newRevealedByPlayer = { ...revealedByPlayer, [rank]: currentPlayer.id };
        // Apply points to player score
        updatedPlayers = activePlayers.map((p) => {
          if (p.id === currentPlayer.id) {
            return { ...p, score: p.score + points };
          }
          return p;
        });
      }

      socket.emit("sync_state", {
        sessionHistory: newHistory,
        revealedRanks: newRevealedRanks,
        revealedByPlayer: newRevealedByPlayer,
        activePlayers: updatedPlayers
      });

      setFeedback({
        message: `Acertou em cheio! 🌟 O item "${correctItem.name}" foi revelado no Rank ${rank}º (+${points} pts)`,
        isCorrect: true
      });

      setGuess("");
      setTimeLeft(30);

      // Check if board fully revealed
      const totalRevealed = revealedRanks.length + 1; // plus current one
      if (totalRevealed >= 10) {
        setTimeout(() => {
          setFeedback({
            message: "Parabéns! Todos os 10 itens foram revelados! Carregando pódio...",
            isCorrect: true
          });
          setTimeout(() => {
            onFinishGame(mode === "competitive" ? activePlayers : activePlayers, history);
          }, 3000);
        }, 2200);
        return;
      }

      setTimeout(() => {
        setFeedback(null);
        // competitive advance
        if (mode === "competitive") {
          advanceTurn(activePlayers);
        }
      }, 2500);

    } else {
      // WRONG GUESS RECORDING
      const logId = Date.now().toString() + "-wrong";
      const newLog: GameHistoryEntry = {
        id: logId,
        timestamp: new Date().toLocaleTimeString(),
        playerName: mode === "competitive" ? currentPlayer.name : localPlayerName,
        playerColor: mode === "competitive" ? currentPlayer.color : "#94a3b8",
        guess: cleanGuess,
        isCorrect: false
      };

      socket.emit("sync_state", { sessionHistory: [...history, newLog] });
      setGuess("");

      if (mode === "competitive") {
        applyStrike();
      } else {
        setFeedback({
          message: `Palpite "${cleanGuess}" errou o alvo! Tente outro... ❌`,
          isCorrect: false
        });
        setTimeout(clearLocalFeedback, 2000);
      }
    }
  };

  // Host manual bypass
  const revealItemManually = (rank: number) => {
    if (revealedRanks.includes(rank)) return;

    const item = category.items.find(i => i.rank === rank);
    if (!item) return;

    const logId = Date.now().toString() + "-manual-reveal";
    const newLog: GameHistoryEntry = {
      id: logId,
      timestamp: new Date().toLocaleTimeString(),
      playerName: "Anfitrião (Gabarito)",
      playerColor: "#64748b",
      guess: "[Revelado Manualmente]",
      isCorrect: true,
      rankRevealed: rank,
      rewardPoints: 0,
      itemRevealed: item.name
    };

    const newHistory = [...history, newLog];
    const newRevealedRanks = [...revealedRanks, rank].sort((a, b) => a - b);

    socket.emit("sync_state", { sessionHistory: newHistory, revealedRanks: newRevealedRanks });

    const totalRevealed = newRevealedRanks.length;
    if (totalRevealed >= 10) {
      setTimeout(() => {
        setFeedback({
          message: "Todos os 10 itens foram desvendados! Carregando pódio...",
          isCorrect: true
        });
        setTimeout(() => {
          onFinishGame(activePlayers, history);
        }, 3000);
      }, 1500);
    }
  };

  // Player Passes the turn to avoid strike risk
  const passTurn = () => {
    if (mode !== "competitive" || !currentPlayer) return;

    const logId = Date.now().toString() + "-pass";
    const newLog: GameHistoryEntry = {
      id: logId,
      timestamp: new Date().toLocaleTimeString(),
      playerName: currentPlayer.name,
      playerColor: currentPlayer.color,
      guess: "[Passou a vez 🏳️]",
      isCorrect: false
    };

    socket.emit("sync_state", { sessionHistory: [...history, newLog] });

    setFeedback({
      message: `${currentPlayer.name} decidiu passar a vez de forma segura! 🏳️`,
      isCorrect: false
    });

    setTimeout(() => {
      setFeedback(null);
      advanceTurn(activePlayers);
    }, 1800);
  };

  // Direct skip to results Podium
  const forceEndGame = () => {
    if (confirm("Quer mesmo encerrar a rodada carregar o pódio imediatamente?")) {
      onFinishGame(activePlayers, history);
    }
  };

  return (
    <div id="gameboard-layout" className="grid grid-cols-1 xl:grid-cols-12 gap-8 max-w-7xl mx-auto px-4 py-8 relative z-10 font-sans text-slate-100">
      
      {/* HEADER WITH CATEGORY TITLE AND INFO CARD (Span 12) */}
      <div className="xl:col-span-12 bg-white/5 border border-white/10 rounded-2xl p-6 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 backdrop-blur-md shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div>
          <span className="bg-indigo-500/10 text-indigo-400 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-indigo-500/25 shadow-[0_0_15px_rgba(99,102,241,0.15)]">
            Categoria Ativa
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white mt-3 leading-none bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
            {category.title}
          </h1>
          <p className="text-slate-400 text-sm mt-2 max-w-3xl font-medium leading-relaxed">
            {category.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 relative z-10">
          <button
            id="toggle-host-dashboard"
            onClick={() => setHostDashboardOpen(!hostDashboardOpen)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              hostDashboardOpen
                ? "bg-indigo-500/15 border-indigo-500/35 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
            title="Revela as soluções para o moderador poder guiar a rodada física"
          >
            {hostDashboardOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            Modo Gabarito
          </button>
          <button
            id="btn-quit-match"
            onClick={onRestartLobby}
            className="bg-red-950/20 hover:bg-red-900/30 text-red-400 border border-red-900/40 font-medium px-4 py-1.5 rounded-lg text-xs transition-all cursor-pointer"
          >
            Sair do Jogo
          </button>
        </div>
      </div>

      {/* LEFT AREA: TOP 10 BOARD CARDS (Span 7) */}
      <div className="xl:col-span-7 flex flex-col gap-4">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
            Mesa de Revelação ({revealedRanks.length}/10)
          </h2>
          <span className="text-[11px] text-indigo-400 font-mono italic">
            Rankings mais valiosos herdam maior pontuação!
          </span>
        </div>

        {/* 10 CARD FLIPS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {category.items.map((item) => {
            const isRevealed = revealedRanks.includes(item.rank);
            const playerWhoguessed = isRevealed && revealedByPlayer[item.rank] 
              ? activePlayers.find(p => p.id === revealedByPlayer[item.rank])
              : null;

            return (
              <div
                key={item.rank}
                className={`group min-h-[96px] rounded-xl border p-4 transition-all duration-300 relative flex gap-3 overflow-hidden ${
                  isRevealed
                    ? "bg-indigo-950/20 border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.1)] animate-scaleIn"
                    : "bg-black/35 border-white/5 hover:border-white/10 hover:bg-black/50 cursor-default"
                }`}
              >
                {/* RANK MEDAL SHIELD */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs border flex-shrink-0 transition-colors ${
                  isRevealed
                    ? "bg-indigo-500/15 text-indigo-400 border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.15)]"
                    : "bg-white/5 text-slate-500 border-white/10"
                }`}>
                  {item.rank}º
                </div>

                {/* CONTENT CONTAINER */}
                <div className="flex-1 flex flex-col justify-center min-w-0 relative z-10">
                  {isRevealed ? (
                    <>
                      <h4 className="text-sm font-extrabold text-white truncate group-hover:text-indigo-300 transition-colors">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 line-clamp-2 leading-normal mt-0.5 font-medium">
                        {item.details}
                      </p>
                      
                      {playerWhoguessed && (
                        <div className="flex items-center gap-1.5 mt-2">
                           <span 
                            className="w-1.5 h-1.5 rounded-full" 
                            style={{ backgroundColor: playerWhoguessed.color }} 
                          />
                          <span className="text-[9px] font-bold uppercase tracking-wide text-slate-400">
                            Por {playerWhoguessed.name} (+{11 - item.rank} pts)
                          </span>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="flex flex-col justify-center gap-1">
                      <div className="flex items-center gap-1.5 text-slate-500 font-mono text-[10px] uppercase tracking-wider font-bold">
                        <span>Oculto</span>
                        <HelpCircle className="w-3.5 h-3.5" />
                      </div>
                      
                      {/* Gabarito view for host bypass */}
                      {hostDashboardOpen ? (
                        <div className="bg-indigo-500/5 border border-indigo-500/20 rounded-lg p-2 mt-1.5 text-[11px] text-indigo-300 relative z-20">
                          <p className="font-bold">{item.name}</p>
                          <button
                            id={`btn-bypass-reveal-${item.rank}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              revealItemManually(item.rank);
                            }}
                            className="text-[9px] bg-indigo-500 hover:bg-indigo-400 text-black px-2 py-0.5 rounded-md block mt-1.5 font-bold cursor-pointer"
                          >
                            Forçar Revelar
                          </button>
                        </div>
                      ) : (
                        <span className="text-slate-600 text-xs italic font-medium">
                          Valendo {11 - item.rank} pontos
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* BACKGROUND ACCENT STAT */}
                <div className="absolute right-3 top-3 text-indigo-500 font-mono text-3xl font-black leading-none select-none tracking-tighter opacity-5 pointer-events-none group-hover:opacity-10 transition">
                  {11 - item.rank}P
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT AREA: ACTIVE PLAYER GAMEPLAY & LEADERBOARD (Span 5) */}
      <div className="xl:col-span-5 flex flex-col gap-6">
        
        {/* PLAYER INTERACTION TERMINAL */}
        <div id="gameplay-box" className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl relative overflow-hidden backdrop-blur-md">
          
          {/* Competitive view: shows whose active turn it is */}
          {mode === "competitive" && currentPlayer ? (
            <div className="flex flex-col gap-4">
              {/* CURRENT TURN CARD WITH GLOWING THEME */}
              <div 
                className="rounded-2xl p-4 flex items-center justify-between shadow-lg relative border backdrop-blur-sm"
                style={{ 
                  backgroundColor: `${currentPlayer.color}10`,
                  borderColor: `${currentPlayer.color}35`,
                }}
              >
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-2xl flex items-center justify-center font-black text-white text-lg shadow animate-bounce"
                    style={{ backgroundColor: currentPlayer.color }}
                  >
                    {currentPlayer.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-slate-400">
                      Na Vez para Palpitar
                    </span>
                    <h3 className="text-base font-black text-white leading-tight">
                      {currentPlayer.name}
                    </h3>
                  </div>
                </div>

                {/* Stike dots inside current turn banner */}
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider font-semibold">Strikes:</span>
                  <div className="flex gap-1.5">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div
                        key={i}
                        className={`w-3.5 h-3.5 rounded-full border transition duration-150 ${
                          i < currentPlayer.strikes
                            ? "bg-red-500 border-red-400 text-red-500"
                            : "bg-black/50 border-white/15"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* OPTIONAL ROTATIVE TIMER CONTAINER */}
              <div className="flex justify-between items-center bg-black/35 rounded-xl px-4 py-2.5 text-xs border border-white/5">
                <div className="flex items-center gap-2 text-slate-400">
                  <Timer className="w-4 h-4 text-indigo-400" />
                  <span>Turno:</span>
                  <button
                    id="toggle-timer-trigger"
                    onClick={() => setTimerEnabled(!timerEnabled)}
                    className="bg-white/5 hover:bg-white/10 active:bg-white/5 text-slate-300 font-bold px-2 py-0.5 rounded text-[10px] transition border border-white/10 cursor-pointer"
                  >
                    {timerEnabled ? "Pausar" : "Ativar"}
                  </button>
                </div>
                {timerEnabled && (
                  <span className={`font-mono font-extrabold tracking-tight ${timeLeft <= 8 ? "text-red-400 animate-pulse text-sm" : "text-indigo-400"}`}>
                    {timeLeft}s Restantes
                  </span>
                )}
              </div>
            </div>
          ) : (
            /* Cooperative view */
            <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5 leading-none">
                <Sparkles className="w-4 h-4 text-indigo-400" /> Cooperação e Debate Livre
              </h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Neste modo, não há ordem de turnos ou strikes! Reúna os amigos na frente da tela, deem palpites livres e descubram quem desvenda os rankings no debate.
              </p>
            </div>
          )}

          {/* PALPITE INPUT ACTION FORM */}
          {feedback ? (
            <div className={`min-h-[110px] rounded-xl p-4 flex flex-col justify-center gap-2 border text-center animate-pulse mt-4 ${
              feedback.isCorrect
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                : "bg-red-500/10 border-red-500/30 text-red-400"
            }`}>
              <p className="font-extrabold text-sm">{feedback.message}</p>
            </div>
          ) : (
            <form onSubmit={submitGuess} className="mt-4 flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-400 text-xs font-bold uppercase tracking-wide">
                  {isMyTurn ? "Seu palpite:" : "Esperando a vez..."}
                </label>
                <div className="flex gap-2 relative">
                  <input
                    id="input-player-guess"
                    ref={inputRef}
                    type="text"
                    required
                    disabled={!isMyTurn}
                    placeholder={isMyTurn ? "Ex: Rio de Janeiro" : `Vez de ${currentPlayer?.name}...`}
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white font-bold placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                  <button
                    id="btn-submit-guess"
                    type="submit"
                    disabled={!isMyTurn}
                    className="bg-indigo-600 hover:bg-indigo-550 active:bg-indigo-600 text-white font-bold px-6 rounded-xl text-xs uppercase tracking-wider transition shadow-[0_0_15px_rgba(99,102,241,0.25)] flex items-center gap-1 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Chutar <ArrowRight className="w-4 h-4 stroke-[3]" />
                  </button>
                </div>
              </div>

              {/* Competitive skip & surrender utility */}
              {mode === "competitive" && currentPlayer && isMyTurn && (
                <div className="flex items-center gap-2 mt-1">
                  <button
                    id="btn-pass-turn"
                    type="button"
                    onClick={passTurn}
                    className="flex-1 text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 py-3 rounded-xl text-xs font-bold transition cursor-pointer"
                    title="Passa a vez com segurança sem se arriscar a errar"
                  >
                    🏳️ Passar a Vez
                  </button>
                </div>
              )}
            </form>
          )}
        </div>

        {/* scoreboard LEADERBOARD */}
        <div id="leaderboard" className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-md">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-white/15">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-indigo-400" /> Placar dos Jogadores
            </h3>
            {mode === "competitive" && (
              <span className="text-[9px] bg-white/5 text-slate-400 px-2.5 py-1 rounded font-mono border border-white/10">
                COMPETITIVO
              </span>
            )}
          </div>

          <div className="space-y-3">
            {/* Sort dynamically or list sequentially */}
            {[...activePlayers]
              .sort((a, b) => b.score - a.score)
              .map((player) => {
                const isEliminated = player.isEliminated && mode === "competitive";
                const isCurrentTurn = mode === "competitive" && currentPlayer && player.id === currentPlayer.id;

                return (
                  <div
                    key={player.id}
                    className={`p-3 rounded-xl border flex items-center justify-between transition-all duration-305 ${
                      isEliminated
                        ? "bg-black/40 border-transparent opacity-20"
                        : isCurrentTurn
                          ? "bg-indigo-600/10 border-indigo-500/40 shadow-[0_0_15px_rgba(99,102,241,0.15)] bg-indigo-500/5"
                          : "bg-black/20 border-white/5"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* PLAYER COLOR LOGO */}
                      <div 
                        className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center font-black text-[9px] text-white" 
                        style={{ backgroundColor: player.color }}
                      >
                        {isEliminated ? "❌" : player.name.charAt(0).toUpperCase()}
                      </div>
                      
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs font-bold text-white truncate max-w-[130px]">
                            {player.name}
                          </p>
                          {isCurrentTurn && (
                            <span className="text-[9px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-1 rounded animate-pulse font-bold">
                              VEZ
                            </span>
                          )}
                          {isEliminated && (
                            <span className="text-[9px] bg-red-500/15 text-red-400 border border-red-500/20 px-1 rounded font-bold">
                              ELIMINADO
                            </span>
                          )}
                        </div>
                        {/* SCORE STREAK BAR */}
                        {mode === "competitive" && !isEliminated && (
                          <p className="text-[9px] text-slate-500 font-bold mt-0.5">
                            Strikes: {player.strikes}/3
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-black text-indigo-400 leading-none">
                        {player.score}
                      </p>
                      <p className="text-[8px] text-slate-500 font-extrabold uppercase mt-1">PONTOS</p>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* REAL-TIME FEED REVEAL LOG HISTORY */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex flex-col gap-3 backdrop-blur-md">
          <div className="flex justify-between items-center text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">
            <span>Histórico de Chutes</span>
            <span className="text-[9px] text-slate-600 font-mono">AUTOSCROLL</span>
          </div>

          <div className="bg-black/45 rounded-xl p-3 h-40 overflow-y-auto border border-white/5 text-xs flex flex-col gap-1.5 scrollbar-thin">
            {history.length === 0 ? (
              <span className="text-slate-600 italic block m-auto text-center font-medium">
                Nenhum palpite enviado ainda. Digite sua aposta acima!
              </span>
            ) : (
              history.map((log) => (
                <div key={log.id} className="border-b border-white/5 pb-1 flex items-start justify-between gap-4 font-medium text-slate-350">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span 
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0" 
                      style={{ backgroundColor: log.playerColor }} 
                    />
                    <p className="truncate leading-normal">
                      <span className="text-slate-100 font-semibold">{log.playerName}</span> chute: "{log.guess}" ➜ {" "}
                      {log.isCorrect ? (
                        <span className="text-indigo-400 font-bold">
                          ACERTOU Rank {log.rankRevealed}º ({log.itemRevealed})
                        </span>
                      ) : (
                        <span className="text-red-400 font-bold">
                          ERROU
                        </span>
                      )}
                    </p>
                  </div>
                  <span className="text-[9px] text-slate-600 font-mono flex-shrink-0">
                    {log.timestamp}
                  </span>
                </div>
              ))
            )}
            <div ref={historyEndRef} />
          </div>

          <button
            id="force-game-finish"
            onClick={forceEndGame}
            className="w-full bg-white/5 hover:bg-white/10 text-red-404 text-xs font-bold py-2.5 rounded-xl border border-white/10 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <StopCircle className="w-4 h-4 text-red-500/80" /> Encerrar e Mostrar Pódio
          </button>
        </div>
      </div>
    </div>
  );
}
