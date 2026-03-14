import React from 'react';

interface ForestTreeProps {
  progress: number;
  isAlive: boolean;
}

const ForestTree: React.FC<ForestTreeProps> = ({ progress, isAlive }) => {
  const treeHeight = Math.min(progress, 100);

  return (
    <div className="flex justify-center items-end h-64">
      <div
        className={`w-8 bg-green-500 transition-all duration-1000 ${
          isAlive ? '' : 'opacity-50'
        }`}
        style={{ height: `${treeHeight}%` }}
      >
        <div className="w-full h-1/3 bg-brown-600"></div>
        <div className="w-full h-2/3 bg-green-400"></div>
      </div>
    </div>
  );
};

export default ForestTree;
