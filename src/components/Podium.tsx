import React from "react";
import { Trophy, RefreshCw, Star, BarChart3, ListOrdered } from "lucide-react";
import { Player, GameHistoryEntry } from "../types";

interface PodiumProps {
  players: Player[];
  history: GameHistoryEntry[];
  categoryTitle: string;
  onRestart: () => void;
}

export default function Podium({ players, history, categoryTitle, onRestart }: PodiumProps) {
  // Sort players by score
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  // Podiums positions
  const firstPlace = sortedPlayers[0];
  const secondPlace = sortedPlayers[1];
  const thirdPlace = sortedPlayers[2];

  // Rest of players (4th place and beyond)
  const survivors = sortedPlayers.slice(3);

  // Calculated game statistics
  const totalCorrectGuesses = history.filter((h) => h.isCorrect && h.guess !== "[Revelado Manualmente]").length;
  const totalIncorrectGuesses = history.filter((h) => !h.isCorrect).length;
  const totalRoundsPlayed = history.length;

  return (
    <div id="podium-root" className="max-w-4xl mx-auto px-4 py-12 flex flex-col gap-8 relative z-10 font-sans text-slate-100">
      
      {/* SUCCESS BANNER */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center relative overflow-hidden shadow-2xl backdrop-blur-md">
        <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <Star className="w-12 h-12 text-indigo-400 mx-auto animate-pulse stroke-[2.5] mb-3" />
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
          Fim da Rodada! 🏁
        </h1>
        <p className="text-slate-400 text-sm mt-3 max-w-xl mx-auto font-medium">
          Obrigado por darem seus palpites em <b>{categoryTitle}</b>. O ranking completo dos vencedores foi calculado!
        </p>
      </div>

      {/* THREE-TIER VISUAL PEDESTAL PODIUM */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl backdrop-blur-md">
        <h2 className="text-center font-bold uppercase tracking-widest text-xs text-indigo-400 mb-8 flex items-center justify-center gap-1.5">
          <Trophy className="w-4 h-4 text-indigo-400 animate-bounce" /> Pódio dos Campeões
        </h2>

        {/* Visual Pedestal Row */}
        <div className="flex flex-col md:flex-row items-end justify-center gap-4 md:gap-2 min-h-[220px] max-w-xl mx-auto pb-4 border-b border-white/10">
          
          {/* 2ND PLACE (SILVER PEDESTAL) */}
          {secondPlace && (
            <div className="w-full md:w-1/3 flex flex-col items-center order-2 md:order-1 mt-4 md:mt-0">
              <span className="text-[10px] uppercase font-bold text-slate-450 mb-1">2º Lugar</span>
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white shadow-md border-2 border-slate-350"
                style={{ backgroundColor: secondPlace.color }}
              >
                {secondPlace.name.substring(0, 2).toUpperCase()}
              </div>
              <p className="text-sm font-bold text-white mt-2 truncate max-w-[120px]">{secondPlace.name}</p>
              <p className="text-xs font-mono font-bold text-slate-400">{secondPlace.score} pts</p>
              
              <div className="w-full h-24 bg-white/5 border-t border-white/10 rounded-t-xl mt-4 flex items-center justify-center text-slate-400 font-extrabold text-lg select-none">
                🥈
              </div>
            </div>
          )}

          {/* 1ST PLACE (GOLD PEDESTAL - HIGHEST) */}
          {firstPlace && (
            <div className="w-full md:w-1/3 flex flex-col items-center order-1 md:order-2">
              <span className="text-xs uppercase font-extrabold text-indigo-400 mb-1.5 flex items-center gap-1.5 animate-pulse">
                ⭐ Campeão
              </span>
              <div 
                className="w-16 h-16 rounded-3xl flex items-center justify-center font-black text-white text-xl shadow-xl shadow-indigo-500/10 border-4 border-indigo-500 animate-bounce"
                style={{ backgroundColor: firstPlace.color }}
              >
                {firstPlace.name.substring(0, 2).toUpperCase()}
              </div>
              <p className="text-base font-extrabold text-white mt-3 truncate max-w-[140px]">{firstPlace.name}</p>
              <p className="text-sm font-mono font-black text-indigo-400">{firstPlace.score} pts</p>
              
              <div className="w-full h-32 bg-indigo-550/10 border-t-2 border-indigo-500/30 rounded-t-2xl mt-4 flex items-center justify-center text-indigo-450 font-black text-2xl select-none shadow-inner">
                🏆
              </div>
            </div>
          )}

          {/* 3RD PLACE (BRONZE PEDESTAL) */}
          {thirdPlace ? (
            <div className="w-full md:w-1/3 flex flex-col items-center order-3 mt-4 md:mt-0">
              <span className="text-[10px] uppercase font-bold text-amber-700 mb-1">3º Lugar</span>
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-md border-2 border-amber-800"
                style={{ backgroundColor: thirdPlace.color }}
              >
                {thirdPlace.name.substring(0, 2).toUpperCase()}
              </div>
              <p className="text-sm font-bold text-white mt-2 truncate max-w-[120px]">{thirdPlace.name}</p>
              <p className="text-xs font-mono font-bold text-slate-400">{thirdPlace.score} pts</p>
              
              <div className="w-full h-16 bg-white/5 border-t border-white/10 rounded-t-xl mt-4 flex items-center justify-center text-amber-750 font-extrabold text-base select-none">
                🥉
              </div>
            </div>
          ) : (
            // Flex spacer if only 1-2 players
            <div className="hidden md:block w-1/3 order-3" />
          )}

        </div>

        {/* OTHER STANDINGS TABLE (Beyond top 3) */}
        {survivors.length > 0 && (
          <div className="mt-6 pt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-450 mb-3 pl-1">Outros Colocados</h3>
            <div className="space-y-2">
              {survivors.map((player, idx) => (
                <div 
                  key={player.id}
                  className="flex items-center justify-between bg-black/30 p-3 rounded-xl border border-white/5"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-slate-550 w-4 font-bold">{idx + 4}º</span>
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: player.color }} />
                    <span className="text-xs font-semibold text-slate-300">{player.name}</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-405">{player.score} pts</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* GENERAL ROUND STATS AND NOTABLE MOMENTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* GAME STATS METRICS */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col gap-4 backdrop-blur-md">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5 border-b border-white/10 pb-2">
            <BarChart3 className="w-4 h-4 text-indigo-400" /> Estatísticas do Duelo
          </h3>

          <div className="grid grid-cols-3 gap-3 text-center my-2">
            <div className="bg-black/40 p-3 rounded-xl border border-white/5">
              <p className="text-lg font-black text-indigo-400">{totalCorrectGuesses}</p>
              <p className="text-[9px] uppercase font-bold text-slate-500 mt-1">Acertos</p>
            </div>
            <div className="bg-black/40 p-3 rounded-xl border border-white/5">
              <p className="text-lg font-black text-red-400">{totalIncorrectGuesses}</p>
              <p className="text-[9px] uppercase font-bold text-slate-500 mt-1">Erros</p>
            </div>
            <div className="bg-black/40 p-3 rounded-xl border border-white/5">
              <p className="text-lg font-black text-purple-450">{totalRoundsPlayed}</p>
              <p className="text-[9px] uppercase font-bold text-slate-500 mt-1">Rodadas</p>
            </div>
          </div>

          <p className="text-slate-450 text-xs text-center leading-relaxed italic">
            {totalCorrectGuesses >= 8 
              ? "Incrível! Vocês detonaram este Top 10 e estão com os palpites super afiados! 🎯" 
              : totalCorrectGuesses >= 5
                ? "Bom rendimento! Conseguiram mapear metade do tabuleiro de respostas." 
                : "Foi por pouco! Os temas do Top 10 estavam complexos nesta rodada."}
          </p>
        </div>

        {/* LOG HISTORY SUMMARIES */}
        <div id="game-retrospective" className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col gap-3 backdrop-blur-md">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-350 flex items-center gap-1.5 border-b border-white/10 pb-2">
            <ListOrdered className="w-4 h-4 text-indigo-400" /> Melhores Palpites
          </h3>

          <div className="space-y-2.5 max-h-40 overflow-y-auto pr-1 text-xs">
            {history.filter(h => h.isCorrect).length === 0 ? (
              <span className="text-slate-600 block m-auto leading-loose text-center italic font-semibold">
                Nenhum palpite correto registrado.
              </span>
            ) : (
              history.filter(h => h.isCorrect).map((h, i) => (
                <div key={i} className="flex justify-between items-center bg-black/45 p-2 rounded-lg border border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: h.playerColor }} />
                    <p className="font-medium text-slate-300">
                      <b>{h.playerName}</b> adivinhou: &quot;{h.itemRevealed}&quot;
                    </p>
                  </div>
                  {h.rewardPoints ? (
                    <span className="text-indigo-400 font-mono font-bold text-[10px] bg-indigo-400/10 px-1.5 py-0.5 rounded border border-indigo-400/20">
                      +{h.rewardPoints} pts
                    </span>
                  ) : null}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* ACTION TRIGGERS FOR RESTARTING */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <button
          id="btn-restart-action"
          onClick={onRestart}
          className="flex-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 hover:from-indigo-600 hover:to-purple-600 text-white font-bold py-4.5 px-6 rounded-xl text-xs uppercase tracking-widest transition transform hover:scale-[1.01] shadow-[0_0_20px_rgba(99,102,241,0.35)] flex items-center justify-center gap-2 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4 text-white animate-spin-slow" /> Jogar Outra Rodada
        </button>
      </div>

    </div>
  );
}
