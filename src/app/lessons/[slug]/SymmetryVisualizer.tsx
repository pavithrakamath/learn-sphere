
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, Lightbulb, RotateCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Slider } from '@/components/ui/slider';

interface SymmetryVisualizerProps {
  shape: 'square' | 'letter-r' | 'rectangle' | 'pinwheel' | 'letter-j' | 'equilateral-triangle';
}

const Square = ({ showLines }: { showLines: boolean }) => (
  <svg viewBox="0 0 100 100" className="h-48 w-48">
    <rect x="10" y="10" width="80" height="80" fill="hsl(var(--primary) / 0.2)" stroke="hsl(var(--primary))" strokeWidth="2" />
    {/* Lines of Symmetry */}
    <line x1="50" y1="0" x2="50" y2="100" stroke="hsl(var(--accent))" strokeWidth="2" strokeDasharray="4" className={cn('transition-opacity duration-500', showLines ? 'opacity-100' : 'opacity-0')} />
    <line x1="0" y1="50" x2="100" y2="50" stroke="hsl(var(--accent))" strokeWidth="2" strokeDasharray="4" className={cn('transition-opacity duration-500', showLines ? 'opacity-100' : 'opacity-0')} />
    <line x1="0" y1="0" x2="100" y2="100" stroke="hsl(var(--accent))" strokeWidth="2" strokeDasharray="4" className={cn('transition-opacity duration-500', showLines ? 'opacity-100' : 'opacity-0')} />
    <line x1="100" y1="0" x2="0" y2="100" stroke="hsl(var(--accent))" strokeWidth="2" strokeDasharray="4" className={cn('transition-opacity duration-500', showLines ? 'opacity-100' : 'opacity-0')} />
  </svg>
);

const Rectangle = ({ showLines }: { showLines: boolean }) => (
    <svg viewBox="0 0 120 100" className="h-48 w-56">
      <rect x="10" y="10" width="100" height="80" fill="hsl(var(--primary) / 0.2)" stroke="hsl(var(--primary))" strokeWidth="2" />
      {/* Lines of Symmetry */}
      <line x1="60" y1="0" x2="60" y2="100" stroke="hsl(var(--accent))" strokeWidth="2" strokeDasharray="4" className={cn('transition-opacity duration-500', showLines ? 'opacity-100' : 'opacity-0')} />
      <line x1="0" y1="50" x2="120" y2="50" stroke="hsl(var(--accent))" strokeWidth="2" strokeDasharray="4" className={cn('transition-opacity duration-500', showLines ? 'opacity-100' : 'opacity-0')} />
      {/* Diagonals (not lines of symmetry for a non-square rectangle) */}
      <line x1="10" y1="10" x2="110" y2="90" stroke="hsl(var(--muted-foreground))" strokeWidth="1" strokeDasharray="2 4" className={cn('transition-opacity duration-500', showLines ? 'opacity-50' : 'opacity-0')} />
      <line x1="110" y1="10" x2="10" y2="90" stroke="hsl(var(--muted-foreground))" strokeWidth="1" strokeDasharray="2 4" className={cn('transition-opacity duration-500', showLines ? 'opacity-50' : 'opacity-0')} />
    </svg>
  );

const LetterR = ({ showLines }: { showLines: boolean }) => (
    <svg viewBox="0 0 100 100" className="h-48 w-48">
        <text x="50" y="80" fontFamily="sans-serif" fontSize="80" textAnchor="middle" fill="hsl(var(--primary) / 0.5)">R</text>
         {/* No lines of symmetry to show */}
    </svg>
);

const LetterJ = () => (
    <svg viewBox="0 0 100 100" className="h-48 w-48">
        <text x="50" y="80" fontFamily="sans-serif" fontSize="80" textAnchor="middle" fill="hsl(var(--primary) / 0.5)">J</text>
    </svg>
);


const Pinwheel = ({ rotation }: { rotation: number }) => (
    <svg viewBox="0 0 100 100" className="h-48 w-48">
        <g transform={`rotate(${rotation}, 50, 50)`} className="transition-transform duration-300">
            <path d="M50 50 L10 10 C 20 40, 40 45, 50 50" fill="hsl(var(--primary))" />
            <path d="M50 50 L90 10 C 60 20, 55 40, 50 50" fill="hsl(var(--accent))" />
            <path d="M50 50 L90 90 C 80 60, 60 55, 50 50" fill="hsl(var(--primary))" />
            <path d="M50 50 L10 90 C 40 80, 45 60, 50 50" fill="hsl(var(--accent))" />
        </g>
        <circle cx="50" cy="50" r="5" fill="hsl(var(--primary-foreground))" />
    </svg>
);

const EquilateralTriangle = ({ rotation }: { rotation: number }) => (
    <svg viewBox="0 0 100 100" className="h-48 w-48">
      <g transform={`rotate(${rotation}, 50, 50)`} className="transition-transform duration-300">
        <polygon points="50,10 93.3,75 6.7,75" fill="hsl(var(--primary) / 0.2)" stroke="hsl(var(--primary))" strokeWidth="2" />
      </g>
    </svg>
  );


const shapeMap: Record<
  SymmetryVisualizerProps['shape'],
  { component: React.FC<any>; name: string; description: string; type: 'line' | 'rotational' | 'asymmetric' }
> = {
  square: {
    component: Square,
    name: "Square",
    description: 'A square has four lines of symmetry: one vertical, one horizontal, and two diagonals. Notice how if you fold along any of these lines, the two halves match perfectly!',
    type: 'line',
  },
  rectangle: {
    component: Rectangle,
    name: "Rectangle",
    description: 'A rectangle has two lines of symmetry: one vertical and one horizontal. The diagonals (faint lines) are NOT lines of symmetry. If you fold a paper rectangle along a diagonal, the halves won\'t match up!',
    type: 'line',
  },
  'letter-r': {
    component: LetterR,
    name: 'Letter "R"',
    description: 'The letter "R" has no lines of symmetry and no rotational symmetry. There is no line you can draw where folding the shape would make the two halves match up.',
    type: 'asymmetric',
  },
  'letter-j': {
    component: LetterJ,
    name: 'Letter "J"',
    description: 'The letter "J" is another example of an asymmetric shape. It has no lines of symmetry and no rotational symmetry.',
    type: 'asymmetric',
  },
  pinwheel: {
      component: Pinwheel,
      name: "Pinwheel",
      description: 'A pinwheel has rotational symmetry. It looks the same after being rotated by 90°, 180°, and 270°. Its order of rotational symmetry is 4.',
      type: 'rotational',
  },
  'equilateral-triangle': {
    component: EquilateralTriangle,
    name: 'Equilateral Triangle',
    description: 'An equilateral triangle has rotational symmetry of order 3. It looks the same after being rotated by 120° and 240°. It also has 3 lines of symmetry.',
    type: 'rotational',
  }
};


export function SymmetryVisualizer({ shape }: SymmetryVisualizerProps) {
  const [showLines, setShowLines] = useState(false);
  const [rotation, setRotation] = useState(0);
  const { component: ShapeComponent, name, description, type } = shapeMap[shape];

  const renderControls = () => {
    if (type === 'line') {
      return (
        <div className='space-y-2'>
            <p className="text-muted-foreground text-sm">{description}</p>
            <Button onClick={() => setShowLines(!showLines)} className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Eye className="mr-2" />
                {showLines ? 'Hide' : 'Reveal'} Lines
            </Button>
        </div>
      );
    }
     if (type === 'rotational') {
      const step = shape === 'equilateral-triangle' ? 120 : 90;
      return (
        <div className='space-y-2'>
            <p className="text-muted-foreground text-sm">{description}</p>
            <div className='flex items-center gap-2'>
                <Button size="sm" onClick={() => setRotation(r => r + step)}>
                    <RotateCw className="mr-2" />
                    Rotate {step}°
                </Button>
            </div>
            <Slider value={[rotation % 360]} min={0} max={360} step={step} onValueChange={(val) => setRotation(val[0])} />
            <p className="text-sm font-medium text-center">Current Rotation: {rotation}°</p>
        </div>
      );
    }
    if (type === 'asymmetric') {
        return <p className="text-muted-foreground text-sm">{description}</p>
    }
    return null;
  }

  return (
    <Card className="bg-primary/5 h-full">
      <CardHeader>
        <CardTitle className="flex items-center text-primary-foreground text-lg">
          {name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-4">
          <div className="flex-1 flex justify-center items-center p-4 rounded-lg bg-background/50 min-h-[14rem]">
             <ShapeComponent showLines={showLines} rotation={rotation} />
          </div>
          <div className="flex-1 space-y-4 w-full">
            {renderControls()}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
