
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SymmetryVisualizer } from './SymmetryVisualizer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FlipHorizontal, RotateCw, Puzzle } from 'lucide-react';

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
          Symmetry is a fundamental concept in geometry that describes balance
          and harmony in shapes. A shape is symmetrical if it can be
          transformed (like by flipping or turning) and still look exactly the
          same. Let's explore the main types.
        </p>

        <Tabs defaultValue="line" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="line">
              <FlipHorizontal className="mr-2" /> Line Symmetry
            </TabsTrigger>
            <TabsTrigger value="rotational">
              <RotateCw className="mr-2" /> Rotational Symmetry
            </TabsTrigger>
            <TabsTrigger value="asymmetry">
              <Puzzle className="mr-2" /> Asymmetry
            </TabsTrigger>
          </TabsList>
          <TabsContent value="line" className="mt-4">
            <Card className="bg-primary/5 p-4">
                <h3 className="mb-2 text-xl font-semibold text-primary">
                    Line of Symmetry (Reflection)
                </h3>
                <p className="text-muted-foreground mb-4">
                    This is an imaginary line that divides a shape into two identical halves that are mirror images of each other. If you fold the shape along this line, the two halves match up perfectly. A shape can have one, multiple, or no lines of symmetry.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <SymmetryVisualizer shape="square" />
                    <SymmetryVisualizer shape="rectangle" />
                </div>
            </Card>
          </TabsContent>
          <TabsContent value="rotational" className="mt-4">
            <Card className="bg-accent/5 p-4">
                 <h3 className="mb-2 text-xl font-semibold text-accent">
                    Rotational Symmetry
                </h3>
                <p className="text-muted-foreground mb-4">
                    A shape has rotational symmetry if it looks the same after being rotated by less than a full 360-degree turn around a central point. The number of times it matches is called the 'order' of symmetry.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <SymmetryVisualizer shape="pinwheel" />
                   <SymmetryVisualizer shape="equilateral-triangle" />
                </div>
            </Card>
          </TabsContent>
          <TabsContent value="asymmetry" className="mt-4">
              <Card className="border-stone-500/20 bg-stone-500/5 p-4">
                 <h3 className="mb-2 text-xl font-semibold text-stone-600">
                    Asymmetry (No Symmetry)
                </h3>
                <p className="text-stone-500 mb-4">
                    Many shapes have no symmetry at all. There is no line you can fold them on to get matching halves, and they only look the same after a full 360° rotation.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <SymmetryVisualizer shape="letter-j" />
                   <SymmetryVisualizer shape="letter-r" />
                </div>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
