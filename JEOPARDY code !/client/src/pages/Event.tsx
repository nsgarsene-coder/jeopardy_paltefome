import { useState, useEffect, useMemo } from "react";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { useSound } from "@/hooks/useSound";
import { ArrowLeft } from "lucide-react";

export default function Event() {
  const { playSound } = useSound();
  const [, params] = useRoute("/event/:day");
  const day = Number(params?.day) || 1;

  // Charger l'événement et les questions depuis la base de données
  const { data: eventsList } = trpc.events.list.useQuery();
  const currentEvent = eventsList?.find(e => e.dayNumber === day);
  
  const { data: allQuestions, isLoading } = trpc.questions.list.useQuery(
    { eventId: currentEvent?.id || 0 },
    { enabled: !!currentEvent }
  );

  const [players, setPlayers] = useState([
    { id: 1, name: "", score: 0 },
    { id: 2, name: "", score: 0 },
    { id: 3, name: "", score: 0 },
  ]);

  const [currentRound, setCurrentRound] = useState<"round1" | "round2" | "final">("round1");
  const [selectedQuestion, setSelectedQuestion] = useState<any>(null);
  const [isQuestionRevealed, setIsQuestionRevealed] = useState(false);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<number>>(new Set());
  const [selectedPlayer, setSelectedPlayer] = useState<number | null>(null);
  const [showDailyDoubleBet, setShowDailyDoubleBet] = useState(false);
  const [dailyDoubleBet, setDailyDoubleBet] = useState(0);
  const [dailyDoublePlayer, setDailyDoublePlayer] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [finalJeopardyBets, setFinalJeopardyBets] = useState<Record<number, number>>({});
  const [showFinalBets, setShowFinalBets] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Filtrer les questions par manche
  const roundQuestions = useMemo(() => {
    if (!allQuestions) return [];
    return allQuestions.filter(q => q.round === currentRound);
  }, [allQuestions, currentRound]);

  // Extraire les catégories uniques
  const categories = useMemo(() => {
    const cats = new Set(roundQuestions.map(q => q.category));
    return Array.from(cats);
  }, [roundQuestions]);

  // Extraire les valeurs uniques triées
  const values = useMemo(() => {
    const vals = new Set(roundQuestions.map(q => q.value));
    return Array.from(vals).sort((a, b) => a - b);
  }, [roundQuestions]);

  // Chrono supprimé - pas nécessaire pour le jeu

  // Effet pour les raccourcis clavier
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Ne pas intercepter si on est dans un input
      if (e.target instanceof HTMLInputElement) return;

      // Espace : Révéler question/réponse
      if (e.code === "Space") {
        e.preventDefault();
        if (selectedQuestion && !isQuestionRevealed) {
          setIsQuestionRevealed(true);
        } else if (selectedQuestion && isQuestionRevealed && !isAnswerRevealed) {
          handleRevealAnswer();
        }
      }

      // T : Lancer le chrono
      // Raccourci T supprimé - chrono retiré

      // Escape : Fermer la question
      if (e.key === "Escape" && selectedQuestion) {
        e.preventDefault();
        closeQuestion();
      }

      // 1, 2, 3 : Sélectionner un joueur
      if (["1", "2", "3"].includes(e.key) && selectedQuestion && isAnswerRevealed) {
        e.preventDefault();
        const playerIndex = parseInt(e.key) - 1;
        setSelectedPlayer(players[playerIndex].id);
        toast.info(`Joueur ${e.key} sélectionné`);
      }

      // C : Correct pour le joueur sélectionné
      if (e.key.toLowerCase() === "c" && selectedPlayer && isAnswerRevealed) {
        e.preventDefault();
        handleCorrectAnswer(selectedPlayer);
        setSelectedPlayer(null);
      }

      // I : Incorrect pour le joueur sélectionné
      if (e.key.toLowerCase() === "i" && selectedPlayer && isAnswerRevealed) {
        e.preventDefault();
        handleIncorrectAnswer(selectedPlayer);
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [selectedQuestion, isQuestionRevealed, isAnswerRevealed, selectedPlayer, players]);

  const getQuestionForCell = (category: string, value: number) => {
    return roundQuestions.find(q => q.category === category && q.value === value);
  };

  const handleQuestionClick = (category: string, value: number) => {
    const question = getQuestionForCell(category, value);
    if (!question || answeredQuestions.has(question.id)) {
      return;
    }
    
    setSelectedQuestion(question);
    
    // Si c'est un Daily Double, afficher l'interface de pari
    if (question.isDailyDouble) {
      playSound("dailyDouble");
      setShowDailyDoubleBet(true);
      setIsQuestionRevealed(false);
      setIsAnswerRevealed(false);
    } else {
      setIsQuestionRevealed(true);
      setIsAnswerRevealed(false);
    }
    
    // setTimerRemaining supprimé
  };

  const handleRevealAnswer = () => {
    setIsAnswerRevealed(true);
  };

  // handleStartTimer supprimé - chrono retiré

  const handleDailyDoubleBet = (playerId: number, bet: number) => {
    setDailyDoublePlayer(playerId);
    setDailyDoubleBet(bet);
    setShowDailyDoubleBet(false);
    setIsQuestionRevealed(true);
    toast.success(`Pari de ${bet}€ placé !`);
  };

  const handleCorrectAnswer = (playerId: number) => {
    if (selectedQuestion) {
      let amount = selectedQuestion.value;
      
      // Final Jeopardy : utiliser le pari du joueur
      if (currentRound === "final") {
        amount = finalJeopardyBets[playerId] || 0;
      }
      // Daily Double : utiliser le pari Daily Double
      else if (selectedQuestion.isDailyDouble) {
        amount = dailyDoubleBet;
      }
      
      setPlayers((prev) =>
        prev.map((p) =>
          p.id === playerId ? { ...p, score: p.score + amount } : p
        )
      );
      toast.success(`+${amount}€`);
      playSound("correct");
      setAnsweredQuestions(prev => new Set(Array.from(prev).concat([selectedQuestion.id])));
      
      // En Final Jeopardy, ne pas fermer automatiquement
      if (currentRound !== "final") {
        closeQuestion();
      }
    }
  };

  const handleIncorrectAnswer = (playerId: number) => {
    if (selectedQuestion) {
      let amount = selectedQuestion.value;
      
      // Final Jeopardy : utiliser le pari du joueur
      if (currentRound === "final") {
        amount = finalJeopardyBets[playerId] || 0;
      }
      // Daily Double : utiliser le pari Daily Double
      else if (selectedQuestion.isDailyDouble) {
        amount = dailyDoubleBet;
      }
      
      setPlayers((prev) =>
        prev.map((p) =>
          p.id === playerId ? { ...p, score: p.score - amount } : p
        )
      );
      toast.error(`-${amount}€`);
      playSound("incorrect");
    }
  };

  const closeQuestion = () => {
    setSelectedQuestion(null);
    setIsQuestionRevealed(false);
    setIsAnswerRevealed(false);
    // setTimerActive supprimé
    // setTimerRemaining supprimé
    setShowDailyDoubleBet(false);
    setDailyDoubleBet(0);
    setDailyDoublePlayer(null);
    setShowFinalBets(false);
    setFinalJeopardyBets({});
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex items-center justify-center">
        <div className="text-2xl text-green-500">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-4">
      {/* Header */}
      <div className="mb-8">
        <Link href="/">
          <Button variant="outline" className="border-green-600 text-green-500 mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour à l'accueil
          </Button>
        </Link>
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-4xl font-bold text-green-500">
            JOUR {day} - {currentRound === "round1" ? "MANCHE 1" : currentRound === "round2" ? "MANCHE 2" : "FINAL JEOPARDY"}
          </h1>
          <div className="flex gap-2">
            <Button onClick={() => setCurrentRound("round1")} variant={currentRound === "round1" ? "default" : "outline"}>
              Manche 1
            </Button>
            <Button onClick={() => setCurrentRound("round2")} variant={currentRound === "round2" ? "default" : "outline"}>
              Manche 2
            </Button>
            <Button onClick={() => setCurrentRound("final")} variant={currentRound === "final" ? "default" : "outline"}>
              Final
            </Button>
            <Button onClick={toggleFullscreen} variant="outline" className="border-yellow-600 text-yellow-500">
              {isFullscreen ? "❌ Quitter" : "📺 Plein écran"}
            </Button>
          </div>
        </div>

        {/* Players */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {players.map((player, index) => (
            <Card key={player.id} className="bg-gray-800 border-green-600 p-4">
              <Input
                placeholder={`Joueur ${index + 1}`}
                value={player.name}
                onChange={(e) =>
                  setPlayers((prev) =>
                    prev.map((p) => (p.id === player.id ? { ...p, name: e.target.value } : p))
                  )
                }
                className="mb-2 bg-gray-700 border-gray-600 text-white"
              />
              <div className="text-3xl font-bold text-green-500">{player.score}€</div>
            </Card>
          ))}
        </div>
      </div>

      {/* Question Grid */}
      {!selectedQuestion && currentRound !== "final" && (
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${categories.length}, 1fr)` }}>
          {/* Headers */}
          {categories.map((category) => (
            <div key={category} className="bg-green-600 text-white p-4 text-center font-bold rounded-lg">
              {category}
            </div>
          ))}

          {/* Questions */}
          {values.map((value) =>
            categories.map((category) => {
              const question = getQuestionForCell(category, value);
              const isAnswered = question && answeredQuestions.has(question.id);
              
              return (
                <Card
                  key={`${category}-${value}`}
                  className={`${
                    isAnswered
                      ? "bg-gray-700 opacity-50 cursor-not-allowed"
                      : "bg-gray-800 hover:bg-gray-700 cursor-pointer"
                  } border-green-600 p-8 text-center transition-all duration-300`}
                  onClick={() => !isAnswered && handleQuestionClick(category, value)}
                >
                  <div className="text-4xl font-bold text-green-500">{value}€</div>
                </Card>
              );
            })
          )}
        </div>
      )}

      {/* Final Jeopardy */}
      {!selectedQuestion && currentRound === "final" && (
        <div className="flex items-center justify-center min-h-[400px]">
          <Card className="bg-gray-800 border-green-600 p-12 text-center max-w-2xl">
            <h2 className="text-5xl font-bold text-green-500 mb-8">FINAL JEOPARDY!</h2>
            <p className="text-xl text-gray-300 mb-8">
              Les joueurs doivent parier une partie de leurs gains avant de voir la question finale.
            </p>
            <Button
              onClick={() => {
                setShowFinalBets(true);
              }}
              className="bg-green-600 hover:bg-green-700 text-white text-xl px-12 py-6"
            >
              Commencer Final Jeopardy
            </Button>
          </Card>
        </div>
      )}

      {/* Final Jeopardy Bets Modal */}
      {showFinalBets && currentRound === "final" && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <Card className="bg-gray-800 border-green-600 p-8 max-w-4xl w-full">
            <div className="text-center mb-8">
              <div className="text-6xl font-bold text-yellow-500 mb-4">FINAL JEOPARDY!</div>
              <div className="text-2xl text-white mb-4">Chaque joueur mise une partie de son score</div>
            </div>

            <div className="space-y-6">
              {players.map((player) => (
                <div key={player.id} className="space-y-4 p-4 bg-gray-700 rounded-lg">
                  <div className="text-white text-xl mb-2">
                    {player.name || `Joueur ${player.id}`} - Score actuel: {player.score}€
                  </div>
                  <div className="text-white mb-2">
                    Montant du pari (0€ à {Math.max(player.score, 0)}€) :
                  </div>
                  <Input
                    type="number"
                    min={0}
                    max={Math.max(player.score, 0)}
                    value={finalJeopardyBets[player.id] || 0}
                    onChange={(e) => setFinalJeopardyBets(prev => ({ ...prev, [player.id]: Number(e.target.value) }))}
                    className="bg-gray-600 border-gray-500 text-white text-2xl text-center"
                    placeholder="Entrez le montant"
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-4 mt-8">
              <Button
                onClick={() => {
                  const finalQuestion = roundQuestions[0];
                  if (finalQuestion) {
                    setSelectedQuestion(finalQuestion);
                    setIsQuestionRevealed(true);
                    setShowFinalBets(false);
                    toast.success("Paris enregistrés ! Révélation de la question...");
                  }
                }}
                disabled={!roundQuestions[0]}
                className="flex-1 bg-green-600 hover:bg-green-700 text-xl py-4"
              >
                Révéler la question finale
              </Button>
              <Button
                onClick={() => setShowFinalBets(false)}
                variant="outline"
                className="border-gray-600"
              >
                Annuler
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Daily Double Bet Modal */}
      {showDailyDoubleBet && selectedQuestion && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <Card className="bg-gray-800 border-green-600 p-8 max-w-2xl w-full">
            <div className="text-center mb-8">
              <div className="text-6xl font-bold text-yellow-500 mb-4 animate-pulse">DAILY DOUBLE!</div>
              <div className="text-2xl text-white mb-2">{selectedQuestion.category}</div>
            </div>

            <div className="space-y-6">
              <div className="text-xl text-white mb-4">Quel joueur a buzzé en premier ?</div>
              {players.map((player) => (
                <div key={player.id} className="space-y-4">
                  <Button
                    onClick={() => {
                      setDailyDoublePlayer(player.id);
                    }}
                    className={`w-full ${
                      dailyDoublePlayer === player.id
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-gray-700 hover:bg-gray-600"
                    }`}
                  >
                    {player.name || `Joueur ${player.id}`} - {player.score}€
                  </Button>
                  
                  {dailyDoublePlayer === player.id && (
                    <div className="space-y-4 p-4 bg-gray-700 rounded-lg">
                      <div className="text-white mb-2">
                        Montant du pari (minimum 5€, maximum {Math.max(player.score, 1000)}€) :
                      </div>
                      <Input
                        type="number"
                        min={5}
                        max={Math.max(player.score, 1000)}
                        value={dailyDoubleBet}
                        onChange={(e) => setDailyDoubleBet(Number(e.target.value))}
                        className="bg-gray-600 border-gray-500 text-white text-2xl text-center"
                        placeholder="Entrez le montant"
                      />
                      <Button
                        onClick={() => handleDailyDoubleBet(player.id, dailyDoubleBet)}
                        disabled={dailyDoubleBet < 5 || dailyDoubleBet > Math.max(player.score, 1000)}
                        className="w-full bg-yellow-600 hover:bg-yellow-700"
                      >
                        Valider le pari de {dailyDoubleBet}€
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <Button onClick={closeQuestion} variant="outline" className="border-gray-600 mt-8">
              Annuler
            </Button>
          </Card>
        </div>
      )}

      {/* Question Modal */}
      {selectedQuestion && !showDailyDoubleBet && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
          <Card className="bg-gray-800 border-green-600 p-8 max-w-4xl w-full">
            <div className="mb-6">
              {selectedQuestion.isDailyDouble && (
                <div className="text-yellow-500 text-3xl font-bold mb-2 animate-pulse">DAILY DOUBLE!</div>
              )}
              <div className="text-green-500 text-xl mb-2">{selectedQuestion.category}</div>
              <div className="text-4xl font-bold text-green-500 mb-4">
                {selectedQuestion.isDailyDouble ? `Pari: ${dailyDoubleBet}€` : `${selectedQuestion.value}€`}
              </div>
            </div>

            {/* Question */}
            {isQuestionRevealed && (
              <div className="mb-8">
                <div className="text-2xl text-white mb-4">{selectedQuestion.question}</div>
                {!isAnswerRevealed && (
                  <Button onClick={handleRevealAnswer} className="bg-green-600 hover:bg-green-700">
                    Révéler la réponse
                  </Button>
                )}
              </div>
            )}

            {/* Answer */}
            {isAnswerRevealed && (
              <div className="mb-8 p-6 bg-gray-700 rounded-lg">
                <div className="text-xl text-green-400 font-bold mb-2">Réponse :</div>
                <div className="text-2xl text-white">{selectedQuestion.answer}</div>
              </div>
            )}

            {/* Timer */}
            {isAnswerRevealed && (
              <div className="mb-8">
                {/* Chrono supprimé - pas nécessaire */}
              </div>
            )}

            {/* Player Actions */}
            {isAnswerRevealed && (
              <div className="space-y-4 mb-8">
                <div className="text-xl text-white mb-4">Qui a répondu ?</div>
                {players.map((player) => (
                  <div key={player.id} className="flex items-center gap-4">
                    <div className="text-lg text-white w-32">{player.name || `Joueur ${player.id}`}</div>
                    <Button
                      onClick={() => handleCorrectAnswer(player.id)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      Correct
                    </Button>
                    <Button
                      onClick={() => handleIncorrectAnswer(player.id)}
                      className="bg-red-600 hover:bg-red-700"
                    >
                      Incorrect
                    </Button>
                  </div>
                ))}
              </div>
            )}

            {/* Close */}
            <Button onClick={closeQuestion} variant="outline" className="border-gray-600">
              Fermer
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
}
