import React from 'react';
import { Graphviz } from 'graphviz-react';

interface GraphvizRendererProps {
  dot: string;
}

export const GraphvizRenderer = React.forwardRef<HTMLDivElement, GraphvizRendererProps>(({ dot }, ref) => {
  return (
    <div ref={ref} className="w-full h-full flex items-center justify-center">
      <Graphviz dot={dot} options={{ width: '100%', height: '100%', fit: true }} />
    </div>
  );
});
