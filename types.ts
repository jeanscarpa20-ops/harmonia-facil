// types.ts
export interface Degree {
  degree: string;
  chord: string;
  position: number;
}

export interface Line {
  lyrics: string;
  degrees: Degree[];
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  youtubeId: string;
  key: string;
  lines: Line[];
  progressionTip?: string;
}

export interface AnalyzedSong extends Song {
  originalKey: string;
}

export interface RawSong {
  id: string;
  title: string;
  artist: string;
  youtubeId: string;
  genre: string;
  rawContent: string;
}

export interface ChordShape {
    frets: (number | null)[];
    fingers: (number | null)[];
    baseFret: number;
}

export interface PracticeProgression {
  id: string;
  name: string;
  description: string;
  degrees: string[];
}

export interface UserProgress {
  [progressionId: string]: {
    completions: number;
    keysPracticed: string[];
  };
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  check: (progress: UserProgress) => boolean;
}

export interface Genre {
  id: string;
  name: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

export type PermissionState = 'idle' | 'granted' | 'denied';
export type FeedbackState = 'idle' | 'correct' | 'incorrect';