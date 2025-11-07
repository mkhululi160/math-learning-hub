import { useState, useEffect } from 'react';
import { supabase, EducationLevel, Topic } from './lib/supabase';
import LevelSelector from './components/LevelSelector';
import TopicSelector from './components/TopicSelector';
import ProblemSolver from './components/ProblemSolver';

type Screen = 'levels' | 'topics' | 'problems';

function App() {
  const [screen, setScreen] = useState<Screen>('levels');
  const [levels, setLevels] = useState<EducationLevel[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<EducationLevel | null>(null);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLevels();
  }, []);

  const loadLevels = async () => {
    try {
      const { data, error } = await supabase
        .from('education_levels')
        .select('*')
        .order('order_index');

      if (error) throw error;
      setLevels(data || []);
    } catch (error) {
      console.error('Error loading levels:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadTopics = async (levelId: string) => {
    try {
      const { data, error } = await supabase
        .from('topics')
        .select('*')
        .eq('level_id', levelId)
        .order('order_index');

      if (error) throw error;
      setTopics(data || []);
    } catch (error) {
      console.error('Error loading topics:', error);
    }
  };

  const handleSelectLevel = (level: EducationLevel) => {
    setSelectedLevel(level);
    loadTopics(level.id);
    setScreen('topics');
  };

  const handleSelectTopic = (topic: Topic) => {
    setSelectedTopic(topic);
    setScreen('problems');
  };

  const handleSubmitAnswer = async (isCorrect: boolean, timeSpent: number) => {
    console.log('Answer submitted:', { isCorrect, timeSpent });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-2xl font-semibold text-slate-600">Loading...</div>
      </div>
    );
  }

  if (screen === 'levels') {
    return <LevelSelector levels={levels} onSelectLevel={handleSelectLevel} />;
  }

  if (screen === 'topics' && selectedLevel) {
    return (
      <TopicSelector
        topics={topics}
        levelName={selectedLevel.name}
        onSelectTopic={handleSelectTopic}
        onBack={() => setScreen('levels')}
      />
    );
  }

  if (screen === 'problems' && selectedTopic) {
    return (
      <ProblemSolver
        topic={selectedTopic}
        onBack={() => setScreen('topics')}
        onSubmitAnswer={handleSubmitAnswer}
      />
    );
  }

  return null;
}

export default App;
