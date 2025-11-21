import React, { useState } from 'react';
import { UserProfile, FitnessLevel, Goal } from '../types';
import { Dumbbell, HeartPulse, Calendar, Trophy, ArrowRight, CheckCircle2 } from 'lucide-react';

interface Props {
  onSubmit: (profile: UserProfile) => void;
  isLoading: boolean;
}

const EQUIPMENT_OPTIONS = [
  { id: 'gym', label: 'Full Commercial Gym', sub: 'Machines, cables, racks, DBs', value: 'Full Commercial Gym' },
  { id: 'home_gym', label: 'Home Gym Setup', sub: 'Rack, barbell, bench, plates', value: 'Home Gym (Power Rack, Barbell, Bench)' },
  { id: 'dbs', label: 'Dumbbells Only', sub: 'DBs and adjustable bench', value: 'Dumbbells and Bench' },
  { id: 'bw', label: 'Bodyweight', sub: 'Pull-up bar, floor space', value: 'Bodyweight Only (Pull-up bar available)' },
  { id: 'custom', label: 'Custom / Other', sub: 'Specify your available items', value: '' },
];

export const OnboardingForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    level: FitnessLevel.Intermediate,
    goal: Goal.GeneralFitness,
    daysPerWeek: 4,
    equipment: 'Full Commercial Gym',
    runExperience: 'Can run 5k comfortably',
    strengthExperience: '1 year of consistent lifting',
  });

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const handleSubmit = () => {
    if (formData.name) {
      onSubmit(formData as UserProfile);
    }
  };

  const updateField = (field: keyof UserProfile, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const isCustomEquipment = !EQUIPMENT_OPTIONS.slice(0, 4).some(opt => opt.value === formData.equipment);

  return (
    <div className="w-full max-w-2xl mx-auto bg-slate-800 rounded-2xl shadow-xl border border-slate-700 overflow-hidden">
      <div className="p-1 bg-gradient-to-r from-emerald-500 to-blue-500" style={{ width: `${(step / 3) * 100}%` }}></div>
      
      <div className="p-8">
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-700 text-emerald-400 mb-4">
                <Trophy className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-white">Define Your Hybrid Goals</h2>
              <p className="text-slate-400">Let's tailor a program that balances strength and endurance.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Your Name</label>
                <input 
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => updateField('name', e.target.value)}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  placeholder="e.g. Alex"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Primary Goal</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {Object.values(Goal).map((g) => (
                    <button
                      key={g}
                      onClick={() => updateField('goal', g)}
                      className={`p-3 rounded-lg text-left text-sm transition-all border ${formData.goal === g ? 'bg-emerald-500/20 border-emerald-500 text-emerald-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-emerald-500/50'}`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex justify-end pt-4">
              <button 
                onClick={handleNext}
                disabled={!formData.name}
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium transition-all"
              >
                Next Step <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-700 text-emerald-400 mb-4">
                <HeartPulse className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-white">Experience & Availability</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Fitness Level</label>
                <select 
                  value={formData.level}
                  onChange={(e) => updateField('level', e.target.value)}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {Object.values(FitnessLevel).map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Training Days Per Week</label>
                <div className="flex gap-2">
                  {[3, 4, 5, 6, 7].map(num => (
                    <button
                      key={num}
                      onClick={() => updateField('daysPerWeek', num)}
                      className={`flex-1 py-2 rounded-lg border ${formData.daysPerWeek === num ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-slate-900 text-slate-300 border-slate-700'}`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Current Running Ability</label>
                <input 
                  type="text"
                  value={formData.runExperience || ''}
                  onChange={(e) => updateField('runExperience', e.target.value)}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="e.g. 5K in 25mins, or never ran before"
                />
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button onClick={handleBack} className="text-slate-400 hover:text-white px-4">Back</button>
              <button onClick={handleNext} className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium transition-all">
                Next Step <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
             <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-700 text-emerald-400 mb-4">
                <Dumbbell className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-white">Logistics & Equipment</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Strength Experience</label>
                 <input 
                  type="text"
                  value={formData.strengthExperience || ''}
                  onChange={(e) => updateField('strengthExperience', e.target.value)}
                  className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="e.g. Squat 1.5x bodyweight, or beginner"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Equipment Access</label>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  {EQUIPMENT_OPTIONS.map((option) => {
                    const isActive = option.id === 'custom' 
                      ? isCustomEquipment && formData.equipment !== ''
                      : formData.equipment === option.value;
                    
                    return (
                      <button
                        key={option.id}
                        onClick={() => {
                          if (option.id === 'custom') {
                             // Don't clear if already custom, just focus or let them type. 
                             // If switching from preset, clear it.
                             if (!isCustomEquipment) updateField('equipment', '');
                          } else {
                            updateField('equipment', option.value);
                          }
                        }}
                        className={`relative p-3 rounded-lg text-left border transition-all ${
                          isActive
                            ? 'bg-emerald-500/20 border-emerald-500 ring-1 ring-emerald-500' 
                            : 'bg-slate-900 border-slate-700 hover:border-slate-500'
                        }`}
                      >
                        {isActive && <div className="absolute top-2 right-2 text-emerald-400"><CheckCircle2 className="w-4 h-4" /></div>}
                        <div className={`font-medium text-sm ${isActive ? 'text-emerald-200' : 'text-white'}`}>{option.label}</div>
                        <div className="text-xs text-slate-400 mt-1">{option.sub}</div>
                      </button>
                    );
                  })}
                </div>

                <textarea 
                  value={formData.equipment || ''}
                  onChange={(e) => updateField('equipment', e.target.value)}
                  className={`w-full bg-slate-900 border rounded-lg px-4 py-3 text-white outline-none focus:ring-2 focus:ring-emerald-500 min-h-[80px] text-sm transition-all ${isCustomEquipment ? 'border-emerald-500/50' : 'border-slate-600'}`}
                  placeholder="Select an option above or describe your custom setup here..."
                />
                {isCustomEquipment && (
                  <p className="text-xs text-emerald-400/70 mt-1 text-right">Custom setup active</p>
                )}
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button onClick={handleBack} className="text-slate-400 hover:text-white px-4">Back</button>
              <button 
                onClick={handleSubmit} 
                disabled={isLoading}
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-600 text-white px-8 py-3 rounded-lg font-bold transition-all shadow-lg shadow-emerald-500/20"
              >
                {isLoading ? 'Generating Plan...' : 'Generate Plan'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};