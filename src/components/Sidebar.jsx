import React from "react";
import { X, Server, Activity, Database, Shield, Globe } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion";

const Sidebar = ({ node, onClose }) => {
  const { label, description, apis, connectsTo, layer } = node?.data || {};

  // Helper to get icon based on layer
  const getIcon = () => {
    if (!layer) return null;
    if (layer.includes("UI"))
      return <Globe className="w-6 h-6 text-blue-400" />;
    if (layer.includes("Facade"))
      return <Shield className="w-6 h-6 text-purple-400" />;
    if (layer.includes("Domain"))
      return <Activity className="w-6 h-6 text-green-400" />;
    if (layer.includes("Service"))
      return <Server className="w-6 h-6 text-orange-400" />;
    if (layer.includes("Foundation"))
      return <Database className="w-6 h-6 text-slate-400" />;
    return <Server className="w-6 h-6 text-slate-400" />;
  };

  return (
    <AnimatePresence>
      {node && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed right-6 top-6 bottom-6 w-96 z-50 flex flex-col"
        >
          <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl h-full flex flex-col overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-slate-700/50 flex justify-between items-start bg-slate-800/50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-800 rounded-lg border border-slate-700">
                  {getIcon()}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-100 leading-tight">
                    {label}
                  </h2>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {layer}
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-slate-700 rounded-full transition-colors group"
              >
                <X className="w-5 h-5 text-slate-400 group-hover:text-white" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-8 overflow-y-auto flex-1 custom-scrollbar">
              <div>
                <h3 className="text-sm uppercase tracking-wide text-slate-500 font-bold mb-3 flex items-center gap-2">
                  <span className="w-1 h-4 bg-blue-500 rounded-full"></span>
                  Responsibility
                </h3>
                <p className="text-slate-300 leading-relaxed text-sm bg-slate-800/50 p-4 rounded-xl border border-slate-700/30">
                  {description}
                </p>
              </div>

              {apis && apis.length > 0 && (
                <div>
                  <h3 className="text-sm uppercase tracking-wide text-slate-500 font-bold mb-3 flex items-center gap-2">
                    <span className="w-1 h-4 bg-purple-500 rounded-full"></span>
                    Key Interfaces
                  </h3>
                  <ul className="space-y-2">
                    {apis.map((api, idx) => (
                      <li
                        key={idx}
                        className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs font-mono text-purple-300 flex items-center gap-2 hover:border-purple-500/30 transition-colors"
                      >
                        <span className="opacity-50 select-none">$</span> {api}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {connectsTo && connectsTo.length > 0 && (
                <div>
                  <h3 className="text-sm uppercase tracking-wide text-slate-500 font-bold mb-3 flex items-center gap-2">
                    <span className="w-1 h-4 bg-green-500 rounded-full"></span>
                    Downstream
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {connectsTo.map((target, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-slate-800 text-slate-300 text-xs rounded-full border border-slate-700 flex items-center gap-1.5 hover:bg-slate-700 transition-colors"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                        {target}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Status */}
            <div className="p-4 border-t border-slate-700/50 bg-slate-950/30">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Service Healthy • Uptime 99.99%
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
