import React, { useState } from "react";
import { Plus, Trash2, Play, Sparkles, UserPlus, Info, ListOrdered, Check, Loader2, ChevronRight, HelpCircle, Database } from "lucide-react";
import { Top10Category, Player, GameMode } from "../types";
import { PLAYER_COLORS, ColorOption } from "../utils";
import { socket } from "../socket";

interface LobbyProps {
  categories: Top10Category[];
  onStartGame: (players: Player[], category: Top10Category, mode: GameMode) => void;
  onAddCategory: (category: Top10Category) => void;
  onDeleteCategory: (id: string) => void;
  globalPlayers: Player[];
}

export default function Lobby({ categories, onStartGame, onAddCategory, onDeleteCategory, globalPlayers }: LobbyProps) {
  // Game configuration
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(categories[0]?.id || "");
  const [gameMode, setGameMode] = useState<GameMode>("competitive");

  // Manual creation state
  const [isManualOpen, setIsManualOpen] = useState(false);
  const [manualTitle, setManualTitle] = useState("");
  const [manualDesc, setManualDesc] = useState("");
  const [manualItems, setManualItems] = useState<{ name: string; details: string; matches: string }[]>(
    Array.from({ length: 10 }, (_, i) => ({ name: "", details: "", matches: "" }))
  );
  const [manualError, setManualError] = useState<string | null>(null);



  // Save manually constructed lists
  const handleSaveManualList = (e: React.FormEvent) => {
    e.preventDefault();
    setManualError(null);

    if (!manualTitle.trim()) {
      setManualError("Por favor, dê um título para a sua lista.");
      return;
    }

    // Check if all names are filled
    const missingNameIdx = manualItems.findIndex(item => !item.name.trim());
    if (missingNameIdx !== -1) {
      setManualError(`Preencha o nome do Item Rank ${missingNameIdx + 1}. Cada lista precisa de 10 itens.`);
      return;
    }

    const items = manualItems.map((item, idx) => {
      const matchArray = item.matches
        .split(",")
        .map(s => s.trim().toLowerCase())
        .filter(s => s.length > 0);
      
      // Always include the item name as a match
      if (!matchArray.includes(item.name.trim().toLowerCase())) {
        matchArray.push(item.name.trim().toLowerCase());
      }

      return {
        rank: idx + 1,
        name: item.name.trim(),
        details: item.details.trim() || `Item rank ${idx + 1} na lista de ${manualTitle}`,
        acceptedMatches: matchArray
      };
    });

    const newCategory: Top10Category = {
      id: "manual-" + Date.now().toString(),
      title: manualTitle.trim(),
      description: manualDesc.trim() || "Lista customizada criada manualmente pelos jogadores.",
      items,
      isCustom: true
    };

    onAddCategory(newCategory);
    setSelectedCategoryId(newCategory.id);
    
    // Clear state
    setManualTitle("");
    setManualDesc("");
    setManualItems(Array.from({ length: 10 }, (_, i) => ({ name: "", details: "", matches: "" })));
    setIsManualOpen(false);
  };

  const selectedCategory = categories.find((c) => c.id === selectedCategoryId);

  const startTheGame = () => {
    if (!selectedCategory) {
      alert("Por favor, selecione ou crie um tema Top 10 para jogar!");
      return;
    }
    if (globalPlayers.length === 0) {
      alert("Nenhum jogador na sala!");
      return;
    }
    // Em modo multiplayer global o estado é reiniciado no servidor.
    onStartGame(globalPlayers, selectedCategory, gameMode);
  };

  return (
    <div id="lobby-root" className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto px-4 py-8 relative z-10 font-sans text-slate-100">
      {/* Pre-game details info panel (Span 12 for general intro banner) */}
      <div className="lg:col-span-12 bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 shadow-2xl relative overflow-hidden backdrop-blur-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="bg-indigo-500/10 text-indigo-400 p-4 rounded-2xl border border-indigo-500/25 shadow-[0_0_20px_rgba(99,102,241,0.15)]">
          <Sparkles className="w-10 h-10 animate-pulse" />
        </div>
        <div className="text-center md:text-left flex-1">
          <h1 className="text-3xl font-extrabold text-white tracking-tight leading-none mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
            Top 10 Arena
          </h1>
          <p className="text-slate-400 max-w-3xl text-sm md:text-base leading-relaxed">
            O jogo de palpites em grupo definitivo! Cadastre seus amigos, selecione termos clássicos ou crie temas sob demanda <b>com Inteligência Artificial</b>, dê palpites audaciosos e conquiste o topo do pódio.
          </p>
        </div>
        <div className="flex flex-col gap-2 w-full md:w-auto relative z-10">
          <button 
            id="btn-open-manual-maker"
            onClick={() => setIsManualOpen(!isManualOpen)}
            className="px-5 py-3 text-xs font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-white rounded-xl border border-white/10 transition-all text-center cursor-pointer"
          >
            {isManualOpen ? "Visualizar Temas" : "Criar Lista Manual"}
          </button>
        </div>
      </div>

      {/* LEFT COLUMN: Players registration / Game Options (Span 5) */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        <div id="players-card" className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl relative backdrop-blur-md">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-indigo-400" />
              1. Participantes Conectados ({globalPlayers.length})
            </h2>
            <button
              onClick={() => {
                if(confirm("Tem certeza que deseja remover todos os jogadores e reiniciar a sala?")) {
                  socket.emit("clear_users");
                }
              }}
              className="text-[10px] bg-red-500/20 hover:bg-red-500/40 text-red-300 font-bold px-3 py-1.5 rounded-lg border border-red-500/30 transition uppercase tracking-wider"
              title="Expulsar todos os jogadores da sala"
            >
              Limpar Sala
            </button>
          </div>

          <div className="text-xs text-slate-400 mb-4">
            Todos os jogadores que entrarem nesta tela jogarão juntos.
          </div>

          {/* Registered Players List */}
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {globalPlayers.map((player) => {
              return (
                <div
                  key={player.id}
                  className="flex items-center justify-between bg-black/30 border border-white/5 rounded-xl p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full flex-shrink-0" style={{ backgroundColor: player.color }} />
                    <span className="text-white text-sm font-semibold">{player.name}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CHOOSE GAME MODE CARD */}
        <div id="mode-card" className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-md">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300 mb-4 flex items-center gap-2">
            <ListOrdered className="w-5 h-5 text-indigo-400" />
            2. Modo de Jogar
          </h2>
          <div className="grid grid-cols-2 gap-3 mb-2">
            <button
              id="mode-competitive"
              onClick={() => setGameMode("competitive")}
              className={`p-4 rounded-xl border flex flex-col gap-1.5 text-left transition duration-150 cursor-pointer ${
                gameMode === "competitive"
                  ? "border-indigo-500 bg-indigo-500/10 text-white ring-1 ring-indigo-500"
                  : "border-white/10 bg-black/40 hover:border-white/20 text-slate-350"
              }`}
            >
              <div className="font-bold text-sm flex items-center gap-1.5">
                👑 Competitivo
              </div>
              <p className="text-xs text-slate-400 line-clamp-2">
                Sistema de turnos com strikes de eliminação. Quem adivinha mais alto pontua mais!
              </p>
            </button>

            <button
              id="mode-cooperative"
              onClick={() => setGameMode("cooperative")}
              className={`p-4 rounded-xl border flex flex-col gap-1.5 text-left transition duration-150 cursor-pointer ${
                gameMode === "cooperative"
                  ? "border-indigo-500 bg-indigo-500/10 text-white ring-1 ring-indigo-500"
                  : "border-white/10 bg-black/40 hover:border-white/20 text-slate-350"
              }`}
            >
              <div className="font-bold text-sm flex items-center gap-1.5">
                🤝 Coop / Modo Livre
              </div>
              <p className="text-xs text-slate-400 line-clamp-2">
                Livre debate sem ordem de turnos fixa. Ótimo para reunir todos na sala para adivinhar juntos.
              </p>
            </button>
          </div>
          <p className="text-slate-400 text-xs mt-3 italic flex items-center gap-2">
            <Info className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
            {gameMode === "competitive" 
              ? "Cada competidor joga na sua vez e possui até 3 strikes de eliminação." 
              : "Ideal para dar palpites livres e pontuar socialmente em grupo."}
          </p>
        </div>
      </div>

      {/* RIGHT COLUMN: Topics & List Selection OR Manual Creator (Span 7) */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        {/* MANUAL CREATOR EXPANDED WINDOW */}
        {isManualOpen ? (
          <div id="manual-creator" className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-2xl animate-fadeIn backdrop-blur-md">
            <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                ✍️ Criar Top 10 Personalizado
              </h2>
              <button 
                id="btn-close-manual-top"
                onClick={() => setIsManualOpen(false)}
                className="text-slate-300 hover:text-white text-xs bg-white/5 border border-white/10 hover:bg-white/10 py-1.5 px-3 rounded-lg cursor-pointer"
              >
                Voltar aos Temas
              </button>
            </div>

            <form onSubmit={handleSaveManualList} className="space-y-4">
              <div>
                <label className="block text-slate-400 text-xs font-bold uppercase tracking-wide mb-1">Título da Lista:</label>
                <input
                  id="manual-title-input"
                  type="text"
                  required
                  placeholder="Ex: Top 10 Piadas do Tio ou Comidas Favoritas da Família"
                  value={manualTitle}
                  onChange={(e) => setManualTitle(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-slate-600"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-bold uppercase tracking-wide mb-1">Breve Descrição (Opcional):</label>
                <input
                  id="manual-desc-input"
                  type="text"
                  placeholder="Do que se trata esta lista ou quem a elaborou?"
                  value={manualDesc}
                  onChange={(e) => setManualDesc(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-slate-600"
                />
              </div>

              <div className="border-t border-white/10 pt-3">
                <p className="text-indigo-400 text-xs font-bold mb-2 uppercase tracking-wider">Insira os 10 Itens da Lista (Rank 1 a 10):</p>
                
                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {manualItems.map((item, idx) => (
                    <div key={idx} className="bg-black/30 p-3 rounded-xl border border-white/5 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-full bg-white/5 text-indigo-400 flex items-center justify-center font-bold text-xs border border-white/10 flex-shrink-0">
                          {idx + 1}º
                        </span>
                        <input
                          id={`item-name-${idx}`}
                          type="text"
                          required
                          placeholder="Nome do Item (Ex: Feijoada)"
                          value={item.name}
                          onChange={(e) => {
                            const updated = [...manualItems];
                            updated[idx] = { ...updated[idx], name: e.target.value };
                            setManualItems(updated);
                          }}
                          className="flex-1 bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-slate-600"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pl-9">
                        <input
                          id={`item-detail-${idx}`}
                          type="text"
                          placeholder="Fato / Detalhe extra curioso"
                          value={item.details}
                          onChange={(e) => {
                            const updated = [...manualItems];
                            updated[idx] = { ...updated[idx], details: e.target.value };
                            setManualItems(updated);
                          }}
                          className="bg-black/40 border border-white/5 rounded-lg px-3 py-1 text-[11px] text-slate-350 focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-slate-705"
                        />
                        <input
                          id={`item-matches-${idx}`}
                          type="text"
                          placeholder="Sinônimos (separados por vírgula)"
                          value={item.matches}
                          onChange={(e) => {
                            const updated = [...manualItems];
                            updated[idx] = { ...updated[idx], matches: e.target.value };
                            setManualItems(updated);
                          }}
                          className="bg-black/40 border border-white/5 rounded-lg px-3 py-1 text-[11px] text-slate-350 focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-slate-705"
                          title="Se o item for 'Feijoada', você pode colocar 'feijao, prato tipico' como sinônimos extras que revelam a resposta."
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {manualError && (
                <div className="bg-red-500/10 border border-red-500/25 text-red-400 p-3 rounded-lg text-xs font-semibold">
                  {manualError}
                </div>
              )}

              <div className="flex gap-2">
                <button
                  id="btn-manual-submit"
                  type="submit"
                  className="flex-1 bg-indigo-600 hover:bg-indigo-550 text-white font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(99,102,241,0.2)] cursor-pointer text-center"
                >
                  Salvar e Ativar Minha Lista 💾
                </button>
                <button
                  id="btn-cancel-manual"
                  type="button"
                  onClick={() => setIsManualOpen(false)}
                  className="bg-white/5 border border-white/15 text-slate-300 hover:bg-white/10 font-bold px-4 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* DEFAULT VIEW: SELECT CARD / GENERATE WITH GEMINI */
          <div id="category-picker-card" className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl flex flex-col gap-6 backdrop-blur-md">
            
            {/* SELECTION SECTOR FROM THE DATABASE */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-350 mb-4 flex items-center gap-2">
                <Database className="w-4 h-4 text-indigo-400" />
                3. Selecione o Tema do Top 10
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-1">
                {categories.map((cat) => {
                  const isSelected = cat.id === selectedCategoryId;
                  return (
                    <div
                      key={cat.id}
                      onClick={() => setSelectedCategoryId(cat.id)}
                      className={`relative rounded-xl p-4 border text-left cursor-pointer transition duration-150 flex flex-col justify-between ${
                        isSelected
                          ? "border-indigo-500 bg-indigo-500/10 shadow-[0_0_15px_rgba(99,102,241,0.2)] text-white ring-1 ring-indigo-500/50"
                          : "border-white/5 bg-black/40 hover:border-white/15 text-slate-300 hover:bg-black/60"
                      }`}
                    >
                      {cat.isCustom && (
                        <span className="absolute top-2.5 right-2.5 bg-purple-900/40 border border-purple-500/30 text-purple-300 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded">
                          Custom
                        </span>
                      )}
                      
                      <div>
                        <div className="flex items-start justify-between gap-6">
                          <h4 className="font-bold text-sm tracking-tight text-white pr-4 line-clamp-1">{cat.title}</h4>
                        </div>
                        <p className="text-slate-400 text-xs mt-1.5 line-clamp-2 leading-relaxed">
                          {cat.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-2.5 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                        <span className="bg-white/5 text-slate-400 px-2 py-0.5 rounded font-mono text-[10px]">
                          10 ITENS
                        </span>

                        {cat.isCustom && (
                          <button
                            id={`btn-delete-cat-${cat.id}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              if (confirm("Quer mesmo apagar esta lista customizada?")) {
                                onDeleteCategory(cat.id);
                                if (selectedCategoryId === cat.id) {
                                  // Pick the first remaining
                                  const remaining = categories.filter(c => c.id !== cat.id);
                                  if (remaining.length > 0) {
                                    setSelectedCategoryId(remaining[0].id);
                                  }
                                }
                              }
                            }}
                            className="text-red-400 hover:text-red-300 font-medium hover:underline p-1 cursor-pointer"
                          >
                            Excluir
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* BOTTOM ACTIVE BAR: ACTION TRIGGER */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 backdrop-blur-md">
          <div className="text-center md:text-left">
            <p className="text-[10px] text-indigo-400 uppercase font-mono tracking-widest font-bold">TEMA SELECIONADO</p>
            <h3 className="text-base font-extrabold text-white mt-1">
              {selectedCategory ? selectedCategory.title : "Nenhum tema selecionado"}
            </h3>
          </div>

          <button
            id="btn-play-game"
            onClick={startTheGame}
            disabled={!selectedCategoryId}
            className="w-full md:w-auto bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 hover:from-indigo-600 hover:to-purple-600 text-white font-bold py-4 px-8 rounded-xl text-xs uppercase tracking-widest transition-transform transform hover:scale-[1.02] shadow-[0_0_20px_rgba(99,102,241,0.35)] flex items-center justify-center gap-3 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
          >
            <Play className="w-4 h-4 text-white stroke-[3]" /> Começar Partida
          </button>
        </div>
      </div>
    </div>
  );
}
