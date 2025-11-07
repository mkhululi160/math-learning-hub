import { ArrowLeft, ChevronRight } from 'lucide-react';
import { Topic } from '../lib/supabase';

type TopicSelectorProps = {
  topics: Topic[];
  levelName: string;
  onSelectTopic: (topic: Topic) => void;
  onBack: () => void;
};

export default function TopicSelector({ topics, levelName, onSelectTopic, onBack }: TopicSelectorProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center text-slate-600 hover:text-slate-900 mb-8 transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to levels
        </button>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">
            {levelName}
          </h1>
          <p className="text-lg text-slate-600">
            Select a topic to practice
          </p>
        </div>

        <div className="grid gap-4">
          {topics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => onSelectTopic(topic)}
              className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-200 border-2 border-slate-200 hover:border-blue-400 flex items-center justify-between"
            >
              <div className="text-left">
                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  {topic.name}
                </h3>
                <p className="text-slate-600">
                  {topic.description}
                </p>
              </div>
              <ChevronRight className="w-6 h-6 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all flex-shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
