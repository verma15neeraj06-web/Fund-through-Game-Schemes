import React, { useState } from 'react';
import { Award, Trophy, Globe, Sparkles, Landmark, ArrowRight, Search } from 'lucide-react';
import { AnnualAward } from '../types';

interface AwardsSectionProps {
  awards: AnnualAward[];
}

export const AwardsSection: React.FC<AwardsSectionProps> = ({ awards }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const categories = [
    'All', 'Art', 'Literature', 'Dance', 'Film', 'Acting', 'Medicine', 
    'Engineering', 'Agriculture', 'Sports', 'Industry', 'Banking', 
    'Entrepreneurship', 'Leadership', 'Courage', 'Organization'
  ];

  const filteredAwards = awards.filter((a) => {
    const matchesCat = selectedCategory === 'All' || a.category === selectedCategory;
    const matchesSearch = a.recipientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          a.country.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center border border-amber-500/40">
              <Trophy className="w-7 h-7 text-amber-400" />
            </div>
            <h2 className="text-2xl font-black text-white">CoinStream Annual Global Awards & Honors</h2>
          </div>
          <p className="text-slate-300 text-sm max-w-2xl">
            Celebrating exceptional global achievement across Art, Literature, Dance, Film, Acting, Medicine, Engineering, Agriculture, Sports, Industry, Banking, Entrepreneurship, Presidents, Governors, Courage, and Organizations. Each award includes a verified real bank payout prize.
          </p>
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Categories Horizontal Scroll */}
        <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 scrollbar-none">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow-md'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-72 shrink-0">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search laureates or countries..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-white text-xs focus:outline-none focus:border-amber-500"
          />
        </div>

      </div>

      {/* Awards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAwards.length === 0 ? (
          <div className="col-span-full text-center py-16 text-slate-500 text-sm">
            No annual awards found matching your criteria.
          </div>
        ) : (
          filteredAwards.map((award) => (
            <div key={award.id} className="bg-slate-900 border border-slate-800 hover:border-amber-500/50 rounded-3xl p-6 shadow-xl flex flex-col justify-between group transition-all">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold bg-amber-500/20 text-amber-400 px-3 py-1 rounded-full border border-amber-500/30">
                    {award.category}
                  </span>
                  <span className="text-xs font-black text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-lg border border-emerald-800">
                    ${award.prizeUsd.toLocaleString()} USD Bank Prize
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">{award.recipientName}</h3>
                  <div className="text-xs text-slate-400 mt-0.5 flex items-center space-x-1">
                    <Globe className="w-3.5 h-3.5 text-slate-500" />
                    <span>{award.country} • {award.year} Annual Laureate</span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {award.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Real Bank Payout:</span>
                <span className="text-amber-300 font-bold flex items-center">
                  <Landmark className="w-4 h-4 mr-1 text-emerald-400" /> Verified & Issued
                </span>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
