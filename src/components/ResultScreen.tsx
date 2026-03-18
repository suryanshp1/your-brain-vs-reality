import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { useGame } from '../store/GameContext';
import * as d3 from 'd3';
import { Share2, RotateCcw } from 'lucide-react';
import { soundEngine } from '../utils/sound';

export default function ResultScreen() {
  const { results, resetGame } = useGame();
  const svgRef = useRef<SVGSVGElement>(null);

  // Calculate average error and score
  const avgError = results.length > 0 
    ? results.reduce((acc, curr) => acc + curr.errorPercentage, 0) / results.length 
    : 0;
  
  // Score is 100 - avgError (clamped to 0-100)
  const score = Math.max(0, Math.min(100, 100 - avgError));

  let title = '';
  if (score >= 90) title = 'Perception Master';
  else if (score >= 70) title = 'Reality Navigator';
  else if (score >= 50) title = 'Average Brain';
  else title = 'Easily Fooled';

  useEffect(() => {
    if (!svgRef.current || results.length === 0) return;

    const categories = ['size', 'color', 'motion', 'shape', 'perspective'];
    const data = categories.map(cat => {
      const catResults = results.filter(r => r.category === cat);
      if (catResults.length === 0) return { axis: cat, value: 100 }; // Default if not tested
      const catAvgError = catResults.reduce((acc, curr) => acc + curr.errorPercentage, 0) / catResults.length;
      return { axis: cat, value: Math.max(0, 100 - catAvgError) };
    });

    const width = 300;
    const height = 300;
    const margin = 40;
    const radius = Math.min(width, height) / 2 - margin;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous

    const g = svg.append("g")
      .attr("transform", `translate(${width/2},${height/2})`);

    // Draw grid
    const levels = 5;
    const angleSlice = Math.PI * 2 / categories.length;

    // Circular grid lines
    for (let i = 0; i < levels; i++) {
      const levelFactor = radius * ((i + 1) / levels);
      g.selectAll(`.grid-circle-${i}`)
        .data(categories)
        .enter()
        .append("line")
        .attr("x1", (d, j) => levelFactor * Math.cos(angleSlice * j - Math.PI/2))
        .attr("y1", (d, j) => levelFactor * Math.sin(angleSlice * j - Math.PI/2))
        .attr("x2", (d, j) => levelFactor * Math.cos(angleSlice * (j+1) - Math.PI/2))
        .attr("y2", (d, j) => levelFactor * Math.sin(angleSlice * (j+1) - Math.PI/2))
        .style("stroke", "rgba(255,255,255,0.1)")
        .style("stroke-width", "1px");
    }

    // Axes
    const axis = g.selectAll(".axis")
      .data(categories)
      .enter()
      .append("g")
      .attr("class", "axis");

    axis.append("line")
      .attr("x1", 0)
      .attr("y1", 0)
      .attr("x2", (d, i) => radius * Math.cos(angleSlice * i - Math.PI/2))
      .attr("y2", (d, i) => radius * Math.sin(angleSlice * i - Math.PI/2))
      .style("stroke", "rgba(255,255,255,0.2)")
      .style("stroke-width", "1px");

    // Labels
    axis.append("text")
      .attr("class", "legend")
      .style("font-size", "10px")
      .style("fill", "#888")
      .style("font-family", "var(--font-mono)")
      .attr("text-anchor", "middle")
      .attr("dy", "0.35em")
      .attr("x", (d, i) => (radius + 20) * Math.cos(angleSlice * i - Math.PI/2))
      .attr("y", (d, i) => (radius + 20) * Math.sin(angleSlice * i - Math.PI/2))
      .text(d => d.toUpperCase());

    // Draw data polygon
    const radarLine = d3.lineRadial<{axis: string, value: number}>()
      .angle((d, i) => i * angleSlice)
      .radius(d => radius * (d.value / 100))
      .curve(d3.curveLinearClosed);

    g.append("path")
      .datum(data)
      .attr("d", radarLine)
      .style("fill", "var(--color-primary)")
      .style("fill-opacity", 0.3)
      .style("stroke", "var(--color-primary)")
      .style("stroke-width", 2)
      .style("filter", "drop-shadow(0 0 10px rgba(123,97,255,0.5))");

    // Data points
    g.selectAll(".radar-point")
      .data(data)
      .enter()
      .append("circle")
      .attr("class", "radar-point")
      .attr("r", 4)
      .attr("cx", (d, i) => radius * (d.value / 100) * Math.cos(angleSlice * i - Math.PI/2))
      .attr("cy", (d, i) => radius * (d.value / 100) * Math.sin(angleSlice * i - Math.PI/2))
      .style("fill", "var(--color-accent)");

  }, [results]);

  const handleShare = () => {
    soundEngine.playClick();
    const text = `Can your brain beat reality?\nMy Brain Score: ${score.toFixed(0)}\nTitle: ${title}\n\nTest your perception at Your Brain vs Reality!`;
    if (navigator.share) {
      navigator.share({
        title: 'Your Brain vs Reality',
        text: text,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(text);
      alert('Results copied to clipboard!');
    }
  };

  const handleReset = () => {
    soundEngine.playClick();
    resetGame();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[var(--color-bg)]">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl flex flex-col items-center"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 text-center">Experiment Complete</h2>
        <p className="text-gray-400 mb-8 sm:mb-12 text-center font-mono">Your brain has been analyzed.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 w-full">
          
          {/* Score Card */}
          <div className="bg-[#1A1D24] rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center border border-white/5 shadow-2xl">
            <h3 className="text-gray-400 font-mono uppercase tracking-widest text-xs sm:text-sm mb-4">Perception Score</h3>
            <div className="text-6xl sm:text-7xl md:text-8xl font-bold text-white mb-4 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              {score.toFixed(0)}
            </div>
            <div className="px-4 py-1 rounded-full bg-[var(--color-primary)]/20 text-[var(--color-primary)] font-bold text-base sm:text-lg mb-6 sm:mb-8 text-center">
              {title}
            </div>
            
            <p className="text-center text-gray-400 max-w-xs">
              You are more perceptive than <span className="text-white font-bold">{(score * 0.8).toFixed(0)}%</span> of people.
            </p>
          </div>

          {/* Radar Chart */}
          <div className="bg-[#1A1D24] rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center border border-white/5 shadow-2xl overflow-hidden">
            <h3 className="text-gray-400 font-mono uppercase tracking-widest text-xs sm:text-sm mb-4">Accuracy Profile</h3>
            <div className="w-full flex justify-center scale-90 sm:scale-100">
              <svg ref={svgRef} width="300" height="300" className="overflow-visible"></svg>
            </div>
          </div>

        </div>

        <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 sm:px-0">
          <button
            onClick={handleShare}
            className="flex items-center justify-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-[var(--color-primary)] text-white font-bold text-base sm:text-lg rounded-full hover:bg-opacity-90 transition-all shadow-[0_0_20px_rgba(123,97,255,0.4)] w-full sm:w-auto"
          >
            <Share2 size={20} />
            Share Results
          </button>
          <button
            onClick={handleReset}
            className="flex items-center justify-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-white/10 text-white font-bold text-base sm:text-lg rounded-full hover:bg-white/20 transition-all border border-white/20 w-full sm:w-auto"
          >
            <RotateCcw size={20} />
            Try Again
          </button>
        </div>

      </motion.div>
    </div>
  );
}
