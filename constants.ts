import React from 'react';
import type { RawSong, ChordShape, PracticeProgression, Achievement, UserProgress, Genre } from './types';
import { MpbIcon, RockIcon, PopIcon, ReggaeIcon, SertanejoIcon, GospelIcon, InfantilIcon, BossaNovaIcon } from './components/GenreIcons';


export const MOCK_SONGS: RawSong[] = [
  {
    id: '1',
    title: 'Asa Branca',
    artist: 'Luiz Gonzaga',
    youtubeId: 'p2AzEY1Yg3w',
    genre: 'MPB',
    rawContent: `
[C]Quando oiei a [G]terra ar[C]dendo
Qual fogueira de São Jo[G]ão
Eu perguntei a [F]Deus do [C]céu, ai
Por que [G]tamanha judia[C]ção

[C]Que braseiro, que for[G]nalha
Nem um pé de planta[C]ção
Por farta d'água [F]perdi meu [C]gado
Morreu de [G]sede meu alaz[C]ão`
  },
  {
    id: '2',
    title: 'Garota de Ipanema',
    artist: 'Tom Jobim & Vinícius de Moraes',
    youtubeId: 'KJzBxJ8ExRk',
    genre: 'Bossa Nova',
    rawContent: `
[F7M]Olha que coisa mais linda, mais cheia de [G7]graça
É ela, menina, que [Gm7]vem e que passa
Num [C7(9-)]doce balanço a caminho do [F7M]mar [Gm7] [C7(9-)]

[F7M]Moça do corpo dourado, do sol de Ipa[G7]nema
O seu balançado é mais que um po[Gm7]ema
É a [C7(9-)]coisa mais linda que eu já vi pas[F7M]sar`
  },
  {
    id: '3',
    title: 'Imagine',
    artist: 'John Lennon',
    youtubeId: 'YkgkThdzX-8',
    genre: 'Pop',
    rawContent: `
[C]Imagine there's no [Cmaj7]heaven
It's [F]easy if you try
[C]No hell be[Cmaj7]low us
A[F]bove us only sky
[Am]Imagine [Dm]all the people
[G]Living for to[C]day [G7]`
  },
  {
    id: '4',
    title: 'Tempo Perdido',
    artist: 'Legião Urbana',
    youtubeId: 'p13arD-kS4g',
    genre: 'Rock',
    rawContent: `
[Am]Todos os dias quando a[G]cordo
Não tenho mais o tempo que pas[C]sou
Mas tenho muito [F]tempo
Temos todo o [C]tempo do [G]mundo

[Am]Todos os dias antes de [G]dormir
Lembro e esqueço como foi o [C]dia
Sempre em frente
[F]Não temos tempo a [C]perder [G]`
  },
  {
    id: '5',
    title: 'Primeiros Erros',
    artist: 'Capital Inicial',
    youtubeId: 'eLcy9Bv0a8Q',
    genre: 'Rock',
    rawContent: `
[A]Meu caminho é cada ma[E]nhã
Não procure saber onde es[F#m]tou
Meu destino não é de nin[D]guém
E eu não deixo os meus passos no [A]chão

[A]Se você não entende não [E]vê
Se não me vê não entende
[F#m]Não procure saber onde es[D]tou
Se o meu destino é de nin[A]guém`
  },
  {
    id: '6',
    title: 'Ainda é Cedo',
    artist: 'Legião Urbana',
    youtubeId: 'watch?v=SoK8-XRQyAU',
    genre: 'Rock',
    rawContent: `
[Em]Uma menina me en[D]sinou
Quase tudo que eu [C]sei
Era quase escra[G]vidão
Mas ela me trata[D]va como um [Em]rei

[Em]Ela fazia muitos [D]planos
Eu só queria estar ali
[C]Sempre ao lado [G]dela
Eu não tinha onde [D]ir`
  },
  {
    id: '7',
    title: 'Vamos Fugir',
    artist: 'Skank',
    youtubeId: '35-SbltO-E8',
    genre: 'Reggae',
    rawContent: `
[G]Vamos fugir [D/F#]deste lugar, baby
[Em]Vamos fugir[C]
[G]Tô cansado de espe[D/F#]rar
Que você me [Em]carregue [C]

[G]Vamos fugir [D/F#]pra outro lugar, baby
[Em]Vamos fugir[C]
[G]Pra onde quer que [D/F#]você vá
Que você me [Em]carregue [C]`
  },
  {
    id: '8',
    title: 'Oceano',
    artist: 'Djavan',
    youtubeId: 'watch?v=Ew_cbzY4k_4',
    genre: 'MPB',
    rawContent: `
[Am7]Assim que o dia amanhe[G#º]ceu
Lá no mar alto da pai[Gm7]xão
Dava pra ver o tempo [C7(9)]ruir
Cadê você, que solid[F7M]ão
Esquecera de mim[E7(b9)]

[Am7]Enfim, de tudo o que há na [G#º]Terra
Não há nada em lugar ne[Gm7]nhum
Que vá crescer sem você [C7(9)]chegar
Longe de ti tudo pa[F7M]rou
Ninguém sabe o que eu so[E7(b9)]fri`
  },
  {
    id: '9',
    title: 'Something',
    artist: 'The Beatles',
    youtubeId: 'UelDrZ1aFeY',
    genre: 'Pop',
    rawContent: `
[C]Something in the [Cmaj7]way she moves
[C7]Attracts me like no [F]other lover
[D]Something in the [G]way she woos me
[Am]I don't want to [Am/G]leave her now
[D7]You know I believe and [G]how`
  },
  {
    id: '10',
    title: 'Chega de Saudade',
    artist: 'João Gilberto',
    youtubeId: 'lQumN6e4TqE',
    genre: 'Bossa Nova',
    rawContent: `
[Dm]Vai minha tris[A7(b13)]teza
E diz a [Dm]ela que sem [Gm6]ela não pode [A7]ser
[Dm]Diz-lhe numa [A7(b13)]prece
Que ela re[D7]gresse porque eu não posso mais so[Gm]frer
Chega de sau[Gm6]dade, a reali[F#m7]dade é que sem [B7(9)]ela
Não há [Em7]paz, não há be[A7(b9)]leza, é só tris[Am6]teza
E a melanco[D7(9)]lia que não [G7M]sai de mim`
  },
   {
    id: '11',
    title: 'Evidências',
    artist: 'Chitãozinho & Xororó',
    youtubeId: 'ePjtnSPaa_c',
    genre: 'Sertanejo',
    rawContent: `
[A]Quando eu digo que não quero mais vo[E/G#]cê
É porque eu te [F#m]quero
Eu tenho medo de te [D]dar meu coração
E confessar que eu es[A]tou em tuas [E]mãos`
  },
  {
    id: '12',
    title: 'Raridade',
    artist: 'Anderson Freire',
    youtubeId: 'AY-kQXdM2aY',
    genre: 'Gospel',
    rawContent: `
[G]Você não consegue entender
Quando [D/F#]Deus está em silêncio
Pensa que [Em]Ele te esqueceu
[C]Você não consegue entender o porquê de tanta luta`
  },
  {
    id: '13',
    title: 'Aquarela',
    artist: 'Toquinho',
    youtubeId: '4z_4_T_T5so',
    genre: 'Infantil',
    rawContent: `
[G]Numa folha qual[D/F#]quer eu desenho um [Em]sol ama[D]relo
[C]E com cinco ou seis [G/B]retas é fácil [Am]fazer um cas[D]telo
[G]Corro o lápis em [D/F#]torno da mão e me [Em]dou uma [D]luva
[C]E se faço chover, com [G/B]dois riscos [Am]tenho um guarda-[D]chuva`
  }
];

export const GENRES: Genre[] = [
  { id: 'MPB', name: 'MPB', icon: MpbIcon },
  { id: 'Rock', name: 'Rock', icon: RockIcon },
  { id: 'Pop', name: 'Pop', icon: PopIcon },
  { id: 'Bossa Nova', name: 'Bossa Nova', icon: BossaNovaIcon },
  { id: 'Sertanejo', name: 'Sertanejo', icon: SertanejoIcon },
  { id: 'Reggae', name: 'Reggae', icon: ReggaeIcon },
  { id: 'Gospel', name: 'Gospel', icon: GospelIcon },
  { id: 'Infantil', name: 'Infantil', icon: InfantilIcon },
];


export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const ALL_KEYS = [
    'C Maior', 'G Maior', 'D Maior', 'A Maior', 'E Maior', 'B Maior', 'F# Maior', 'C# Maior',
    'F Maior', 'Bb Maior', 'Eb Maior', 'Ab Maior', 'Db Maior', 'Gb Maior', 'Cb Maior',
    'A Menor', 'E Menor', 'B Menor', 'F# Menor', 'C# Menor', 'G# Menor', 'D# Menor', 'A# Menor',
    'D Menor', 'G Menor', 'C Menor', 'F Menor', 'Bb Menor', 'Eb Menor', 'Ab Menor'
];

const MAJOR_SCALE_INTERVALS = [0, 2, 4, 5, 7, 9, 11];
const MINOR_SCALE_INTERVALS = [0, 2, 3, 5, 7, 8, 10];

const getScale = (root: string, isMinor: boolean): string[] => {
    const rootIndex = NOTE_NAMES.indexOf(root.replace('#', ''));
    const intervals = isMinor ? MINOR_SCALE_INTERVALS : MAJOR_SCALE_INTERVALS;
    return intervals.map(interval => NOTE_NAMES[(rootIndex + interval) % 12]);
};

export const transposeNote = (note: string, steps: number): string => {
    const noteIndex = NOTE_NAMES.indexOf(note);
    if (noteIndex === -1) return note;
    return NOTE_NAMES[(noteIndex + steps + 12) % 12];
};

const getChordRoot = (chord: string): string => {
  if (chord.length > 1 && (chord[1] === '#' || chord[1] === 'b')) {
    return chord.substring(0, 2);
  }
  return chord.substring(0, 1);
};

const getChordQuality = (chord: string): string => {
  const root = getChordRoot(chord);
  return chord.substring(root.length);
};

const romanToNumber = (roman: string) => {
    const map: { [key: string]: number } = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let result = 0;
    for (let i = 0; i < roman.length; i++) {
        const current = map[roman[i]];
        const next = map[roman[i + 1]];
        if (next > current) {
            result += next - current;
            i++;
        } else {
            result += current;
        }
    }
    return result;
};


export const getChordFromDegree = (degree: string, targetKey: string, originalKey?: string, originalChord?: string) => {
    const [keyNote, keyQuality] = targetKey.split(' ');
    const isMinorKey = keyQuality.toLowerCase().startsWith('m');
    const scale = getScale(keyNote, isMinorKey);
    
    // Improved degree parsing
    const romanNumeral = degree.replace(/[^IVX]/gi, '').toUpperCase();
    const baseDegreeIndex = romanToNumber(romanNumeral) - 1;
    
    if (baseDegreeIndex < 0 || baseDegreeIndex > 6) {
      return { chord: originalChord || degree, root: getChordRoot(originalChord || degree) };
    }

    const isMinor = degree.toLowerCase() === degree && !degree.includes('dim') && !degree.includes('º');
    const isDiminished = degree.includes('dim') || degree.includes('º');

    let quality = '';
    if (isMinor) quality = 'm';
    if (isDiminished) quality = 'dim';

    // Preserve extensions from original chord if available
    if(originalChord) {
        const originalQuality = getChordQuality(originalChord);
        if (originalQuality.includes('7') && !quality.includes('7')) quality += '7';
        if (originalQuality.includes('M') && !quality.includes('M')) quality = quality.replace('m', '');
    }

    const rootNote = scale[baseDegreeIndex];
    
    return { chord: `${rootNote}${quality}`, root: rootNote };
};


// Simplified Guitar Chord Shapes
export const GUITAR_CHORD_SHAPES: Record<string, ChordShape> = {
    'C': { frets: [null, 3, 2, 0, 1, 0], fingers: [null, 3, 2, 0, 1, 0], baseFret: 1 },
    'G': { frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3], baseFret: 1 },
    'Am': { frets: [null, 0, 2, 2, 1, 0], fingers: [null, 0, 2, 3, 1, 0], baseFret: 1 },
    'F': { frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1], baseFret: 1 },
    'Dm': { frets: [null, null, 0, 2, 3, 1], fingers: [null, null, 0, 2, 3, 1], baseFret: 1 },
    'F7M': { frets: [null, null, 3, 2, 1, 0], fingers: [null, null, 4, 2, 1, 0], baseFret: 1 },
    'G7': { frets: [3, 2, 0, 0, 0, 1], fingers: [2, 1, 0, 0, 0, 3], baseFret: 1 },
    'Gm7': { frets: [3, 5, 3, 3, 3, 3], fingers: [1, 3, 1, 1, 1, 1], baseFret: 3 },
    'C7(9-)': { frets: [null, 3, 2, 3, 2, 3], fingers: [null, 2, 1, 3, 1, 4], baseFret: 1 },
    'Cmaj7': { frets: [null, 3, 2, 0, 0, 0], fingers: [null, 2, 1, 0, 0, 0], baseFret: 1 },
    'D': { frets: [null, null, 0, 2, 3, 2], fingers: [null, null, 0, 1, 3, 2], baseFret: 1 },
    'Em': { frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0], baseFret: 1 },
    'A': { frets: [null, 0, 2, 2, 2, 0], fingers: [null, 0, 1, 2, 3, 0], baseFret: 1 },
    'E': { frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0], baseFret: 1 },
    'F#m': { frets: [2, 4, 4, 2, 2, 2], fingers: [1, 3, 4, 1, 1, 1], baseFret: 2 },
    'D/F#': { frets: [2, 0, 0, 2, 3, 2], fingers: [1, 0, 0, 2, 4, 3], baseFret: 1 },
    'E/G#': { frets: [4, 2, 2, 1, 0, 0], fingers: [4, 2, 3, 1, 0, 0], baseFret: 1 },
    'G/B': { frets: [null, 2, 0, 0, 0, 3], fingers: [null, 2, 0, 0, 0, 4], baseFret: 1 },
    'Am7': { frets: [null, 0, 2, 0, 1, 0], fingers: [null, 0, 2, 0, 1, 0], baseFret: 1 },
    'Bm': { frets: [null, 2, 4, 4, 3, 2], fingers: [null, 1, 3, 4, 2, 1], baseFret: 1},
    'Bdim': { frets: [null, 2, 3, 4, 3, null], fingers: [null, 1, 2, 4, 3, null], baseFret: 1},
    'Gdim': { frets: [null, null, 4, 5, 3, 5], fingers: [null, null, 2, 4, 1, 3], baseFret: 1},
    'A7': { frets: [null, 0, 2, 0, 2, 0], fingers: [null, 0, 2, 0, 3, 0], baseFret: 1},
    'D7': { frets: [null, null, 0, 2, 1, 2], fingers: [null, null, 0, 2, 1, 3], baseFret: 1},
    'E7': { frets: [0, 2, 0, 1, 0, 0], fingers: [0, 2, 0, 1, 0, 0], baseFret: 1},
};

export const PRACTICE_PROGRESSIONS: PracticeProgression[] = [
  {
    id: 'pop-1',
    name: "A Progressão Pop 'Four Chords'",
    description: "Onipresente no pop, rock e country. Causa uma sensação edificante e familiar.",
    degrees: ['I', 'V', 'vi', 'IV'],
  },
  {
    id: 'jazz-1',
    name: 'A Progressão Clássica de Jazz (ii-V-I)',
    description: "A base de incontáveis standards de jazz. Cria uma forte sensação de tensão e resolução.",
    degrees: ['ii', 'V', 'I', 'I'],
  },
  {
    id: 'blues-1',
    name: 'Blues de 12 Compassos',
    description: "A espinha dorsal do blues, rock and roll e muitos outros gêneros. Simples, mas poderosa.",
    degrees: ['I', 'I', 'I', 'I', 'IV', 'IV', 'I', 'I', 'V', 'IV', 'I', 'V'],
  },
  {
    id: 'pachelbel-1',
    name: 'Cânone de Pachelbel',
    description: "Uma progressão clássica que encontrou seu caminho em muitas músicas pop modernas.",
    degrees: ['I', 'V', 'vi', 'iii', 'IV', 'I', 'IV', 'V'],
  },
  {
    id: 'doo-wop-1',
    name: "A Progressão 'Doo-Wop'",
    description: "Típica das baladas dos anos 50 e 60, com uma sensação nostálgica e romântica.",
    degrees: ['I', 'vi', 'IV', 'V'],
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'practice-1',
    name: 'Primeiros Passos',
    description: 'Complete 1 exercício pela primeira vez.',
    check: (progress: UserProgress) => Object.values(progress).some(p => p.completions > 0),
  },
  {
    id: 'pop-pro-1',
    name: 'Profissional do Pop',
    description: "Complete a Progressão Pop 'Four Chords' 10 vezes.",
    check: (progress: UserProgress) => (progress['pop-1']?.completions ?? 0) >= 10,
  },
  {
    id: 'jazz-cat-1',
    name: 'Gato do Jazz',
    description: 'Complete o exercício ii-V-I 5 vezes.',
    check: (progress: UserProgress) => (progress['jazz-1']?.completions ?? 0) >= 5,
  },
  {
    id: 'key-explorer-1',
    name: 'Explorador de Tonalidades',
    description: 'Pratique qualquer exercício em 5 tonalidades diferentes.',
    check: (progress: UserProgress) => {
      const allKeys = new Set<string>();
      Object.values(progress).forEach(p => {
        p.keysPracticed.forEach(k => allKeys.add(k));
      });
      return allKeys.size >= 5;
    },
  },
  {
    id: 'persistent-1',
    name: 'Músico Persistente',
    description: 'Complete 25 exercícios no total.',
    check: (progress: UserProgress) => {
      const totalCompletions = Object.values(progress).reduce((sum, p) => sum + p.completions, 0);
      return totalCompletions >= 25;
    }
  },
  {
    id: 'blues-master-1',
    name: 'Mestre do Blues',
    description: 'Complete a progressão de Blues de 12 compassos 15 vezes.',
    check: (progress: UserProgress) => (progress['blues-1']?.completions ?? 0) >= 15,
  }
];

export const CHORD_NOTES: Record<string, string[]> = {
    'C': ['C', 'E', 'G'],
    'G': ['G', 'B', 'D'],
    'Am': ['A', 'C', 'E'],
    'F': ['F', 'A', 'C'],
    'Dm': ['D', 'F', 'A'],
    'Em': ['E', 'G', 'B'],
    'D': ['D', 'F#', 'A'],
    'A': ['A', 'C#', 'E'],
    'E': ['E', 'G#', 'B'],
    'F#m': ['F#', 'A', 'C#'],
};