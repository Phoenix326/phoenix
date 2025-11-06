// App.js

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

export default function PhoenixBlackjackCounter() {
  const [runningCount, setRunningCount] = useState(0);
  const [decksRemaining, setDecksRemaining] = useState(6);
  const [bankroll, setBankroll] = useState(100000); // in INR
  const [trueCount, setTrueCount] = useState(0);
  const [recommendedBet, setRecommendedBet] = useState(100);

  const calculateTrueCount = (count, decks) => {
    if (decks <= 0) return 0;
    return (count / decks).toFixed(2);
  };

  const updateTrueCount = (newCount) => {
    const tc = parseFloat(calculateTrueCount(newCount, decksRemaining));
    setTrueCount(tc);
    let bet = 100;

    if (tc > 0 && tc <= 2) bet = Math.max(100, bankroll * 0.01);
    else if (tc > 2 && tc <= 4) bet = bankroll * 0.02;
    else if (tc > 4) bet = bankroll * 0.05;

    bet = Math.min(bet, 25000); // cap at ₹25,000
    setRecommendedBet(Math.round(bet));
  };

  const handleCardValue = (value) => {
    const newCount = runningCount + value;
    setRunningCount(newCount);
    updateTrueCount(newCount);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <Card className="bg-zinc-900 text-center p-6 w-full max-w-md rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold mb-4 text-amber-400">
          🔥 Phoenix Blackjack Counter
        </h1>

        <div className="text-lg mb-3">
          <p>Running Count: <span className="font-bold text-amber-400">{runningCount}</span></p>
          <p>True Count: <span className="font-bold text-green-400">{trueCount}</span></p>
          <p>Bankroll: ₹<span className="font-bold text-blue-400">{bankroll.toLocaleString()}</span></p>
        </div>

        <div className="my-4">
          <label className="text-sm text-gray-400">Decks Remaining: {decksRemaining}</label>
          <Slider
            min={1}
            max={8}
            step={0.5}
            defaultValue={[6]}
            onValueChange={(value) => {
              setDecksRemaining(value[0]);
              updateTrueCount(runningCount);
            }}
          />
        </div>

        <CardContent className="flex flex-col gap-3">
          <div className="grid grid-cols-3 gap-2">
            <Button onClick={() => handleCardValue(1)} className="bg-green-600 hover:bg-green-700">+1</Button>
            <Button onClick={() => handleCardValue(0)} className="bg-gray-600 hover:bg-gray-700">0</Button>
            <Button onClick={() => handleCardValue(-1)} className="bg-red-600 hover:bg-red-700">-1</Button>
          </div>

          <div className="mt-5 text-center">
            <h2 className="text-xl font-semibold">💰 Recommended Bet</h2>
            <p className="text-3xl font-bold text-amber-400">₹{recommendedBet.toLocaleString()}</p>
          </div>

          <Button
            onClick={() => setBankroll(bankroll + recommendedBet * (trueCount > 1 ? 0.1 : -0.05))}
            className="bg-amber-500 hover:bg-amber-600 mt-4 text-black font-semibold"
          >
            Place Bet
          </Button>

          <Button
            onClick={() => {
              setRunningCount(0);
              setTrueCount(0);
              setRecommendedBet(100);
            }}
            className="bg-gray-800 hover:bg-gray-700 mt-2"
          >
            Reset Counter
          </Button>
        </CardContent>
      </Card>

      <p className="text-gray-500 text-xs mt-6">
        © 2025 Phoenix Blackjack Counter — Smart Bet Logic Enabled
      </p>
    </div>
  );
}

