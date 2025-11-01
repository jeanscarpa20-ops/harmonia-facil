import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { GoogleGenAI } from "@google/genai";
import type { AnalyzedSong, Song, RawSong, UserProgress, Genre } from './types';
import { MOCK_SONGS, ALL_KEYS, getChordFromDegree, GUITAR_CHORD_SHAPES, ACHIEVEMENTS, GENRES } from './constants';
import Header from './components/Header';
import SongDisplay from './components/SongDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import SongHistory from './components/SongHistory';
import ModeSwitcher from './components/ModeSwitcher';
import PracticeModeView from './components/PracticeModeView';
import AnalysisHomeView from './components/AnalysisHomeView';
import GenreListView from './components/GenreListView';

// Assume API_KEY is set in the environment
const API_KEY = process.env.API_KEY;

type AppMode = 'analysis' | 'practice';
type AnalysisView = 'home' | 'genreList' | 'song';

const App: React.FC = () => {
  const [theme, setTheme] = useState('light');
  const [mode, setMode] = useState<AppMode>('analysis');
  const [analysisView, setAnalysisView] = useState<AnalysisView>('home');
  
  const [selectedSongId, setSelectedSongId] = useState<string | null>(null);
  const [selectedGenreId, setSelectedGenreId] = useState<string | null>(null);

  const [analyzedSong, setAnalyzedSong] = useState<AnalyzedSong | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [songHistory, setSongHistory] = useState<AnalyzedSong[]>([]);
  
  const [userProgress, setUserProgress] = useState<UserProgress>({});
  const [newAchievement, setNewAchievement] = useState<string | null>(null);


  const [displayKey, setDisplayKey] = useState<string>('');
  const [capo, setCapo] = useState(0);

  useEffect(() => {
    // Load theme, history, and progress from localStorage
    const storedTheme = localStorage.getItem('theme') || 'light';
    setTheme(storedTheme);
    try {
        const storedHistory = localStorage.getItem('songHistory');
        if (storedHistory) setSongHistory(JSON.parse(storedHistory));
    } catch (e) { console.error("Failed to parse song history", e); }
    try {
        const storedProgress = localStorage.getItem('userProgress');
        if (storedProgress) setUserProgress(JSON.parse(storedProgress));
    } catch (e) { console.error("Failed to parse user progress", e); }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const updateUserProgress = useCallback((progressionId: string, practicedKey: string) => {
    const newProgress = { ...userProgress };
    if (!newProgress[progressionId]) {
      newProgress[progressionId] = { completions: 0, keysPracticed: [] };
    }
    newProgress[progressionId].completions += 1;
    if (!newProgress[progressionId].keysPracticed.includes(practicedKey)) {
      newProgress[progressionId].keysPracticed.push(practicedKey);
    }
    
    ACHIEVEMENTS.forEach(ach => {
      const wasUnlocked = ach.check(userProgress);
      if (!wasUnlocked && ach.check(newProgress)) {
        setNewAchievement(ach.name);
        setTimeout(() => setNewAchievement(null), 4000);
      }
    });

    setUserProgress(newProgress);
    localStorage.setItem('userProgress', JSON.stringify(newProgress));
  }, [userProgress]);
  
  const analyzeSong = useCallback(async (song: RawSong) => {
    if (!API_KEY) {
      setError("API Key for Gemini is not configured.");
      setIsLoading(false);
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setAnalyzedSong(null);

    const otherSongsList = MOCK_SONGS
        .filter(s => s.id !== song.id)
        .map(s => `${s.title} por ${s.artist}`)
        .join(', ');

    try {
      const ai = new GoogleGenAI({ apiKey: API_KEY });
      const prompt = `
        Você é um especialista em teoria musical. Analise a seguinte letra e cifras de música.
        1. Determine a tonalidade mais provável da música.
        2. Para cada cifra, determine seu grau harmônico (notação de numeral romano) dentro dessa tonalidade. Use notação padrão (ex: I, ii, V7, vi, vii°).
        3. Analise a progressão de acordes principal da música.
        4. Crie uma curta e interessante "Dica Harmônica" (em português) sobre essa progressão. A dica deve explicar a "sensação" que a progressão causa e, se possível, mencionar 1 ou 2 outras músicas da lista a seguir que usam uma progressão parecida: ${otherSongsList}.
        5. Retorne o resultado como um único objeto JSON com a seguinte estrutura, incluindo a dica no campo 'progressionTip', sem nenhum texto ou formatação adicional:
        {
          "key": "Tonalidade detectada (ex: G Maior)",
          "lines": [
            { "lyrics": "Linha da letra...", "degrees": [{ "degree": "I", "chord": "G", "position": 0 }, { "degree": "V", "chord": "D", "position": 15 }] }
          ],
          "progressionTip": "Dica Harmônica sobre a progressão aqui..."
        }
        A 'position' é o índice do caractere acima do qual o grau deve aparecer. O 'chord' é a cifra original.

        Aqui está a música:
        Título: ${song.title}
        Artista: ${song.artist}
        Cifra:
        ${song.rawContent}
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      let jsonString = response.text.trim();
      
      if (jsonString.startsWith('```json')) {
        jsonString = jsonString.substring(7, jsonString.length - 3).trim();
      }

      const parsedData = JSON.parse(jsonString);
      const songData: Song = {
        id: song.id,
        title: song.title,
        artist: song.artist,
        youtubeId: song.youtubeId,
        ...parsedData
      };
      
      const newAnalyzedSong: AnalyzedSong = {
          ...songData,
          originalKey: songData.key
      };
      
      setAnalyzedSong(newAnalyzedSong);
      setDisplayKey(songData.key);
      setCapo(0);
      setAnalysisView('song');

      // Update history
      setSongHistory(prevHistory => {
        const updatedHistory = [newAnalyzedSong, ...prevHistory.filter(s => s.id !== newAnalyzedSong.id)];
        const limitedHistory = updatedHistory.slice(0, 10);
        localStorage.setItem('songHistory', JSON.stringify(limitedHistory));
        return limitedHistory;
      });

    } catch (e) {
      console.error(e);
      setError("Falha ao analisar a música. A resposta da IA pode não ser um JSON válido. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (mode === 'analysis' && selectedSongId) {
        const songToLoad = MOCK_SONGS.find(s => s.id === selectedSongId);
        if (songToLoad) {
          const historicSong = songHistory.find(s => s.id === selectedSongId);
          if (historicSong?.key) {
            setAnalyzedSong(historicSong);
            setDisplayKey(historicSong.key);
            setCapo(0);
            setError(null);
            setIsLoading(false);
            setAnalysisView('song');
          } else {
            analyzeSong(songToLoad);
          }
        }
    }
  }, [selectedSongId, songHistory, analyzeSong, mode]);
  
  const handleTranspose = (steps: number) => {
    const currentIndex = ALL_KEYS.findIndex(k => k === displayKey);
    if (currentIndex === -1) return;
    const newIndex = (currentIndex + steps + ALL_KEYS.length) % ALL_KEYS.length;
    setDisplayKey(ALL_KEYS[newIndex]);
  };
  
  const handleCapoChange = (change: number) => {
      setCapo(prev => {
          const newCapo = prev + change;
          return newCapo >= 0 && newCapo <= 12 ? newCapo : prev;
      });
  };

  const handleSelectSong = (id: string) => {
      setSelectedSongId(id);
      setAnalysisView('song');
  };

  const handleSelectGenre = (genreId: string) => {
      setSelectedGenreId(genreId);
      setAnalysisView('genreList');
  };

  const handleBackToHome = () => {
      setAnalysisView('home');
      setSelectedSongId(null);
      setSelectedGenreId(null);
      setAnalyzedSong(null);
      setError(null);
  }

  const getActualChord = useCallback((degree: string, originalChord: string) => {
    if (!analyzedSong) return {
        soundingChord: originalChord,
        shapeChord: originalChord,
        shapeInfo: GUITAR_CHORD_SHAPES[originalChord]
    };
    
    const { chord: transposedChord } = getChordFromDegree(degree, displayKey, analyzedSong.originalKey, originalChord);
    
    const displayKeyIndex = ALL_KEYS.findIndex(k => k === displayKey);
    if (capo > 0 && displayKeyIndex !== -1) {
        const shapeKeyIndex = (displayKeyIndex - capo + ALL_KEYS.length) % ALL_KEYS.length;
        const shapeKey = ALL_KEYS[shapeKeyIndex];
        const { chord: capoChord } = getChordFromDegree(degree, shapeKey, analyzedSong.originalKey, originalChord);
        const chordInfo = GUITAR_CHORD_SHAPES[capoChord] || GUITAR_CHORD_SHAPES[transposedChord];
        return {
            soundingChord: transposedChord,
            shapeChord: capoChord,
            shapeInfo: chordInfo,
        };
    }
    
    return {
        soundingChord: transposedChord,
        shapeChord: transposedChord,
        shapeInfo: GUITAR_CHORD_SHAPES[transposedChord]
    };
  }, [displayKey, capo, analyzedSong]);

  const selectedGenre = useMemo(() => GENRES.find(g => g.id === selectedGenreId), [selectedGenreId]);

  const renderAnalysisView = () => {
    switch (analysisView) {
        case 'song':
            if (isLoading) return <LoadingSpinner />;
            if (error) return <div className="text-center text-red-500 bg-red-100 dark:bg-red-900/30 p-4 rounded-lg my-4">{error}</div>;
            if (analyzedSong) return (
                <SongDisplay
                    song={analyzedSong}
                    displayKey={displayKey}
                    capo={capo}
                    onTranspose={handleTranspose}
                    onCapoChange={handleCapoChange}
                    getActualChord={getActualChord}
                    onBack={handleBackToHome}
                />
            );
            return <AnalysisHomeView onSelectSong={handleSelectSong} onSelectGenre={handleSelectGenre} disabled={isLoading}/>; // Fallback to home
        
        case 'genreList':
            if (selectedGenre) return <GenreListView genre={selectedGenre} songs={MOCK_SONGS} onSelectSong={handleSelectSong} onBack={handleBackToHome} />;
            return <AnalysisHomeView onSelectSong={handleSelectSong} onSelectGenre={handleSelectGenre} disabled={isLoading}/>; // Fallback to home

        case 'home':
        default:
            return <AnalysisHomeView onSelectSong={handleSelectSong} onSelectGenre={handleSelectGenre} disabled={isLoading}/>;
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1 space-y-6">
            <ModeSwitcher mode={mode} setMode={setMode} />
            {mode === 'analysis' ? (
                <SongHistory 
                  history={songHistory}
                  currentSongId={analyzedSong?.id || ''}
                  onSelectSong={handleSelectSong}
                />
            ) : (
                <PracticeModeView 
                    userProgress={userProgress}
                    onUpdateProgress={updateUserProgress}
                />
            )}
          </aside>

          <div className="lg:col-span-3">
            {mode === 'analysis' ? renderAnalysisView() : (
                 <PracticeModeView 
                    userProgress={userProgress}
                    onUpdateProgress={updateUserProgress}
                    isMainView={true}
                />
            )}
          </div>
        </div>
      </main>
      
      {newAchievement && (
        <div className="fixed bottom-5 right-5 bg-yellow-400 text-yellow-900 font-bold p-4 rounded-lg shadow-lg animate-fade-in z-50">
            🏆 Conquista Desbloqueada: {newAchievement}!
        </div>
      )}

      <footer className="text-center p-4 text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 mt-8">
        Harmonia Fácil &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default App;
