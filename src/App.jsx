import React from 'react';
import ArchitectureFlow from './components/ArchitectureFlow';
import { ReactFlowProvider } from 'reactflow';

function App() {
  return (
    <div className="w-full h-screen bg-gray-50">
      <ReactFlowProvider>
        <ArchitectureFlow />
      </ReactFlowProvider>
    </div>
  );
}

export default App;
