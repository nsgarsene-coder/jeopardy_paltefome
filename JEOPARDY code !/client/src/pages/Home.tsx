import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-4 text-green-500">
            HETIC JEOPARDY!
          </h1>
          <p className="text-xl text-gray-300">
            Plateforme interactive de compétition - 4 jours d'événements
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[1, 2, 3, 4].map((day) => (
            <Link key={day} href={`/event/${day}`}>
              <Card className="bg-gray-800 border-green-600 hover:border-green-400 transition-all cursor-pointer p-8 text-center">
                <h2 className="text-3xl font-bold text-green-500 mb-2">
                  JOUR {day}
                </h2>
                <p className="text-gray-400">
                  Cliquez pour lancer l'événement
                </p>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/test">
            <Button variant="outline" size="lg" className="border-green-600 text-green-500 hover:bg-green-600 hover:text-white">
              Mode Test
            </Button>
          </Link>
        </div>

        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>Plateforme créée pour HETIC - Jeopardy! Edition 2026</p>
        </div>
      </div>
    </div>
  );
}
