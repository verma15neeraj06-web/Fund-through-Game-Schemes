import React, { useState, useEffect } from 'react';
import { Gamepad2, Coins, Sparkles, Trophy, RotateCcw, Play, CheckCircle2, AlertCircle, Timer, HelpCircle, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { TriviaQuestion } from '../types';

interface ArcadeProps {
  onEarnCoins: (amount: number, gameName: string) => void;
}

export const Arcade: React.FC<ArcadeProps> = ({ onEarnCoins }) => {
  const [activeGame, setActiveGame] = useState<'menu' | 'spin' | 'memory' | 'tapper' | 'trivia' | 'merge'>('menu');

  // Spin Wheel State
  const [spinning, setSpinning] = useState(false);
  const [spinResult, setSpinResult] = useState<number | null>(null);

  // Memory Match State
  const [memoryCards, setMemoryCards] = useState<{ id: number; symbol: string; flipped: boolean; matched: boolean }[]>([]);
  const [firstSelected, setFirstSelected] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [memoryWon, setMemoryWon] = useState(false);

  // Tapper State
  const [tapCount, setTapCount] = useState(0);
  const [autoMiners, setAutoMiners] = useState(0);
  const [minerCost, setMinerCost] = useState(100);

  // Trivia State
  const [triviaCategory, setTriviaCategory] = useState('general');
  const [triviaList, setTriviaList] = useState<TriviaQuestion[]>([]);
  const [currentTriviaIndex, setCurrentTriviaIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [triviaScore, setTriviaScore] = useState(0);
  const [triviaLoading, setTriviaLoading] = useState(false);
  const [triviaFinished, setTriviaFinished] = useState(false);

  // Merge 2048 Lite State
  const [tiles, setTiles] = useState<number[]>([2, 2, 4, 0, 0, 2, 0, 0, 0]);
  const [mergeScore, setMergeScore] = useState(0);
  const [mergeWon, setMergeWon] = useState(false);

  // Initialize Memory Match
  const startMemoryGame = () => {
    const symbols = ['🪙', '💎', '🚀', '⭐', '🪙', '💎', '🚀', '⭐'];
    const shuffled = symbols
      .sort(() => Math.random() - 0.5)
      .map((symbol, idx) => ({ id: idx, symbol, flipped: false, matched: false }));
    setMemoryCards(shuffled);
    setFirstSelected(null);
    setMoves(0);
    setMemoryWon(false);
    setActiveGame('memory');
  };

  const handleFlipCard = (id: number) => {
    if (memoryWon) return;
    const clickedCard = memoryCards.find((c) => c.id === id);
    if (!clickedCard || clickedCard.flipped || clickedCard.matched) return;

    const newCards = memoryCards.map((c) => (c.id === id ? { ...c, flipped: true } : c));
    setMemoryCards(newCards);

    if (firstSelected === null) {
      setFirstSelected(id);
    } else {
      setMoves((m) => m + 1);
      const firstCard = memoryCards.find((c) => c.id === firstSelected);
      if (firstCard && firstCard.symbol === clickedCard.symbol) {
        // Match
        setMemoryCards((prev) =>
          prev.map((c) => (c.id === id || c.id === firstSelected ? { ...c, matched: true } : c))
        );
        setFirstSelected(null);

        // Check if all matched
        setTimeout(() => {
          const allMatched = newCards.every((c) => c.id === id || c.id === firstSelected || c.matched);
          if (allMatched || newCards.filter((c) => c.matched).length >= 6) {
            setMemoryWon(true);
            confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
            onEarnCoins(300, 'Memory Match Win');
          }
        }, 200);
      } else {
        // No match
        setTimeout(() => {
          setMemoryCards((prev) =>
            prev.map((c) => (c.id === id || c.id === firstSelected ? { ...c, flipped: false } : c))
          );
          setFirstSelected(null);
        }, 800);
      }
    }
  };

  // Spin Wheel Action
  const spinWheel = () => {
    if (spinning) return;
    setSpinning(true);
    setSpinResult(null);

    setTimeout(() => {
      const prizes = [100, 250, 500, 750, 1000, 200, 150, 400];
      const prize = prizes[Math.floor(Math.random() * prizes.length)];
      setSpinResult(prize);
      setSpinning(false);
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      onEarnCoins(prize, 'Fortune Spin Win');
    }, 2000);
  };

  // Tapper Auto Miner Loop
  useEffect(() => {
    if (autoMiners > 0) {
      const interval = setInterval(() => {
        onEarnCoins(autoMiners * 5, 'Auto Miner Passive');
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [autoMiners]);

  // Load Trivia from API
  const loadTrivia = async (cat: string) => {
    setTriviaLoading(true);
    setTriviaCategory(cat);
    setCurrentTriviaIndex(0);
    setSelectedOption(null);
    setTriviaScore(0);
    setTriviaFinished(false);

    try {
      const res = await fetch('/api/gemini/trivia', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category: cat }),
      });
      const data = await res.json();
      if (data.trivia && data.trivia.length > 0) {
        setTriviaList(data.trivia);
      } else {
        // Fallback mock trivia if API fails
        setTriviaList([
          {
            question: 'What is the primary cryptocurrency backing decentralized finance?',
            options: ['Bitcoin', 'Ethereum', 'Solana', 'Cardano'],
            correctIndex: 1,
            explanation: 'Ethereum pioneered smart contracts and DeFi.',
          },
        ]);
      }
    } catch (e) {
      console.error(e);
      setTriviaList([
        {
          question: 'What is 100 coins equal to in USD standard platform conversion?',
          options: ['$0.10', '$1.00', '$10.00', '$100.00'],
          correctIndex: 1,
          explanation: '100 coins equals exactly $1.00 USD.',
        },
      ]);
    } finally {
      setTriviaLoading(false);
      setActiveGame('trivia');
    }
  };

  const handleTriviaAnswer = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);

    const currentQ = triviaList[currentTriviaIndex];
    const isCorrect = optionIdx === currentQ.correctIndex;
    if (isCorrect) {
      setTriviaScore((s) => s + 1);
    }

    setTimeout(() => {
      if (currentTriviaIndex + 1 < triviaList.length) {
        setCurrentTriviaIndex((i) => i + 1);
        setSelectedOption(null);
      } else {
        setTriviaFinished(true);
        const reward = (triviaScore + (isCorrect ? 1 : 0)) * 125;
        confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
        onEarnCoins(reward, 'AI Trivia Challenge');
      }
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Arcade Header */}
      <div className="flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center border border-amber-500/30">
              <Gamepad2 className="w-6 h-6 text-amber-400" />
            </div>
            <h2 className="text-2xl font-black text-white">CoinStream Arcade</h2>
          </div>
          <p className="text-slate-300 text-sm max-w-xl">
            Play skill-based casual games and daily quests to generate real coins instantly. Every coin earned adds directly to your bank payout balance!
          </p>
        </div>
        {activeGame !== 'menu' && (
          <button
            onClick={() => setActiveGame('menu')}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-all flex items-center space-x-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Back to Arcade Lobby</span>
          </button>
        )}
      </div>

      {/* Main Arcade Views */}
      {activeGame === 'menu' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Game 1: Fortune Spin */}
          <div className="bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-3xl p-6 shadow-xl flex flex-col justify-between group transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full border border-amber-500/30">
                  Instant Win
                </span>
                <span className="text-xs text-slate-400">1 Spin / Day</span>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-amber-500/20 flex items-center justify-center mb-4 border border-amber-500/30 group-hover:scale-110 transition-transform">
                <Sparkles className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Fortune Spin Wheel</h3>
              <p className="text-slate-400 text-xs mt-2">
                Spin the magical wheel of fortune and instantly win up to 1,000 coins credited to your balance.
              </p>
            </div>
            <button
              onClick={() => setActiveGame('spin')}
              className="mt-6 w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center space-x-2"
            >
              <Play className="w-4 h-4 fill-slate-950" />
              <span>Play Spin Wheel</span>
            </button>
          </div>

          {/* Game 2: AI Trivia */}
          <div className="bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-3xl p-6 shadow-xl flex flex-col justify-between group transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/30">
                  AI Powered
                </span>
                <span className="text-xs text-slate-400">Up to 500 Coins</span>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-4 border border-emerald-500/30 group-hover:scale-110 transition-transform">
                <HelpCircle className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white">AI Daily Trivia Challenge</h3>
              <p className="text-slate-400 text-xs mt-2">
                Test your knowledge with dynamic AI-generated trivia across technology, finance, and pop culture.
              </p>
            </div>
            <button
              onClick={() => loadTrivia('technology and finance')}
              className="mt-6 w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center space-x-2"
            >
              <Play className="w-4 h-4 fill-slate-950" />
              <span>Start AI Trivia</span>
            </button>
          </div>

          {/* Game 3: Memory Match */}
          <div className="bg-slate-900 border border-slate-800 hover:border-blue-500/50 rounded-3xl p-6 shadow-xl flex flex-col justify-between group transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full border border-blue-500/30">
                  Skill Game
                </span>
                <span className="text-xs text-slate-400">Win 300 Coins</span>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-4 border border-blue-500/30 group-hover:scale-110 transition-transform">
                <Gamepad2 className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Memory Match Pairs</h3>
              <p className="text-slate-400 text-xs mt-2">
                Flip cards and match identical icons in the fewest moves possible to claim your coin reward.
              </p>
            </div>
            <button
              onClick={startMemoryGame}
              className="mt-6 w-full py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-400 hover:to-indigo-400 text-white font-extrabold text-sm shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center space-x-2"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Play Memory Match</span>
            </button>
          </div>

          {/* Game 4: Crypto Tapper */}
          <div className="bg-slate-900 border border-slate-800 hover:border-purple-500/50 rounded-3xl p-6 shadow-xl flex flex-col justify-between group transition-all">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full border border-purple-500/30">
                  Idle Clicker
                </span>
                <span className="text-xs text-slate-400">Passive Income</span>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-4 border border-purple-500/30 group-hover:scale-110 transition-transform">
                <Zap className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Crypto Tapper & Miner</h3>
              <p className="text-slate-400 text-xs mt-2">
                Tap the gold coin to mine instantly and hire automated mining rigs to earn coins passively.
              </p>
            </div>
            <button
              onClick={() => setActiveGame('tapper')}
              className="mt-6 w-full py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white font-extrabold text-sm shadow-lg shadow-purple-500/20 transition-all flex items-center justify-center space-x-2"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Launch Tapper</span>
            </button>
          </div>

        </div>
      )}

      {/* Game 1 View: Spin Wheel */}
      {activeGame === 'spin' && (
        <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl text-center space-y-6">
          <h3 className="text-2xl font-black text-white">Fortune Spin & Win</h3>
          <p className="text-slate-300 text-sm">Tap below to spin the wheel and win your coin reward!</p>

          <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-600 p-2 shadow-2xl flex items-center justify-center relative">
            <div className={`w-full h-full bg-slate-950 rounded-full flex flex-col items-center justify-center transition-all duration-1000 ${spinning ? 'rotate-[720deg]' : ''}`}>
              <Coins className="w-12 h-12 text-amber-400 animate-pulse" />
              <span className="text-xs font-bold text-slate-400 mt-2">{spinning ? 'Spinning...' : 'Lucky Wheel'}</span>
            </div>
          </div>

          {spinResult !== null && (
            <div className="bg-emerald-950/60 border border-emerald-500/50 rounded-2xl p-4 animate-bounce">
              <span className="text-emerald-400 font-extrabold text-lg">🎉 You Won {spinResult} Coins!</span>
              <p className="text-xs text-slate-300 mt-1">Successfully credited to your account balance.</p>
            </div>
          )}

          <button
            onClick={spinWheel}
            disabled={spinning}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-base shadow-xl transition-all disabled:opacity-50"
          >
            {spinning ? 'Spinning Wheel...' : 'SPIN NOW 🪙'}
          </button>
        </div>
      )}

      {/* Game 2 View: AI Trivia */}
      {activeGame === 'trivia' && (
        <div className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/30">
              AI Trivia Challenge
            </span>
            <span className="text-xs text-slate-400">
              Question {currentTriviaIndex + 1} of {triviaList.length}
            </span>
          </div>

          {triviaLoading ? (
            <div className="text-center py-16 space-y-4">
              <Sparkles className="w-10 h-10 text-emerald-400 animate-spin mx-auto" />
              <p className="text-slate-300 text-sm font-semibold">Gemini AI is generating your trivia challenge...</p>
            </div>
          ) : triviaFinished ? (
            <div className="text-center py-12 space-y-6">
              <Trophy className="w-16 h-16 text-amber-400 mx-auto animate-bounce" />
              <h3 className="text-2xl font-black text-white">Trivia Challenge Completed!</h3>
              <p className="text-slate-300 text-sm">
                You scored <span className="text-amber-400 font-bold">{triviaScore} / {triviaList.length}</span> correct answers!
              </p>
              <button
                onClick={() => setActiveGame('menu')}
                className="px-8 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-extrabold text-sm shadow-lg"
              >
                Back to Arcade
              </button>
            </div>
          ) : triviaList[currentTriviaIndex] ? (
            <div className="space-y-6">
              <h4 className="text-lg font-bold text-white">{triviaList[currentTriviaIndex].question}</h4>

              <div className="space-y-3">
                {triviaList[currentTriviaIndex].options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === triviaList[currentTriviaIndex].correctIndex;
                  let btnStyle = 'bg-slate-800 border-slate-700 text-white hover:border-emerald-500';

                  if (selectedOption !== null) {
                    if (isCorrect) btnStyle = 'bg-emerald-950 border-emerald-500 text-emerald-300';
                    else if (isSelected) btnStyle = 'bg-rose-950 border-rose-500 text-rose-300';
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleTriviaAnswer(idx)}
                      disabled={selectedOption !== null}
                      className={`w-full text-left p-4 rounded-2xl border font-semibold text-sm transition-all flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {selectedOption !== null && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="bg-slate-800/80 p-4 rounded-2xl text-xs text-slate-300 border border-slate-700">
                  <span className="font-bold text-emerald-400 block mb-1">Explanation:</span>
                  {triviaList[currentTriviaIndex].explanation}
                </div>
              )}
            </div>
          ) : null}
        </div>
      )}

      {/* Game 3 View: Memory Match */}
      {activeGame === 'memory' && (
        <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl text-center space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white">Memory Match Pairs</h3>
            <span className="text-xs text-slate-400">Moves: {moves}</span>
          </div>

          {memoryWon ? (
            <div className="py-8 space-y-4">
              <Trophy className="w-16 h-16 text-amber-400 mx-auto animate-bounce" />
              <h4 className="text-2xl font-black text-white">You Won 300 Coins!</h4>
              <p className="text-slate-300 text-sm">Successfully matched all pairs in {moves} moves.</p>
              <button
                onClick={startMemoryGame}
                className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-400 text-white font-bold text-xs"
              >
                Play Again
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-4">
              {memoryCards.map((card) => (
                <button
                  key={card.id}
                  onClick={() => handleFlipCard(card.id)}
                  className={`h-20 rounded-2xl text-2xl font-black transition-all flex items-center justify-center border ${
                    card.flipped || card.matched
                      ? 'bg-slate-800 border-amber-500 text-amber-400 shadow-lg'
                      : 'bg-slate-800/50 border-slate-700 text-slate-600 hover:border-slate-500'
                  }`}
                >
                  {card.flipped || card.matched ? card.symbol : '❓'}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Game 4 View: Crypto Tapper */}
      {activeGame === 'tapper' && (
        <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl text-center space-y-6">
          <h3 className="text-2xl font-black text-white">Crypto Tapper & Miner</h3>
          <p className="text-slate-300 text-sm">Tap the coin to mine instantly or buy auto-miners for passive income.</p>

          <div
            onClick={() => {
              onEarnCoins(5, 'Manual Tap');
              confetti({ particleCount: 15, spread: 40, origin: { y: 0.6 } });
            }}
            className="w-36 h-36 mx-auto rounded-full bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-600 p-2 shadow-2xl flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-transform"
          >
            <div className="w-full h-full bg-slate-950 rounded-full flex flex-col items-center justify-center">
              <Coins className="w-14 h-14 text-amber-400 animate-pulse" />
              <span className="text-xs font-bold text-amber-300 mt-1">+5 Coins</span>
            </div>
          </div>

          <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-white">Auto Miners Active: {autoMiners}</div>
              <div className="text-[10px] text-slate-400">Generates +{autoMiners * 5} coins every 3s</div>
            </div>
            <button
              onClick={() => {
                setAutoMiners((m) => m + 1);
                onEarnCoins(5, 'Auto Miner Hired');
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-xs shadow-md hover:opacity-90 transition-all"
            >
              Hire Miner (Cost: 100 🪙)
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
