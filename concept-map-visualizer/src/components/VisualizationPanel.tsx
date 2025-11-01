import React, { useRef } from 'react';
import { GraphvizRenderer } from './GraphvizRenderer';
import { downloadSvgAsPng } from '../utils/download';

interface VisualizationPanelProps {
  dot: string;
}

export const VisualizationPanel: React.FC<VisualizationPanelProps> = ({ dot }) => {
  const graphRef = useRef<HTMLDivElement>(null);

  const handleExportPng = () => {
    if (graphRef.current?.querySelector('svg')) {
      downloadSvgAsPng(graphRef.current.querySelector('svg')!, 'concept-map.png');
    }
  };

  const handleCopyDot = () => {
    navigator.clipboard.writeText(dot);
  };

  const handleShare = () => {
    const data = {
      dot,
    };
    const json = JSON.stringify(data);
    const encoded = btoa(json);
    const url = `${window.location.origin}?data=${encoded}`;
    navigator.clipboard.writeText(url);
    alert('Shareable link copied to clipboard!');
  };

  return (
    <div className="lg:col-span-6 bg-white dark:bg-[#111722]/80 rounded-xl border border-gray-200 dark:border-gray-800 flex flex-col relative">
      <div className="absolute top-3 right-3 z-10">
        <div className="flex gap-2 bg-black/30 backdrop-blur-md rounded-lg p-1">
          <div className="relative group">
            <button className="p-2 text-white hover:bg-white/20 rounded-md transition-colors" title="Export">
              <span className="material-symbols-outlined text-xl">download</span>
            </button>
            <div className="absolute top-full right-0 mt-2 w-56 rounded-lg bg-gray-900/90 backdrop-blur-sm border border-gray-700 shadow-lg text-white text-sm opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200 pointer-events-none group-hover:pointer-events-auto">
              <div className="py-1">
                <button onClick={handleCopyDot} className="flex items-center gap-3 px-4 py-2 hover:bg-white/10 w-full text-left">
                  <span className="material-symbols-outlined text-lg">code</span>
                  <span>Copy DOT code</span>
                </button>
                <button onClick={handleExportPng} className="flex items-center gap-3 px-4 py-2 hover:bg-white/10 w-full text-left">
                  <span className="material-symbols-outlined text-lg">image</span>
                  <span>Download as PNG</span>
                </button>
              </div>
            </div>
          </div>
          <button onClick={handleShare} className="p-2 text-white hover:bg-white/20 rounded-md transition-colors" title="Share">
            <span className="material-symbols-outlined text-xl">share</span>
          </button>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center flex-grow p-6 text-center">
        {dot ? (
          <GraphvizRenderer dot={dot} ref={graphRef} />
        ) : (
          <>
            <div
              className="bg-center bg-no-repeat aspect-video bg-contain rounded-lg w-full max-w-[360px]"
              style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDQ4PLI7QWTplbVDBdQY8TN0_VUplFzEHoVLgFnTvIlpt2lSSg7KRbHE_S_fbQGP_rnasKv5A2ir31dyyBKR_SwaqLAP9_yucdZ51S_y_FDQCZf8N4fJ_p13I9zUlmWW2YN_3CvZwn4wlxskSRmLbnWw7NL0wvRrqvWJ40W0k8X1k34v-Ccnv9_fHfVzkPmkZ2-N6wF4EPzEml_m47I8qCHzF66-4ca1JoTtjtjNPbS-rIs9zE5YDhmWJtgYmby0QvMzC5TGSKWL9aa")'}}
            ></div>
            <div className="flex max-w-[480px] flex-col items-center gap-2 mt-6">
              <p className="text-white text-lg font-bold leading-tight tracking-[-0.15em]">Concept Map Visualization</p>
              <p className="text-gray-400 dark:text-[#92a4c9] text-sm font-normal leading-normal">Start a conversation on the left and click 'Convert' to see a visual representation of your discussion.</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
