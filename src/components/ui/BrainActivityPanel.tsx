import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Activity, X, Play, Pause, SkipForward, SkipBack, Sparkles, 
  Search, ArrowRight, Zap, RefreshCw, CheckCircle2, 
  Sliders, Info, BookOpen, Film, Gamepad2, Dumbbell, 
  Music, Brain, Calculator, MessageSquare, Utensils, Moon
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { presetActivities, predictBrainActivity, BrainActivity } from '../../lib/brainActivityData';

const iconMap: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen size={18} />,
  Film: <Film size={18} />,
  Gamepad2: <Gamepad2 size={18} />,
  Dumbbell: <Dumbbell size={18} />,
  Music: <Music size={18} />,
  Brain: <Brain size={18} />,
  Calculator: <Calculator size={18} />,
  MessageSquare: <MessageSquare size={18} />,
  Utensils: <Utensils size={18} />,
  Moon: <Moon size={18} />,
  Sparkles: <Sparkles size={18} />,
  Zap: <Zap size={18} />
};

export function BrainActivityPanel() {
  const { 
    isBrainActivityOpen, 
    setIsBrainActivityOpen, 
    activeActivity, 
    setActiveActivity,
    isActivityLoopPlaying,
    setIsActivityLoopPlaying,
    activityFiringStageIndex,
    setActivityFiringStageIndex,
    activitySpeed,
    setActivitySpeed,
    setSelectedPart,
    partSettings
  } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [predictedActivitiesHistory, setPredictedActivitiesHistory] = useState<BrainActivity[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isPredicting, setIsPredicting] = useState(false);

  const categories = [
    { id: 'all', label: 'All Activities' },
    { id: 'Cognition', label: 'Cognitive' },
    { id: 'Physical', label: 'Motor & Sports' },
    { id: 'Entertainment', label: 'Media & Games' },
    { id: 'Emotional & Relaxation', label: 'Rest & Focus' },
    { id: 'Daily', label: 'Daily Tasks' }
  ];

  const filteredPresets = presetActivities.filter(activity => {
    if (activeCategory === 'all') return true;
    return activity.category === activeCategory;
  });

  const handleSelectActivity = (activity: BrainActivity) => {
    setActiveActivity(activity);
    setActivityFiringStageIndex(0);
    setIsActivityLoopPlaying(true);
  };

  const handlePredict = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsPredicting(true);
    setTimeout(() => {
      const predicted = predictBrainActivity(searchQuery.trim());
      setPredictedActivitiesHistory(prev => [predicted, ...prev.filter(p => p.id !== predicted.id)].slice(0, 5));
      setActiveActivity(predicted);
      setActivityFiringStageIndex(0);
      setIsActivityLoopPlaying(true);
      setIsPredicting(false);
    }, 250);
  };

  const handleNextStage = () => {
    if (!activeActivity || !activeActivity.stages.length) return;
    setActivityFiringStageIndex((activityFiringStageIndex + 1) % activeActivity.stages.length);
  };

  const handlePrevStage = () => {
    if (!activeActivity || !activeActivity.stages.length) return;
    setActivityFiringStageIndex((activityFiringStageIndex - 1 + activeActivity.stages.length) % activeActivity.stages.length);
  };

  const currentStage = activeActivity?.stages?.[activityFiringStageIndex];

  return (
    <AnimatePresence>
      {isBrainActivityOpen && (
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="landscape-compact-drawer fixed top-20 md:top-24 left-4 md:left-10 bottom-16 md:bottom-20 w-[360px] md:w-[440px] max-w-[calc(100vw-2rem)] glass-panel flex flex-col overflow-hidden pointer-events-auto z-50 rounded-2xl shadow-2xl border border-white/20 backdrop-blur-2xl bg-black/75"
        >
          {/* Header */}
          <div className="p-4 md:p-5 border-b border-white/10 flex justify-between items-center bg-black/40">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
                <Activity size={20} className="animate-pulse" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-base tracking-wide flex items-center gap-2">
                  Brain Activity
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
                    Live Circuit
                  </span>
                </h3>
                <p className="text-xs text-white/50">Simulate neural networks across activities</p>
              </div>
            </div>
            <button 
              onClick={() => setIsBrainActivityOpen(false)}
              className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
              title="Close Panel"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-4 md:p-5 space-y-5 custom-scrollbar">
            
            {/* Active Activity Control Deck */}
            {activeActivity && (
              <div className="p-4 rounded-xl bg-gradient-to-b from-amber-500/10 via-black/40 to-black/60 border border-amber-500/30 shadow-lg space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/40 shrink-0 mt-0.5">
                      {iconMap[activeActivity.icon] || <Activity size={20} />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-amber-400 font-mono">
                          {activeActivity.category}
                        </span>
                        <span className="text-white/30">•</span>
                        <span className="text-[10px] text-white/50">
                          {activeActivity.partIds.length} Brain Regions Active
                        </span>
                      </div>
                      <h4 className="text-lg font-serif text-white font-medium">
                        {activeActivity.title}
                      </h4>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveActivity(null)}
                    className="text-xs text-white/40 hover:text-white p-1 rounded hover:bg-white/10 transition-colors"
                    title="Exit Activity Mode"
                  >
                    <X size={16} />
                  </button>
                </div>

                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  {activeActivity.description}
                </p>

                {/* Neural Activity Loop Stage Visualizer */}
                <div className="p-3 rounded-lg bg-black/60 border border-white/10 space-y-2.5">
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <Zap size={14} className="text-amber-400 animate-pulse" />
                      <span className="font-semibold text-white/90">Firing Loop</span>
                      <span className="text-amber-300 font-mono text-[11px]">
                        Stage {activityFiringStageIndex + 1}/{activeActivity.stages.length}
                      </span>
                    </div>
                    
                    {/* Loop Speed Controller */}
                    <div className="flex items-center gap-1 bg-white/5 p-0.5 rounded-md border border-white/10">
                      {(['slow', 'normal', 'fast'] as const).map(speed => (
                        <button
                          key={speed}
                          onClick={() => setActivitySpeed(speed)}
                          className={`px-1.5 py-0.5 text-[9px] uppercase font-mono rounded transition-colors ${
                            activitySpeed === speed 
                              ? 'bg-amber-500/30 text-amber-200 border border-amber-400/40 font-bold' 
                              : 'text-white/40 hover:text-white'
                          }`}
                        >
                          {speed}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Stage Progress Bar / Cards */}
                  <div className="grid grid-cols-3 gap-1.5">
                    {activeActivity.stages.map((stage, idx) => {
                      const isCurrent = activityFiringStageIndex === idx;
                      return (
                        <button
                          key={stage.id || idx}
                          onClick={() => setActivityFiringStageIndex(idx)}
                          className={`p-2 rounded-lg text-left transition-all border ${
                            isCurrent
                              ? 'bg-amber-500/25 border-amber-400 text-white shadow-[0_0_12px_rgba(251,191,36,0.25)]'
                              : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10 hover:text-white/80'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className={`text-[9px] font-mono uppercase ${isCurrent ? 'text-amber-300 font-bold' : 'text-white/40'}`}>
                              Step {idx + 1}
                            </span>
                            {isCurrent && <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />}
                          </div>
                          <div className="text-[11px] font-medium truncate leading-tight">
                            {stage.name}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Current Active Stage Description */}
                  {currentStage && (
                    <div className="pt-2 border-t border-white/5 flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                      <p className="text-[11px] text-amber-200/90 leading-relaxed italic">
                        "{currentStage.description}"
                      </p>
                    </div>
                  )}

                  {/* Playback Controls */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={handlePrevStage}
                        className="p-1.5 rounded-md bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition-colors"
                        title="Previous Stage"
                      >
                        <SkipBack size={14} />
                      </button>
                      <button
                        onClick={() => setIsActivityLoopPlaying(!isActivityLoopPlaying)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                          isActivityLoopPlaying 
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                      >
                        {isActivityLoopPlaying ? <Pause size={13} /> : <Play size={13} />}
                        <span>{isActivityLoopPlaying ? 'Pause Loop' : 'Play Loop'}</span>
                      </button>
                      <button
                        onClick={handleNextStage}
                        className="p-1.5 rounded-md bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition-colors"
                        title="Next Stage"
                      >
                        <SkipForward size={14} />
                      </button>
                    </div>

                    <span className="text-[10px] font-mono text-white/40">
                      Hover color (#c9a882) active
                    </span>
                  </div>
                </div>

                {/* Circuit Details List */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-white/80">Activated Circuit Elements</span>
                    <span className="text-[10px] text-white/40 font-mono">Click to inspect in 3D</span>
                  </div>
                  <div className="space-y-1.5 max-h-36 overflow-y-auto custom-scrollbar pr-1">
                    {activeActivity.partIds.map(partId => {
                      const setting = partSettings[partId];
                      const isPartFiring = currentStage?.partIds.includes(partId);
                      const partName = setting?.customName || partId.replace('.glb', '');
                      
                      return (
                        <button
                          key={partId}
                          onClick={() => setSelectedPart(partId)}
                          className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-all text-xs border ${
                            isPartFiring 
                              ? 'bg-amber-500/20 border-amber-400/50 text-white font-medium' 
                              : 'bg-white/5 border-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <div className={`w-2 h-2 rounded-full ${isPartFiring ? 'bg-amber-400 animate-pulse' : 'bg-white/30'}`} />
                            <span className="truncate">{partName}</span>
                          </div>
                          {isPartFiring && (
                            <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 shrink-0">
                              Firing
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>
            )}

            {/* AI Activity Predictor / Search */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-amber-400" />
                <span className="text-xs font-semibold text-white tracking-wide uppercase font-mono">
                  Activity Predictor
                </span>
              </div>
              <p className="text-xs text-white/60">
                Type any real-world activity, hobby, or task to predict which brain networks will activate:
              </p>
              
              <form onSubmit={handlePredict} className="flex gap-2">
                <div className="relative flex-1">
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g. driving a racecar, playing chess, cooking pasta..."
                    className="w-full pl-9 pr-3 py-2 bg-black/50 border border-white/15 rounded-lg text-xs text-white placeholder-white/30 focus:outline-none focus:border-amber-400/60 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!searchQuery.trim() || isPredicting}
                  className="px-3.5 py-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 text-xs font-semibold flex items-center gap-1.5 transition-all disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
                >
                  {isPredicting ? (
                    <RefreshCw size={14} className="animate-spin" />
                  ) : (
                    <>
                      <span>Predict</span>
                      <ArrowRight size={13} />
                    </>
                  )}
                </button>
              </form>

              {/* Sample Prediction Suggestions */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[
                  'Learning a foreign language',
                  'Painting a landscape',
                  'Solving a sudoku puzzle',
                  'Public speaking',
                  'Rock climbing'
                ].map(prompt => (
                  <button
                    key={prompt}
                    onClick={() => {
                      setSearchQuery(prompt);
                      const predicted = predictBrainActivity(prompt);
                      setPredictedActivitiesHistory(prev => [predicted, ...prev.filter(p => p.id !== predicted.id)].slice(0, 5));
                      setActiveActivity(predicted);
                      setActivityFiringStageIndex(0);
                      setIsActivityLoopPlaying(true);
                    }}
                    className="px-2 py-1 rounded-md bg-white/5 hover:bg-white/10 text-[10px] text-white/60 hover:text-white/90 border border-white/5 transition-colors"
                  >
                    + {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Presets List */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-white tracking-wide">
                  Standard Activities
                </span>
                <span className="text-[10px] text-white/40 font-mono">
                  {filteredPresets.length} available
                </span>
              </div>

              {/* Category Filter Chips */}
              <div className="flex gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-medium whitespace-nowrap transition-colors border ${
                      activeCategory === cat.id
                        ? 'bg-white text-black border-white'
                        : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Activity Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {filteredPresets.map(activity => {
                  const isCurrent = activeActivity?.id === activity.id;
                  return (
                    <button
                      key={activity.id}
                      onClick={() => handleSelectActivity(activity)}
                      className={`p-3.5 rounded-xl text-left transition-all border flex flex-col justify-between gap-2.5 group ${
                        isCurrent
                          ? 'bg-amber-500/20 border-amber-400 text-white shadow-[0_0_15px_rgba(251,191,36,0.2)]'
                          : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="p-2 rounded-lg bg-white/5 text-amber-300 border border-white/10 group-hover:scale-105 transition-transform">
                          {iconMap[activity.icon] || <Activity size={16} />}
                        </div>
                        <span className="text-[9px] uppercase font-mono text-white/40">
                          {activity.stages.length} Stages
                        </span>
                      </div>

                      <div>
                        <div className="text-sm font-semibold text-white group-hover:text-amber-200 transition-colors">
                          {activity.title}
                        </div>
                        <p className="text-[10px] text-white/50 line-clamp-2 mt-0.5 leading-relaxed">
                          {activity.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[9px] text-white/40">
                        <span>{activity.partIds.length} regions</span>
                        <span className="text-amber-400/80 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                          Simulate &rarr;
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Predicted History if any */}
            {predictedActivitiesHistory.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-white/10">
                <span className="text-xs font-semibold text-white/70">Recently Predicted</span>
                <div className="flex flex-col gap-1.5">
                  {predictedActivitiesHistory.map(hist => (
                    <button
                      key={hist.id}
                      onClick={() => handleSelectActivity(hist)}
                      className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-left flex items-center justify-between text-xs transition-colors"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Sparkles size={14} className="text-amber-400 shrink-0" />
                        <span className="text-white truncate">{hist.title}</span>
                      </div>
                      <span className="text-[10px] text-white/40 font-mono shrink-0">
                        {hist.partIds.length} parts
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Footer Info */}
          <div className="p-3 bg-black/80 border-t border-white/10 flex items-center justify-between text-[11px] text-white/50">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>Active parts rendered in Gold/Bronze (#c9a882)</span>
            </div>
            {activeActivity && (
              <button
                onClick={() => setActiveActivity(null)}
                className="text-white/70 hover:text-white underline"
              >
                Clear
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
