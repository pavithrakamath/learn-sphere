
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FlipHorizontal, RotateCw } from 'lucide-react';
import { SymmetryVisualizer } from './SymmetryVisualizer';

export function SymmetryIntro() {
  return (
    <Card className="mb-8 bg-background shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-primary-foreground">
          What is Symmetry?
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-lg text-muted-foreground">
          Symmetry is a fundamental concept in geometry that describes balance and harmony in shapes. A shape is symmetrical if it can be transformed (like by flipping or turning) and still look exactly the same. Let's explore the two main types.
        </p>

        <div className="space-y-4 rounded-lg border bg-primary/5 p-4">
          <h3 className="flex items-center text-xl font-semibold text-primary">
            <FlipHorizontal className="mr-3 h-6 w-6" />
            Line of Symmetry (Reflection)
          </h3>
          <div className="flex flex-col gap-4">
            <div>
              <p className="text-muted-foreground">
                This is the most common type of symmetry. A line of symmetry is an imaginary line that divides a shape into two identical halves that are mirror images of each other.
              </p>
              <p className="mt-2 text-muted-foreground">
                If you were to fold the shape along this line, the two halves would match up perfectly. A shape can have one, multiple, or no lines of symmetry. Try revealing the lines on the square below!
              </p>
            </div>
            <div className="flex-shrink-0">
                <SymmetryVisualizer shape="square" />
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-lg border bg-accent/5 p-4">
          <h3 className="flex items-center text-xl font-semibold text-accent">
            <RotateCw className="mr-3 h-6 w-6" />
            Rotational Symmetry
          </h3>
           <div className="flex flex-col gap-4">
            <div>
                <p className="text-muted-foreground">
                    A shape has rotational symmetry if it looks the same after being rotated by less than a full 360-degree turn around a central point.
                </p>
                <p className="mt-2 text-muted-foreground">
                    The <Badge variant="secondary">Order of Rotational Symmetry</Badge> is the number of times the shape matches its original position in one full rotation. A pinwheel, for example, has a rotational symmetry of order 4 because it looks the same at 90°, 180°, 270°, and 360°. Try rotating it below.
                </p>
            </div>
            <div className="flex-shrink-0">
               <SymmetryVisualizer shape="pinwheel" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
