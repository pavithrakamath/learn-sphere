'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Ruler, Check, HelpCircle } from 'lucide-react';

interface ShapeVisualizerProps {
  shape: 'rectangle' | 'square';
  width: number;
  height: number;
  calculation: 'perimeter' | 'area';
}

export function ShapeVisualizer({
  width,
  height,
  calculation,
}: ShapeVisualizerProps) {
  const [show, setShow] = useState<'perimeter' | 'area'>(calculation);

  const grid = Array.from({ length: height }, (_, rowIndex) =>
    Array.from({ length: width }, (_, colIndex) => {
      const isPerimeter =
        rowIndex === 0 ||
        rowIndex === height - 1 ||
        colIndex === 0 ||
        colIndex === width - 1;
      return { isPerimeter };
    })
  );

  const perimeter = 2 * (width + height);
  const area = width * height;

  const renderCalculation = () => {
    if (show === 'perimeter') {
      return (
        <div>
          <p className="font-bold">Let's find the Perimeter!</p>
          <p className="mt-2 text-muted-foreground">
            Perimeter is the total distance around the outside of a shape. It's like building a fence.
          </p>
          <p className="mt-2 text-muted-foreground">
            We have to add up all the side lengths:
          </p>
          <p className="font-code my-2 rounded-md bg-background p-2">
            {width} cm (top) + {width} cm (bottom) + {height} cm (left) + {height} cm (right) = <span className="font-bold">{perimeter} cm</span>
          </p>
        </div>
      );
    }
    if (show === 'area') {
      return (
        <div>
          <p className="font-bold">Let's find the Area!</p>
          <p className="mt-2 text-muted-foreground">
            Area is the total space inside a shape. It's like covering the floor with tiles.
          </p>
           <p className="mt-2 text-muted-foreground">
            We multiply the length by the width, and the units get multiplied too!
          </p>
          <p className="font-code my-2 rounded-md bg-background p-2">
            {width} cm (length) &times; {height} cm (width) = <span className="font-bold">{area} sq cm</span>
          </p>
        </div>
      );
    }
  };

  return (
    <Card className="mt-6 bg-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center text-primary-foreground">
          <Ruler className="mr-2 h-5 w-5 text-primary" />
          Let's Visualize the Shape
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="flex-1">
            <div className="flex justify-center items-center">
                 <div className="relative">
                    <div className="flex flex-col" style={{gap: '2px'}}>
                        {grid.map((row, rIdx) => (
                            <div key={rIdx} className="flex" style={{gap: '2px'}}>
                            {row.map((cell, cIdx) => (
                                <div
                                key={`${rIdx}-${cIdx}`}
                                className={cn(
                                    'h-6 w-6 rounded-sm bg-primary/20 transition-all duration-300',
                                    show === 'perimeter' && cell.isPerimeter && 'bg-accent',
                                    show === 'area' && 'bg-accent'
                                )}
                                ></div>
                            ))}
                            </div>
                        ))}
                    </div>
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-sm font-bold text-muted-foreground">{width} cm</div>
                    <div className="absolute top-1/2 -left-8 -translate-y-1/2 rotate-[-90deg] text-sm font-bold text-muted-foreground">{height} cm</div>
                 </div>
            </div>
          </div>

          <div className="flex-1 rounded-lg bg-background/50 p-4">
              <div className="flex gap-2 mb-4">
                <Button 
                    variant={show === 'perimeter' ? 'default' : 'outline'}
                    onClick={() => setShow('perimeter')}
                    className="bg-primary/80 text-primary-foreground hover:bg-primary"
                >
                   Show Perimeter
                </Button>
                 <Button 
                    variant={show === 'area' ? 'default' : 'outline'}
                    onClick={() => setShow('area')}
                    className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                   Show Area
                </Button>
              </div>
            {renderCalculation()}
             <div className="mt-4 rounded-lg border border-green-500 bg-green-50 p-4 text-green-800">
                <p>
                    Now that you see how it works, try answering the original question again!
                </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
