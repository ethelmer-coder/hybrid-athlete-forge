import React, { useState } from 'react';
import { WeeklyPlan, DayPlan, WorkoutSession } from '../types';
import { Clock, Zap, Flame, Info, Dumbbell, Footprints, Bed, Move, RefreshCw, Timer, Heart, ChevronRight } from 'lucide-react';
import { updatePlanWithFeedback } from '../services/geminiService';

interface Props {
  plan: WeeklyPlan;
  onUpdatePlan: (newPlan: WeeklyPlan) => void;
}

const WorkoutIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'Run': return <Footprints className="w-5 h-5 text-blue-400" />;
    case 'Strength': return <Dumbbell className="w-5 h-5 text-emerald-400" />;
    case 'Hybrid': return <Zap className="w-5 h-5 text-purple-400" />;
    case 'Cardio': return <Flame className="w-5 h-5 text-orange-400" />;
    case 'Mobility': return <Move className="w-5 h-5 text-yellow-400" />;
    case 'Rest': return <Bed className="w-5 h-5 text-slate-500" />;
    default: return <Info className="w-5 h-5 text-slate-400" />;
  }
};

export const Dashboard: React.FC<Props> = ({ plan, onUpdatePlan }) => {
  const [selectedDay, setSelectedDay] = useState<DayPlan | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdate = async () => {
    if (!feedback.trim()) return;
    setIsUpdating(true);
    try {
      const newPlan = await updatePlanWithFeedback(plan, feedback);
      onUpdatePlan(newPlan);
      setFeedback('');
      setIsEditing(false);
    } catch (e) {
      alert("Failed to update plan. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white">Weekly Schedule</h2>
            <p className="text-slate-400 max-w-2xl mt-1">{plan.overview}</p>
          </div>
          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 max-w-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">Nutrition Tip</h3>
            <p className="text-sm text-slate-300">{plan.nutritionTip}</p>
          </div>
        </div>
        
        <button 
          onClick={() => setIsEditing(!isEditing)}
          className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
        >
          <RefreshCw className="w-3 h-3" />
          {isEditing ? 'Cancel Adjustment' : 'Adjust Plan with AI'}
        </button>

        {isEditing && (
          <div className="bg-slate-800 p-4 rounded-lg border border-emerald-500/30 animate-fade-in">
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="e.g., 'Make Wednesday a rest day' or 'Swap running for rowing this week'..."
              className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white text-sm mb-3 focus:border-emerald-500 outline-none"
            />
            <button 
              onClick={handleUpdate}
              disabled={isUpdating}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded text-sm font-medium disabled:opacity-50"
            >
              {isUpdating ? 'Updating Schedule...' : 'Apply Changes'}
            </button>
          </div>
        )}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {plan.schedule.map((day, idx) => (
          <div 
            key={idx} 
            onClick={() => setSelectedDay(day)}
            className={`bg-slate-800 rounded-xl p-5 cursor-pointer transition-all hover:translate-y-[-2px] border border-slate-700 hover:border-emerald-500/50 ${day.sessions.some(s => s.type === 'Rest') ? 'opacity-75' : ''}`}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg text-white">{day.dayName}</h3>
              <div className="flex gap-1">
                {day.sessions.map((s, i) => (
                  <div key={i} title={s.type} className="bg-slate-700 p-1 rounded">
                    <WorkoutIcon type={s.type} />
                  </div>
                ))}
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-4 line-clamp-2 h-10">{day.focus}</p>
            
            <div className="space-y-2">
              {day.sessions.map((session) => (
                <div key={session.id} className="flex items-center gap-2 text-xs text-slate-300 bg-slate-900/50 p-2 rounded">
                  <Clock className="w-3 h-3 text-slate-500" />
                  <span>{session.durationMinutes}m</span>
                  <span className="w-px h-3 bg-slate-700 mx-1"></span>
                  <span className={`${session.rpe > 7 ? 'text-red-400' : session.rpe > 4 ? 'text-orange-400' : 'text-green-400'}`}>
                    RPE {session.rpe}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Workout Detail Modal */}
      {selectedDay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedDay(null)}>
          <div 
            className="bg-slate-900 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-700 shadow-2xl" 
            onClick={e => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-slate-900 border-b border-slate-800 p-6 flex justify-between items-center z-10">
              <div>
                <h2 className="text-2xl font-bold text-white">{selectedDay.dayName}</h2>
                <p className="text-emerald-400 text-sm font-medium">{selectedDay.focus}</p>
              </div>
              <button 
                onClick={() => setSelectedDay(null)}
                className="text-slate-400 hover:text-white p-2"
              >
                ✕
              </button>
            </div>
            
            <div className="p-6 space-y-8">
              {selectedDay.sessions.map((session, index) => (
                <div key={index} className="animate-fade-in">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 bg-slate-800 rounded-xl border border-slate-700 shrink-0">
                       <WorkoutIcon type={session.type} />
                    </div>
                    <div className="w-full">
                      <h3 className="text-xl font-bold text-white">{session.title}</h3>
                      <div className="flex flex-wrap gap-3 mt-3 text-sm text-slate-400">
                        <span className="flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
                          <Clock className="w-3.5 h-3.5 text-slate-400" /> {session.durationMinutes} mins
                        </span>
                        <span className="flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
                          <Zap className="w-3.5 h-3.5 text-yellow-400" /> RPE {session.rpe}/10
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Pacing Strategy Card - Prominent for Runs */}
                  {(session.type === 'Run' || session.type === 'Cardio' || session.type === 'Hybrid') && (session.pacing !== 'N/A' || session.targetZone !== 'N/A') && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      {session.pacing && session.pacing !== 'N/A' && (
                        <div className="bg-slate-800/50 border border-blue-500/20 rounded-xl p-4 flex items-center gap-4 relative overflow-hidden group">
                          <div className="absolute right-0 top-0 w-16 h-16 bg-blue-500/10 rounded-bl-full -mr-2 -mt-2 transition-transform group-hover:scale-110"></div>
                          <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400 z-10">
                            <Timer className="w-6 h-6" />
                          </div>
                          <div className="z-10">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Target Pace</p>
                            <p className="text-lg font-semibold text-white leading-none">{session.pacing}</p>
                          </div>
                        </div>
                      )}
                      {session.targetZone && session.targetZone !== 'N/A' && (
                        <div className="bg-slate-800/50 border border-red-500/20 rounded-xl p-4 flex items-center gap-4 relative overflow-hidden group">
                          <div className="absolute right-0 top-0 w-16 h-16 bg-red-500/10 rounded-bl-full -mr-2 -mt-2 transition-transform group-hover:scale-110"></div>
                          <div className="p-3 bg-red-500/20 rounded-lg text-red-400 z-10">
                            <Heart className="w-6 h-6" />
                          </div>
                          <div className="z-10">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Heart Rate</p>
                            <p className="text-lg font-semibold text-white leading-none">{session.targetZone}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <p className="text-slate-300 mb-6 bg-slate-800/30 p-4 rounded-lg leading-relaxed border-l-2 border-slate-700">
                    {session.description}
                  </p>

                  {session.exercises && session.exercises.length > 0 && (
                    <div className="border border-slate-700 rounded-xl overflow-hidden overflow-x-auto bg-slate-900">
                      <table className="w-full text-sm text-left text-slate-300">
                        <thead className="text-xs text-slate-400 uppercase bg-slate-800 border-b border-slate-700">
                          <tr>
                            <th className="px-4 py-3 w-[35%]">Exercise</th>
                            <th className="px-4 py-3 w-[10%]">Sets</th>
                            <th className="px-4 py-3 w-[10%]">Reps</th>
                            <th className="px-4 py-3 w-[15%]">
                              <div className="flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5 text-emerald-400" /> Rest
                              </div>
                            </th>
                            <th className="px-4 py-3 w-[30%]">Notes</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                          {session.exercises.map((ex, idx) => (
                            <tr key={idx} className="hover:bg-slate-800/50 transition-colors group">
                              <td className="px-4 py-3 font-medium text-white">{ex.name}</td>
                              <td className="px-4 py-3 text-slate-400">{ex.sets || '-'}</td>
                              <td className="px-4 py-3 text-slate-400">{ex.reps || '-'}</td>
                              <td className="px-4 py-3">
                                {ex.rest ? (
                                  <span className="inline-flex items-center px-2 py-1 rounded bg-slate-800 text-emerald-400 text-xs font-medium border border-emerald-500/20">
                                    {ex.rest}
                                  </span>
                                ) : '-'}
                              </td>
                              <td className="px-4 py-3 text-slate-500 text-xs italic">{ex.notes || '-'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  
                  {/* Divider if not last */}
                  {index < selectedDay.sessions.length - 1 && (
                    <div className="my-8 border-t border-slate-800"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
