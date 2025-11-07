import { BookOpen, GraduationCap, Brain, Microscope } from 'lucide-react';
import { EducationLevel } from '../lib/supabase';

type LevelSelectorProps = {
  levels: EducationLevel[];
  onSelectLevel: (level: EducationLevel) => void;
};

const icons = {
  'Primary': BookOpen,
  'High School': GraduationCap,
  'Varsity': Brain,
  'College': Microscope
};

export default function LevelSelector({ levels, onSelectLevel }: LevelSelectorProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            Math Learning Hub
          </h1>
          <p className="text-xl text-slate-600">
            Choose your education level to start practicing
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {levels.map((level) => {
            const Icon = icons[level.name as keyof typeof icons] || BookOpen;
            return (
              <button
                key={level.id}
                onClick={() => onSelectLevel(level)}
                className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-slate-200 hover:border-blue-400"
              >
                <div className="bg-blue-50 w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  {level.name}
                </h2>
                <p className="text-slate-600">
                  {level.name === 'Primary' && 'Build foundational math skills'}
                  {level.name === 'High School' && 'Master essential concepts'}
                  {level.name === 'Varsity' && 'Advanced mathematical thinking'}
                  {level.name === 'College' && 'Rigorous theoretical math'}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
