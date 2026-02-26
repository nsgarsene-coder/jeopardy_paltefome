import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { toast } from "sonner";
import { useSound } from "@/hooks/useSound";

export default function Test() {
  const { playSound } = useSound();
  const [activeTest, setActiveTest] = useState<string | null>(null);
  // États du chrono supprimés
  const [testPlayers, setTestPlayers] = useState([
    { id: 1, name: "Joueur 1", score: 0 },
    { id: 2, name: "Joueur 2", score: 0 },
    { id: 3, name: "Joueur 3", score: 0 },
  ]);

  // useEffect du chrono supprimé



  // Fonctions du chrono supprimées

  const handlePlayersTest = () => {
    setActiveTest("players");
  };

  const handleDailyDoubleTest = () => {
    setActiveTest("dailyDouble");
    toast.info("Daily Double ! Choisissez votre mise");
  };

  const handleAudioTest = () => {
    setActiveTest("audio");
  };

  const handleFinalTest = () => {
    setActiveTest("final");
  };

  const handleUpdateScore = (playerId: number, amount: number) => {
    setTestPlayers((prev) =>
      prev.map((p) => (p.id === playerId ? { ...p, score: p.score + amount } : p))
    );
    if (amount > 0) {
      toast.success(`+${amount}€`);
      playSound("correct");
    } else {
      toast.error(`${amount}€`);
      playSound("incorrect");
    }
  };

  const closeTest = () => {
    setActiveTest(null);
    // setTimerActive et setTimerRemaining supprimés
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-8">
      <div className="container mx-auto">
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="border-green-600 text-green-500">
              Retour à l'accueil
            </Button>
          </Link>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-green-500 mb-4">MODE TEST</h1>
          <p className="text-xl text-gray-300">
            Testez toutes les fonctionnalités de la plateforme
          </p>
        </div>

        {!activeTest && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="bg-gray-800 border-green-600 p-6">
              <h3 className="text-2xl font-bold text-green-500 mb-4">
                Grille de Questions
              </h3>
              <p className="text-gray-300 mb-4">
                Testez le système de flip des cartes et la révélation des
                questions/réponses
              </p>
              <Link href="/event/test">
                <Button className="bg-green-600 hover:bg-green-700 w-full">
                  Tester
                </Button>
              </Link>
            </Card>

            {/* Carte Chrono supprimée - fonctionnalité retirée */}

            <Card className="bg-gray-800 border-green-600 p-6">
              <h3 className="text-2xl font-bold text-green-500 mb-4">
                Gestion des Joueurs
              </h3>
              <p className="text-gray-300 mb-4">
                Testez l'ajout de joueurs et la mise à jour des scores
              </p>
              <Button
                onClick={handlePlayersTest}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                Tester
              </Button>
            </Card>

            <Card className="bg-gray-800 border-green-600 p-6">
              <h3 className="text-2xl font-bold text-green-500 mb-4">
                Daily Doubles
              </h3>
              <p className="text-gray-300 mb-4">
                Testez le système de pari et les Daily Doubles
              </p>
              <Button
                onClick={handleDailyDoubleTest}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                Tester
              </Button>
            </Card>

            <Card className="bg-gray-800 border-green-600 p-6">
              <h3 className="text-2xl font-bold text-green-500 mb-4">
                Système Audio
              </h3>
              <p className="text-gray-300 mb-4">
                Testez les musiques de fond et les effets sonores
              </p>
              <Button
                onClick={handleAudioTest}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                Tester
              </Button>
            </Card>

            <Card className="bg-gray-800 border-green-600 p-6">
              <h3 className="text-2xl font-bold text-green-500 mb-4">
                Final Jeopardy
              </h3>
              <p className="text-gray-300 mb-4">
                Testez la manche finale avec système de pari
              </p>
              <Button
                onClick={handleFinalTest}
                className="bg-green-600 hover:bg-green-700 w-full"
              >
                Tester
              </Button>
            </Card>
          </div>
        )}

        {/* Section Timer Test supprimée - fonctionnalité retirée */}

        {/* Players Test */}
        {activeTest === "players" && (
          <div className="max-w-4xl mx-auto">
            <Card className="bg-gray-800 border-green-600 p-12">
              <h2 className="text-3xl font-bold text-green-500 mb-8 text-center">
                Test Gestion des Joueurs
              </h2>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {testPlayers.map((player) => (
                  <div key={player.id} className="bg-gray-700 p-6 rounded">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {player.name}
                    </h3>
                    <div className="text-4xl font-bold text-green-500 mb-4">
                      {player.score}€
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button
                        onClick={() => handleUpdateScore(player.id, 200)}
                        className="bg-green-600 hover:bg-green-700"
                        size="sm"
                      >
                        +200€
                      </Button>
                      <Button
                        onClick={() => handleUpdateScore(player.id, -200)}
                        variant="destructive"
                        size="sm"
                      >
                        -200€
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center">
                <Button onClick={closeTest} variant="outline">
                  Fermer
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Daily Double Test */}
        {activeTest === "dailyDouble" && (
          <div className="max-w-2xl mx-auto">
            <Card className="bg-gray-800 border-green-600 p-12">
              <h2 className="text-3xl font-bold text-green-500 mb-8 text-center">
                DAILY DOUBLE!
              </h2>
              <p className="text-xl text-gray-300 mb-8 text-center">
                Le joueur peut parier une partie ou la totalité de ses gains
              </p>
              <div className="space-y-4 mb-8">
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  Parier 200€
                </Button>
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  Parier 500€
                </Button>
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  Parier 1000€
                </Button>
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  Parier tout
                </Button>
              </div>
              <div className="text-center">
                <Button onClick={closeTest} variant="outline">
                  Fermer
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Audio Test */}
        {activeTest === "audio" && (
          <div className="max-w-2xl mx-auto">
            <Card className="bg-gray-800 border-green-600 p-12">
              <h2 className="text-3xl font-bold text-green-500 mb-8 text-center">
                Test Système Audio
              </h2>
              <div className="space-y-4">
                <Button
                  onClick={() => {
                    playSound("correct");
                    toast.success("Son bonne réponse");
                  }}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  Son Bonne Réponse
                </Button>
                <Button
                  onClick={() => {
                    playSound("incorrect");
                    toast.error("Son mauvaise réponse");
                  }}
                  className="w-full bg-red-600 hover:bg-red-700"
                >
                  Son Mauvaise Réponse
                </Button>
                <Button
                  onClick={() => {
                    playSound("dailyDouble");
                    toast.info("Son Daily Double");
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  Son Daily Double
                </Button>
                <Button
                  onClick={() => {
                    playSound("timeout");
                    toast.error("Son Fin de Temps");
                  }}
                  className="w-full bg-orange-600 hover:bg-orange-700"
                >
                  Son Fin de Temps
                </Button>
              </div>
              <div className="text-center mt-8">
                <Button onClick={closeTest} variant="outline">
                  Fermer
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Final Jeopardy Test */}
        {activeTest === "final" && (
          <div className="max-w-2xl mx-auto">
            <Card className="bg-gray-800 border-green-600 p-12">
              <h2 className="text-4xl font-bold text-green-500 mb-8 text-center">
                FINAL JEOPARDY!
              </h2>
              <p className="text-xl text-gray-300 mb-8 text-center">
                Chaque joueur parie une partie de ses gains sur la question
                finale
              </p>
              <div className="bg-gray-700 p-6 rounded mb-8">
                <p className="text-2xl text-white text-center">
                  Question finale de test : Quelle est la capitale de la France
                  ?
                </p>
              </div>
              <div className="text-center">
                <Button onClick={closeTest} variant="outline">
                  Fermer
                </Button>
              </div>
            </Card>
          </div>
        )}

        {!activeTest && (
          <div className="mt-12 text-center">
            <Card className="bg-gray-800 border-green-600 p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-green-500 mb-4">
                Raccourcis Clavier
              </h3>
              <div className="text-left text-gray-300 space-y-2">
                <p>
                  <span className="text-green-500 font-mono">Espace</span> -
                  Révéler question/réponse
                </p>
                {/* Raccourci T supprimé - chrono retiré */}
                <p>
                  <span className="text-green-500 font-mono">1/2/3</span> -
                  Sélectionner joueur
                </p>
                <p>
                  <span className="text-green-500 font-mono">C</span> - Réponse
                  correcte
                </p>
                <p>
                  <span className="text-green-500 font-mono">I</span> - Réponse
                  incorrecte
                </p>
                <p>
                  <span className="text-green-500 font-mono">Echap</span> -
                  Fermer la question
                </p>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
