import React, { useState, useCallback, useMemo, useEffect } from "react";
import ReactFlow, {
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  MarkerType,
} from "reactflow";
import "reactflow/dist/style.css";
import { getInitialElements, layers } from "../constants";
import Sidebar from "./Sidebar";
import CustomNode from "./CustomNode";
import AnimatedEdge from "./AnimatedEdge";
import {
  Play,
  RotateCcw,
  Zap,
  Activity,
  HeartPulse,
  FileText,
  AlertCircle,
  Radio,
} from "lucide-react";

const { nodes: initialNodes, edges: initialEdges } = getInitialElements();

const ArchitectureFlow = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState(null);
  const [activeScenario, setActiveScenario] = useState(null);
  const [isLiveMode, setIsLiveMode] = useState(false);

  const nodeTypes = useMemo(() => ({ custom: CustomNode }), []);
  const edgeTypes = useMemo(() => ({ animated: AnimatedEdge }), []);

  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
  }, []);

  const closeSidebar = () => setSelectedNode(null);

  // Focus Mode: Dim unconnected nodes on hover
  const onNodeMouseEnter = useCallback(
    (event, node) => {
      if (activeScenario) return; // Disable focus mode during active scenario

      const connectedNodeIds = new Set();
      connectedNodeIds.add(node.id);

      // Find outgoing connections
      edges.forEach((edge) => {
        if (edge.source === node.id) connectedNodeIds.add(edge.target);
        if (edge.target === node.id) connectedNodeIds.add(edge.source);
      });

      setNodes((nds) =>
        nds.map((n) => ({
          ...n,
          data: {
            ...n.data,
            isDimmed: !connectedNodeIds.has(n.id),
          },
        })),
      );

      setEdges((eds) =>
        eds.map((e) => ({
          ...e,
          data: {
            ...e.data,
            isPathActive: e.source === node.id || e.target === node.id,
          },
          animated: true,
          style: {
            ...e.style,
            stroke:
              e.source === node.id || e.target === node.id
                ? "#60a5fa"
                : "#334155",
            opacity: e.source === node.id || e.target === node.id ? 1 : 0.2,
          },
        })),
      );
    },
    [edges, activeScenario, setNodes, setEdges],
  );

  const onNodeMouseLeave = useCallback(() => {
    if (activeScenario) return;

    setNodes((nds) =>
      nds.map((n) => ({
        ...n,
        data: { ...n.data, isDimmed: false },
      })),
    );

    setEdges((eds) =>
      eds.map((e) => ({
        ...e,
        data: { ...e.data, isPathActive: false },
        style: { ...e.style, stroke: "#94a3b8", opacity: 1 },
      })),
    );
  }, [activeScenario, setNodes, setEdges]);

  // Scenarios Configuration
  const scenarios = useMemo(
    () => ({
      booking: {
        name: "Patient Booking",
        icon: <Activity className="w-4 h-4" />,
        color: "blue",
        steps: [
          { id: "patient-web", type: "node", delay: 0 },
          {
            source: "patient-web",
            target: "api-gateway",
            type: "edge",
            delay: 500,
          },
          { id: "api-gateway", type: "node", delay: 1500 },
          {
            source: "api-gateway",
            target: "scheduling-service",
            type: "edge",
            delay: 2000,
          },
          { id: "scheduling-service", type: "node", delay: 3000 },
          {
            source: "scheduling-service",
            target: "postgres",
            type: "edge",
            delay: 4000,
          },
          {
            source: "scheduling-service",
            target: "notification-service",
            type: "edge",
            delay: 4000,
          },
          { id: "postgres", type: "node", delay: 5000 },
          { id: "notification-service", type: "node", delay: 5000 },
          {
            source: "notification-service",
            target: "kafka",
            type: "edge",
            delay: 6000,
          },
          { id: "kafka", type: "node", delay: 7000 },
        ],
      },
      consultation: {
        name: "Teleconsultation",
        icon: <HeartPulse className="w-4 h-4" />,
        color: "red",
        steps: [
          { id: "clinician-workstation", type: "node", delay: 0 },
          {
            source: "clinician-workstation",
            target: "api-gateway",
            type: "edge",
            delay: 500,
          },
          { id: "api-gateway", type: "node", delay: 1500 },
          {
            source: "api-gateway",
            target: "consultation-service",
            type: "edge",
            delay: 2000,
          },
          { id: "consultation-service", type: "node", delay: 3000 },
          {
            source: "consultation-service",
            target: "ai-inference",
            type: "edge",
            delay: 4000,
          },
          { id: "ai-inference", type: "node", delay: 5000 },
          {
            source: "ai-inference",
            target: "redis",
            type: "edge",
            delay: 6000,
          },
          { id: "redis", type: "node", delay: 7000 },
        ],
      },
      emergency: {
        name: "Emergency Alert",
        icon: <AlertCircle className="w-4 h-4" />,
        color: "red",
        steps: [
          { id: "ussd", type: "node", delay: 0 },
          { source: "ussd", target: "api-gateway", type: "edge", delay: 500 },
          { id: "api-gateway", type: "node", delay: 1500 },
          {
            source: "api-gateway",
            target: "patient-service",
            type: "edge",
            delay: 2000,
          },
          { id: "patient-service", type: "node", delay: 3000 },
          {
            source: "patient-service",
            target: "notification-service",
            type: "edge",
            delay: 4000,
          },
          { id: "notification-service", type: "node", delay: 5000 },
          {
            source: "notification-service",
            target: "kafka",
            type: "edge",
            delay: 6000,
          },
          { id: "kafka", type: "node", delay: 7000 },
        ],
      },
      analytics: {
        name: "Data Analytics",
        icon: <FileText className="w-4 h-4" />,
        color: "purple",
        steps: [
          { id: "admin-console", type: "node", delay: 0 },
          {
            source: "admin-console",
            target: "api-gateway",
            type: "edge",
            delay: 500,
          },
          { id: "api-gateway", type: "node", delay: 1500 },
          {
            source: "api-gateway",
            target: "audit-service",
            type: "edge",
            delay: 2000,
          },
          { id: "audit-service", type: "node", delay: 3000 },
          {
            source: "audit-service",
            target: "mongo",
            type: "edge",
            delay: 4000,
          },
          { id: "mongo", type: "node", delay: 5000 },
        ],
      },
    }),
    [],
  );

  const getColorHex = (colorName) => {
    switch (colorName) {
      case "blue":
        return "#3b82f6";
      case "red":
        return "#ef4444";
      case "orange":
        return "#f97316";
      case "purple":
        return "#a855f7";
      case "indigo":
        return "#6366f1";
      default:
        return "#3b82f6";
    }
  };

  const runScenario = useCallback(
    (key) => {
      if (activeScenario) return;
      setActiveScenario(key);
      setSelectedNode(null);

      // Reset initial state
      setNodes((nds) =>
        nds.map((n) => ({
          ...n,
          data: { ...n.data, isDimmed: true, isPathActive: false },
        })),
      );
      setEdges((eds) =>
        eds.map((e) => ({
          ...e,
          data: { ...e.data, isPathActive: false },
          style: { ...e.style, stroke: "#334155", opacity: 0.2 },
        })),
      );

      const scenario = scenarios[key];
      const sequence = scenario.steps;

      // Execute steps
      sequence.forEach((step) => {
        setTimeout(() => {
          if (step.type === "node") {
            setNodes((nds) =>
              nds.map((n) => {
                if (n.id === step.id) {
                  return {
                    ...n,
                    data: { ...n.data, isDimmed: false, isPathActive: true },
                  };
                }
                return n;
              }),
            );
          } else {
            setEdges((eds) =>
              eds.map((e) => {
                if (e.source === step.source && e.target === step.target) {
                  return {
                    ...e,
                    data: {
                      ...e.data,
                      isPathActive: true,
                      activeColor: getColorHex(scenario.color),
                    },
                    style: {
                      ...e.style,
                      stroke: getColorHex(scenario.color),
                      opacity: 1,
                      strokeWidth: 3,
                    },
                  };
                }
                return e;
              }),
            );
          }
        }, step.delay);
      });

      // Reset after animation
      const totalDuration = sequence[sequence.length - 1].delay + 2000;
      setTimeout(() => {
        setNodes((nds) =>
          nds.map((n) => ({
            ...n,
            data: { ...n.data, isDimmed: false, isPathActive: false },
          })),
        );
        setEdges((eds) =>
          eds.map((e) => ({
            ...e,
            data: { ...e.data, isPathActive: false },
            style: {
              ...e.style,
              stroke: "#94a3b8",
              opacity: 1,
              strokeWidth: 1.5,
            },
          })),
        );
        setActiveScenario(null);
      }, totalDuration);
    },
    [activeScenario, setNodes, setEdges, scenarios],
  );

  // Live Mode: Random Background Traffic
  useEffect(() => {
    if (!isLiveMode || activeScenario) return;

    const interval = setInterval(() => {
      // Pick a random edge
      const randomEdgeIndex = Math.floor(Math.random() * initialEdges.length);
      const edge = initialEdges[randomEdgeIndex];

      // Animate it briefly
      setEdges((eds) =>
        eds.map((e) => {
          if (e.id === edge.id) {
            return {
              ...e,
              data: { ...e.data, isPathActive: true },
              style: {
                ...e.style,
                stroke: "#64748b",
                opacity: 0.8,
                strokeWidth: 2,
              },
            };
          }
          return e;
        }),
      );

      // Turn off after 1.5s
      setTimeout(() => {
        setEdges((eds) =>
          eds.map((e) => {
            if (e.id === edge.id) {
              return {
                ...e,
                data: { ...e.data, isPathActive: false },
                style: {
                  ...e.style,
                  stroke: "#94a3b8",
                  opacity: 1,
                  strokeWidth: 1.5,
                },
              };
            }
            return e;
          }),
        );
      }, 1500);
    }, 800); // New pulse every 800ms

    return () => clearInterval(interval);
  }, [isLiveMode, activeScenario, setEdges]);

  return (
    <div className="w-full h-full relative bg-slate-950 overflow-hidden">
      {/* Dynamic Background Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: "radial-gradient(#475569 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      ></div>

      {/* Header / Legend */}
      <div className="absolute top-6 left-6 z-10 pointer-events-none">
        <div className="bg-slate-900/90 backdrop-blur-xl p-5 rounded-2xl shadow-2xl border border-slate-700/50 pointer-events-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/30">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-100 tracking-tight">
                Digital Health Platform
              </h1>
              <p className="text-xs text-slate-400 font-medium">
                Distributed System Architecture
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {layers.map((layer) => (
              <div
                key={layer.id}
                className="flex items-center gap-3 group cursor-help"
              >
                <div
                  className={`w-2 h-2 rounded-full ring-2 ring-offset-2 ring-offset-slate-900 transition-all group-hover:scale-125 ${layer.color.split(" ")[0].replace("bg-", "ring-").replace("-50", "-400")}`}
                ></div>
                <span className="text-xs font-semibold text-slate-400 group-hover:text-slate-200 transition-colors">
                  {layer.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Simulation Hub */}
      <div className="absolute top-6 right-6 z-10 flex flex-col gap-4 items-end">
        {/* Live Mode Toggle */}
        <button
          onClick={() => setIsLiveMode(!isLiveMode)}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider shadow-lg transition-all duration-300 border
            ${
              isLiveMode
                ? "bg-green-500/20 border-green-500/50 text-green-400 shadow-green-500/10"
                : "bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700"
            }
          `}
        >
          <Radio className={`w-4 h-4 ${isLiveMode ? "animate-pulse" : ""}`} />
          {isLiveMode ? "System Live" : "System Idle"}
        </button>

        {/* Scenario Buttons */}
        <div className="bg-slate-900/90 backdrop-blur-xl p-2 rounded-2xl shadow-2xl border border-slate-700/50 flex flex-col gap-2">
          {Object.entries(scenarios).map(([key, scenario]) => (
            <button
              key={key}
              onClick={() => runScenario(key)}
              disabled={!!activeScenario}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 w-64
                ${
                  activeScenario === key
                    ? "bg-slate-700 text-white shadow-inner"
                    : activeScenario
                      ? "opacity-40 cursor-not-allowed"
                      : "hover:bg-slate-800 text-slate-300 hover:text-white"
                }
              `}
            >
              <div
                className={`p-2 rounded-lg ${activeScenario === key ? "bg-slate-600" : "bg-slate-800"} text-${scenario.color}-400`}
              >
                {scenario.icon}
              </div>
              <div className="flex flex-col items-start">
                <span className="text-sm font-bold">{scenario.name}</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">
                  Simulate Flow
                </span>
              </div>
              {activeScenario === key && (
                <div className="ml-auto">
                  <Activity className="w-4 h-4 animate-spin text-white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onNodeMouseEnter={onNodeMouseEnter}
        onNodeMouseLeave={onNodeMouseLeave}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        attributionPosition="bottom-right"
        minZoom={0.5}
        maxZoom={2}
        className="bg-slate-950"
      >
        <Background color="#334155" gap={20} size={1} />
        <Controls className="!bg-slate-800 !border-slate-700 [&>button]:!fill-slate-300 [&>button]:!border-slate-700 hover:[&>button]:!bg-slate-700" />
      </ReactFlow>

      <Sidebar node={selectedNode} onClose={closeSidebar} />
    </div>
  );
};

export default ArchitectureFlow;
