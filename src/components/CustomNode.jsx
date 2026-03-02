import React, { memo } from "react";
import { Handle, Position } from "reactflow";
import {
  Globe,
  Shield,
  Activity,
  Server,
  Database,
  Cloud,
  CreditCard,
  Bell,
  Cpu,
  FileText,
  Users,
  Smartphone,
  LayoutDashboard,
  Lock,
  Radio,
} from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

// Helper to pick icon based on ID or Label
const getIcon = (id) => {
  const lowerId = id.toLowerCase();

  if (lowerId.includes("patient") || lowerId.includes("web"))
    return <Globe className="w-5 h-5" />;
  if (lowerId.includes("clinician") || lowerId.includes("workstation"))
    return <LayoutDashboard className="w-5 h-5" />;
  if (lowerId.includes("admin")) return <Lock className="w-5 h-5" />;
  if (lowerId.includes("ussd")) return <Smartphone className="w-5 h-5" />;

  if (lowerId.includes("gateway")) return <Shield className="w-5 h-5" />;

  if (lowerId.includes("consultation")) return <Users className="w-5 h-5" />;
  if (lowerId.includes("prescription")) return <FileText className="w-5 h-5" />;
  if (lowerId.includes("referral")) return <Radio className="w-5 h-5" />;

  if (lowerId.includes("notification")) return <Bell className="w-5 h-5" />;
  if (lowerId.includes("payment")) return <CreditCard className="w-5 h-5" />;
  if (lowerId.includes("ai")) return <Cpu className="w-5 h-5" />;
  if (lowerId.includes("fhir") || lowerId.includes("emr"))
    return <Activity className="w-5 h-5" />;

  if (
    lowerId.includes("postgres") ||
    lowerId.includes("mongo") ||
    lowerId.includes("redis")
  )
    return <Database className="w-5 h-5" />;
  if (lowerId.includes("kafka")) return <Server className="w-5 h-5" />;
  if (lowerId.includes("kubernetes")) return <Cloud className="w-5 h-5" />;

  return <Server className="w-5 h-5" />;
};

const CustomNode = ({ data, selected }) => {
  const { label, layer, isPathActive, isDimmed } = data;

  // Layer color mapping for borders/glows
  const getColors = () => {
    if (layer.includes("UI"))
      return "border-blue-400 text-blue-400 shadow-blue-500/20";
    if (layer.includes("Facade"))
      return "border-purple-400 text-purple-400 shadow-purple-500/20";
    if (layer.includes("Domain"))
      return "border-green-400 text-green-400 shadow-green-500/20";
    if (layer.includes("Service"))
      return "border-orange-400 text-orange-400 shadow-orange-500/20";
    return "border-slate-400 text-slate-300 shadow-slate-500/20";
  };

  const colors = getColors();

  return (
    <div
      className={`relative group ${isDimmed ? "opacity-20 blur-[1px]" : "opacity-100"} transition-all duration-500`}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-slate-500 !w-2 !h-2"
      />

      <motion.div
        whileHover={{ scale: 1.05 }}
        animate={
          isPathActive
            ? {
                boxShadow: "0 0 20px 2px rgba(59, 130, 246, 0.5)",
                borderColor: "#60a5fa",
              }
            : {}
        }
        className={`
          flex items-center gap-3 px-4 py-3 rounded-xl 
          backdrop-blur-md bg-slate-900/80 
          border-2 ${selected ? "border-white shadow-[0_0_15px_rgba(255,255,255,0.3)]" : colors.split(" ")[0]}
          shadow-lg ${colors.split(" ").pop()}
          min-w-[200px]
        `}
      >
        <div
          className={`p-2 rounded-lg bg-slate-800/50 ${colors.split(" ")[1]}`}
        >
          {getIcon(data.id || label, label)}
        </div>

        <div className="flex flex-col flex-1 min-w-0">
          <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold truncate">
            {layer.split(" ")[0]}
          </span>
          <span className="text-sm font-bold text-slate-100 break-words leading-tight">{label}</span>
        </div>

        {/* Status Indicator */}
        <div className="absolute top-2 right-2 flex gap-1">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
        </div>
      </motion.div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-slate-500 !w-2 !h-2"
      />
    </div>
  );
};

export default memo(CustomNode);
