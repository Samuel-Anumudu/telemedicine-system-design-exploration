import { MarkerType } from 'reactflow';

export const layers = [
  {
    id: 'ui',
    label: 'UI Layer',
    color: 'bg-blue-50 border-blue-500 text-blue-900',
    nodes: [
      { id: 'patient-web', label: 'Patient Web App', description: 'Patient-facing portal for booking and consultations.', apis: ['/api/v1/patient/*'], connectsTo: ['api-gateway'] },
      { id: 'clinician-workstation', label: 'Clinician Workstation', description: 'Dashboard for doctors to manage appointments and patient records.', apis: ['/api/v1/doctor/*'], connectsTo: ['api-gateway'] },
      { id: 'admin-console', label: 'Admin Console', description: 'System administration and user management interface.', apis: ['/api/v1/admin/*'], connectsTo: ['api-gateway'] },
      { id: 'ussd', label: 'USSD Interface', description: 'SMS/USSD interface for feature phones.', apis: ['/api/v1/ussd/*'], connectsTo: ['api-gateway'] },
    ]
  },
  {
    id: 'facade',
    label: 'Facade Layer',
    color: 'bg-purple-50 border-purple-500 text-purple-900',
    nodes: [
      { id: 'api-gateway', label: 'API Gateway', description: 'Central entry point handling auth, rate limiting, and routing.', apis: ['Auth', 'Routing', 'Rate Limiting'], connectsTo: ['patient-service', 'consultation-service', 'scheduling-service', 'prescription-service', 'referral-service'] },
    ]
  },
  {
    id: 'domain',
    label: 'Domain Layer',
    color: 'bg-green-50 border-green-500 text-green-900',
    nodes: [
      { id: 'patient-service', label: 'Patient Service', description: 'Manages patient profiles and history.', apis: ['GET /profile', 'POST /register'], connectsTo: ['postgres', 'audit-service', 'notification-service'] },
      { id: 'consultation-service', label: 'Consultation Service', description: 'Handles video calls and consultation records.', apis: ['POST /consultation/start'], connectsTo: ['postgres', 'redis', 'ai-inference', 'notification-service'] },
      { id: 'scheduling-service', label: 'Scheduling Service', description: 'Manages doctor availability and appointments.', apis: ['GET /slots', 'POST /book'], connectsTo: ['postgres', 'redis', 'notification-service'] },
      { id: 'prescription-service', label: 'Prescription Service', description: 'Handles e-prescriptions and pharmacy integration.', apis: ['POST /prescribe'], connectsTo: ['postgres', 'audit-service', 'notification-service'] },
      { id: 'referral-service', label: 'Referral Service', description: 'Manages patient referrals to specialists.', apis: ['POST /refer'], connectsTo: ['postgres', 'audit-service'] },
    ]
  },
  {
    id: 'service',
    label: 'Service Layer',
    color: 'bg-orange-50 border-orange-500 text-orange-900',
    nodes: [
      { id: 'notification-service', label: 'Notification Service', description: 'Sends SMS, Email, and Push notifications.', apis: ['POST /send-sms', 'POST /send-email'], connectsTo: ['kafka'] },
      { id: 'payment-service', label: 'Payment Service', description: 'Processes payments and generates invoices.', apis: ['POST /charge', 'GET /invoice'], connectsTo: ['postgres', 'audit-service'] },
      { id: 'audit-service', label: 'Audit Service', description: 'Logs all critical system actions for compliance.', apis: ['POST /log'], connectsTo: ['mongo'] },
      { id: 'ai-inference', label: 'AI Inference Service', description: 'Provides AI-driven insights and diagnosis support.', apis: ['POST /predict'], connectsTo: ['redis'] },
      { id: 'fhir-federation', label: 'FHIR Federation Service', description: 'Ensures interoperability with external health systems.', apis: ['GET /fhir/Patient'], connectsTo: ['emr-connector'] },
      { id: 'emr-connector', label: 'EMR Connector', description: 'Connects to legacy Electronic Medical Records.', apis: ['GET /emr/record'], connectsTo: ['mongo'] },
    ]
  },
  {
    id: 'foundation',
    label: 'Foundation Layer',
    color: 'bg-slate-50 border-slate-500 text-slate-900',
    nodes: [
      { id: 'postgres', label: 'PostgreSQL', description: 'Primary relational database for transactional data.', apis: ['SQL'], connectsTo: [] },
      { id: 'mongo', label: 'MongoDB', description: 'NoSQL database for logs and unstructured data.', apis: ['BSON'], connectsTo: [] },
      { id: 'redis', label: 'Redis', description: 'In-memory cache for high-speed access.', apis: ['Key-Value'], connectsTo: [] },
      { id: 'kafka', label: 'Kafka', description: 'Event streaming platform for async communication.', apis: ['Topics'], connectsTo: [] },
      { id: 'kubernetes', label: 'Kubernetes', description: 'Container orchestration for scaling services.', apis: ['K8s API'], connectsTo: ['prometheus'] },
      { id: 'prometheus', label: 'Prometheus/Grafana', description: 'Monitoring and observability stack.', apis: ['Metrics'], connectsTo: [] },
    ]
  }
];

export const getInitialElements = () => {
  const nodes = [];
  const edges = [];
  const X_SPACING = 250;
  const Y_SPACING = 200;

  layers.forEach((layer, layerIndex) => {
    const y = layerIndex * Y_SPACING + 50;
    const nodesCount = layer.nodes.length;
    
    layer.nodes.forEach((node, nodeIndex) => {
      // Center the layer around x=0
      const x = (nodeIndex - (nodesCount - 1) / 2) * X_SPACING;

      nodes.push({
        id: node.id,
        type: 'custom', 
        data: { 
          label: node.label,
          layer: layer.label,
          description: node.description,
          apis: node.apis,
          connectsTo: node.connectsTo,
          colorClass: layer.color,
          isPathActive: false,
          isDimmed: false
        },
        position: { x, y },
        className: '', // Let CustomNode handle styles
      });

      // Create edges
      if (node.connectsTo) {
        node.connectsTo.forEach(targetId => {
          edges.push({
            id: `e-${node.id}-${targetId}`,
            source: node.id,
            target: targetId,
            animated: true,
            style: { stroke: '#94a3b8', strokeWidth: 1.5 },
            type: 'animated',
            data: { isPathActive: false },
            markerEnd: {
              type: MarkerType.ArrowClosed,
              color: '#94a3b8',
            },
          });
        });
      }
    });
  });

  return { nodes, edges };
};
