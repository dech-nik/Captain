import { localizeKindName, type AppLocale } from './i18n'
import type { ContextSummary, ViewResourceCategory, WorkspaceViewRef } from './types'

export interface ParsedRadarRoute {
  routePath: string
  category: ViewResourceCategory
  /** Clear, non-redundant Kubernetes resource or view type label (e.g. `Deployments`, `Pod`, `Topologie`). */
  kindName: string
  /** Specific focused resource or release name when viewing a detail page/drawer. */
  targetName?: string
  /** Active namespace scope (`[]` = all namespaces / cluster-wide). */
  namespaces: string[]
  /** True when the Kubernetes resource or Radar view is inherently cluster-scoped. */
  isClusterScoped: boolean
}

interface K8sKindSpec {
  category: ViewResourceCategory
  singular: string
  pluralLabel: string
  clusterScoped?: boolean
}

const K8S_PLURAL_SPECS: Record<string, K8sKindSpec> = {
  pods: { category: 'pods', singular: 'Pod', pluralLabel: 'Pods' },
  deployments: {
    category: 'workloads',
    singular: 'Deployment',
    pluralLabel: 'Deployments'
  },
  statefulsets: {
    category: 'workloads',
    singular: 'StatefulSet',
    pluralLabel: 'StatefulSets'
  },
  daemonsets: {
    category: 'workloads',
    singular: 'DaemonSet',
    pluralLabel: 'DaemonSets'
  },
  replicasets: {
    category: 'workloads',
    singular: 'ReplicaSet',
    pluralLabel: 'ReplicaSets'
  },
  replicationcontrollers: {
    category: 'workloads',
    singular: 'ReplicationController',
    pluralLabel: 'ReplicationControllers'
  },
  controllerrevisions: {
    category: 'workloads',
    singular: 'ControllerRevision',
    pluralLabel: 'ControllerRevisions'
  },
  rollouts: {
    category: 'workloads',
    singular: 'Rollout',
    pluralLabel: 'Rollouts'
  },
  jobs: { category: 'workloads', singular: 'Job', pluralLabel: 'Jobs' },
  cronjobs: {
    category: 'workloads',
    singular: 'CronJob',
    pluralLabel: 'CronJobs'
  },
  jobsets: {
    category: 'workloads',
    singular: 'JobSet',
    pluralLabel: 'JobSets'
  },
  leaderworkersets: {
    category: 'workloads',
    singular: 'LeaderWorkerSet',
    pluralLabel: 'LeaderWorkerSets'
  },
  podgroups: {
    category: 'workloads',
    singular: 'PodGroup',
    pluralLabel: 'PodGroups'
  },
  horizontalpodautoscalers: {
    category: 'workloads',
    singular: 'Autoscaler',
    pluralLabel: 'Autoscaler'
  },
  verticalpodautoscalers: {
    category: 'workloads',
    singular: 'VerticalPodAutoscaler',
    pluralLabel: 'VerticalPodAutoscalers'
  },
  scaledobjects: {
    category: 'workloads',
    singular: 'ScaledObject',
    pluralLabel: 'ScaledObjects'
  },
  scaledjobs: {
    category: 'workloads',
    singular: 'ScaledJob',
    pluralLabel: 'ScaledJobs'
  },
  triggerauthentications: {
    category: 'workloads',
    singular: 'TriggerAuthentication',
    pluralLabel: 'TriggerAuthentications'
  },
  clustertriggerauthentications: {
    category: 'workloads',
    singular: 'ClusterTriggerAuthentication',
    pluralLabel: 'ClusterTriggerAuthentications',
    clusterScoped: true
  },
  canaries: {
    category: 'workloads',
    singular: 'Canary',
    pluralLabel: 'Canaries'
  },
  metrictemplates: {
    category: 'workloads',
    singular: 'MetricTemplate',
    pluralLabel: 'MetricTemplates'
  },
  workflows: {
    category: 'workloads',
    singular: 'Workflow',
    pluralLabel: 'Workflows'
  },
  cronworkflows: {
    category: 'workloads',
    singular: 'CronWorkflow',
    pluralLabel: 'CronWorkflows'
  },
  workflowtemplates: {
    category: 'workloads',
    singular: 'WorkflowTemplate',
    pluralLabel: 'WorkflowTemplates'
  },
  clusterworkflowtemplates: {
    category: 'workloads',
    singular: 'ClusterWorkflowTemplate',
    pluralLabel: 'ClusterWorkflowTemplates',
    clusterScoped: true
  },
  rayclusters: {
    category: 'workloads',
    singular: 'RayCluster',
    pluralLabel: 'RayClusters'
  },
  rayjobs: {
    category: 'workloads',
    singular: 'RayJob',
    pluralLabel: 'RayJobs'
  },
  rayservices: {
    category: 'workloads',
    singular: 'RayService',
    pluralLabel: 'RayServices'
  },
  inferenceservices: {
    category: 'workloads',
    singular: 'InferenceService',
    pluralLabel: 'InferenceServices'
  },
  services: {
    category: 'network',
    singular: 'Service',
    pluralLabel: 'Services'
  },
  ingresses: {
    category: 'network',
    singular: 'Ingress',
    pluralLabel: 'Ingresses'
  },
  ingressclasses: {
    category: 'network',
    singular: 'IngressClass',
    pluralLabel: 'IngressClasses',
    clusterScoped: true
  },
  ingressclassparams: {
    category: 'network',
    singular: 'IngressClassParams',
    pluralLabel: 'IngressClassParams',
    clusterScoped: true
  },
  targetgroupbindings: {
    category: 'network',
    singular: 'TargetGroupBinding',
    pluralLabel: 'TargetGroupBindings'
  },
  endpoints: {
    category: 'network',
    singular: 'Endpoints',
    pluralLabel: 'Endpoints'
  },
  endpointslices: {
    category: 'network',
    singular: 'EndpointSlice',
    pluralLabel: 'EndpointSlices'
  },
  networkpolicies: {
    category: 'network',
    singular: 'NetworkPolicy',
    pluralLabel: 'NetworkPolicies'
  },
  globalnetworkpolicies: {
    category: 'network',
    singular: 'GlobalNetworkPolicy',
    pluralLabel: 'GlobalNetworkPolicies',
    clusterScoped: true
  },
  stagednetworkpolicies: {
    category: 'network',
    singular: 'StagedNetworkPolicy',
    pluralLabel: 'StagedNetworkPolicies'
  },
  stagedglobalnetworkpolicies: {
    category: 'network',
    singular: 'StagedGlobalNetworkPolicy',
    pluralLabel: 'StagedGlobalNetworkPolicies',
    clusterScoped: true
  },
  stagedkubernetesnetworkpolicies: {
    category: 'network',
    singular: 'StagedKubernetesNetworkPolicy',
    pluralLabel: 'StagedKubernetesNetworkPolicies'
  },
  networksets: {
    category: 'network',
    singular: 'NetworkSet',
    pluralLabel: 'NetworkSets'
  },
  globalnetworksets: {
    category: 'network',
    singular: 'GlobalNetworkSet',
    pluralLabel: 'GlobalNetworkSets',
    clusterScoped: true
  },
  ippools: {
    category: 'network',
    singular: 'IPPool',
    pluralLabel: 'IPPools',
    clusterScoped: true
  },
  gateways: {
    category: 'network',
    singular: 'Gateway',
    pluralLabel: 'Gateways'
  },
  gatewayclasses: {
    category: 'network',
    singular: 'GatewayClass',
    pluralLabel: 'GatewayClasses',
    clusterScoped: true
  },
  httproutes: {
    category: 'network',
    singular: 'HTTPRoute',
    pluralLabel: 'HTTPRoutes'
  },
  grpcroutes: {
    category: 'network',
    singular: 'GRPCRoute',
    pluralLabel: 'GRPCRoutes'
  },
  tcproutes: {
    category: 'network',
    singular: 'TCPRoute',
    pluralLabel: 'TCPRoutes'
  },
  tlsroutes: {
    category: 'network',
    singular: 'TLSRoute',
    pluralLabel: 'TLSRoutes'
  },
  udproutes: {
    category: 'network',
    singular: 'UDPRoute',
    pluralLabel: 'UDPRoutes'
  },
  referencegrants: {
    category: 'network',
    singular: 'ReferenceGrant',
    pluralLabel: 'ReferenceGrants'
  },
  backendtlspolicies: {
    category: 'network',
    singular: 'BackendTLSPolicy',
    pluralLabel: 'BackendTLSPolicies'
  },
  backendtrafficpolicies: {
    category: 'network',
    singular: 'BackendTrafficPolicy',
    pluralLabel: 'BackendTrafficPolicies'
  },
  clienttrafficpolicies: {
    category: 'network',
    singular: 'ClientTrafficPolicy',
    pluralLabel: 'ClientTrafficPolicies'
  },
  virtualservices: {
    category: 'network',
    singular: 'VirtualService',
    pluralLabel: 'VirtualServices'
  },
  destinationrules: {
    category: 'network',
    singular: 'DestinationRule',
    pluralLabel: 'DestinationRules'
  },
  serviceentries: {
    category: 'network',
    singular: 'ServiceEntry',
    pluralLabel: 'ServiceEntries'
  },
  sidecars: {
    category: 'network',
    singular: 'Sidecar',
    pluralLabel: 'Sidecars'
  },
  peerauthentications: {
    category: 'network',
    singular: 'PeerAuthentication',
    pluralLabel: 'PeerAuthentications'
  },
  authorizationpolicies: {
    category: 'network',
    singular: 'AuthorizationPolicy',
    pluralLabel: 'AuthorizationPolicies'
  },
  requestauthentications: {
    category: 'network',
    singular: 'RequestAuthentication',
    pluralLabel: 'RequestAuthentications'
  },
  envoyfilters: {
    category: 'network',
    singular: 'EnvoyFilter',
    pluralLabel: 'EnvoyFilters'
  },
  workloadentries: {
    category: 'network',
    singular: 'WorkloadEntry',
    pluralLabel: 'WorkloadEntries'
  },
  workloadgroups: {
    category: 'network',
    singular: 'WorkloadGroup',
    pluralLabel: 'WorkloadGroups'
  },
  ingressroutes: {
    category: 'network',
    singular: 'IngressRoute',
    pluralLabel: 'IngressRoutes'
  },
  ingressroutetcps: {
    category: 'network',
    singular: 'IngressRouteTCP',
    pluralLabel: 'IngressRouteTCPs'
  },
  ingressrouteudps: {
    category: 'network',
    singular: 'IngressRouteUDP',
    pluralLabel: 'IngressRouteUDPs'
  },
  middlewares: {
    category: 'network',
    singular: 'Middleware',
    pluralLabel: 'Middlewares'
  },
  middlewaretcps: {
    category: 'network',
    singular: 'MiddlewareTCP',
    pluralLabel: 'MiddlewareTCPs'
  },
  tlsoptions: {
    category: 'network',
    singular: 'TLSOption',
    pluralLabel: 'TLSOptions'
  },
  tlsstores: {
    category: 'network',
    singular: 'TLSStore',
    pluralLabel: 'TLSStores'
  },
  traefikservices: {
    category: 'network',
    singular: 'TraefikService',
    pluralLabel: 'TraefikServices'
  },
  serverstransports: {
    category: 'network',
    singular: 'ServersTransport',
    pluralLabel: 'ServersTransports'
  },
  httpproxies: {
    category: 'network',
    singular: 'HTTPProxy',
    pluralLabel: 'HTTPProxies'
  },
  ciliumnetworkpolicies: {
    category: 'network',
    singular: 'CiliumNetworkPolicy',
    pluralLabel: 'CiliumNetworkPolicies'
  },
  ciliumclusterwidenetworkpolicies: {
    category: 'network',
    singular: 'CiliumClusterwideNetworkPolicy',
    pluralLabel: 'CiliumClusterwideNetworkPolicies',
    clusterScoped: true
  },
  ciliumendpoints: {
    category: 'network',
    singular: 'CiliumEndpoint',
    pluralLabel: 'CiliumEndpoints'
  },
  ciliumnodes: {
    category: 'network',
    singular: 'CiliumNode',
    pluralLabel: 'CiliumNodes',
    clusterScoped: true
  },
  configmaps: {
    category: 'config',
    singular: 'ConfigMap',
    pluralLabel: 'ConfigMaps'
  },
  secrets: {
    category: 'config',
    singular: 'Secret',
    pluralLabel: 'Secrets'
  },
  resourcequotas: {
    category: 'config',
    singular: 'ResourceQuota',
    pluralLabel: 'ResourceQuotas'
  },
  limitranges: {
    category: 'config',
    singular: 'LimitRange',
    pluralLabel: 'LimitRanges'
  },
  poddisruptionbudgets: {
    category: 'config',
    singular: 'DisruptionBudget',
    pluralLabel: 'DisruptionBudgets'
  },
  priorityclasses: {
    category: 'config',
    singular: 'PriorityClass',
    pluralLabel: 'PriorityClasses',
    clusterScoped: true
  },
  runtimeclasses: {
    category: 'config',
    singular: 'RuntimeClass',
    pluralLabel: 'RuntimeClasses',
    clusterScoped: true
  },
  leases: {
    category: 'config',
    singular: 'Lease',
    pluralLabel: 'Leases'
  },
  mutatingwebhookconfigurations: {
    category: 'config',
    singular: 'MutatingWebhook',
    pluralLabel: 'MutatingWebhooks',
    clusterScoped: true
  },
  validatingwebhookconfigurations: {
    category: 'config',
    singular: 'ValidatingWebhook',
    pluralLabel: 'ValidatingWebhooks',
    clusterScoped: true
  },
  validatingadmissionpolicies: {
    category: 'config',
    singular: 'AdmissionPolicy',
    pluralLabel: 'AdmissionPolicies',
    clusterScoped: true
  },
  validatingadmissionpolicybindings: {
    category: 'config',
    singular: 'AdmissionPolicyBinding',
    pluralLabel: 'AdmissionPolicyBindings',
    clusterScoped: true
  },
  certificatesigningrequests: {
    category: 'config',
    singular: 'CertificateSigningRequest',
    pluralLabel: 'CertificateSigningRequests',
    clusterScoped: true
  },
  flowschemas: {
    category: 'config',
    singular: 'FlowSchema',
    pluralLabel: 'FlowSchemas',
    clusterScoped: true
  },
  prioritylevelconfigurations: {
    category: 'config',
    singular: 'PriorityLevelConfiguration',
    pluralLabel: 'PriorityLevelConfigurations',
    clusterScoped: true
  },
  apiservices: {
    category: 'config',
    singular: 'APIService',
    pluralLabel: 'APIServices',
    clusterScoped: true
  },
  deviceclasses: {
    category: 'config',
    singular: 'DeviceClass',
    pluralLabel: 'DeviceClasses',
    clusterScoped: true
  },
  resourceclaims: {
    category: 'config',
    singular: 'ResourceClaim',
    pluralLabel: 'ResourceClaims'
  },
  resourceclaimtemplates: {
    category: 'config',
    singular: 'ResourceClaimTemplate',
    pluralLabel: 'ResourceClaimTemplates'
  },
  resourceslices: {
    category: 'config',
    singular: 'ResourceSlice',
    pluralLabel: 'ResourceSlices',
    clusterScoped: true
  },
  certificates: {
    category: 'config',
    singular: 'Certificate',
    pluralLabel: 'Certificates'
  },
  certificaterequests: {
    category: 'config',
    singular: 'CertificateRequest',
    pluralLabel: 'CertificateRequests'
  },
  issuers: {
    category: 'config',
    singular: 'Issuer',
    pluralLabel: 'Issuers'
  },
  clusterissuers: {
    category: 'config',
    singular: 'ClusterIssuer',
    pluralLabel: 'ClusterIssuers',
    clusterScoped: true
  },
  orders: {
    category: 'config',
    singular: 'Order',
    pluralLabel: 'Orders'
  },
  challenges: {
    category: 'config',
    singular: 'Challenge',
    pluralLabel: 'Challenges'
  },
  externalsecrets: {
    category: 'config',
    singular: 'ExternalSecret',
    pluralLabel: 'ExternalSecrets'
  },
  secretstores: {
    category: 'config',
    singular: 'SecretStore',
    pluralLabel: 'SecretStores'
  },
  clustersecretstores: {
    category: 'config',
    singular: 'ClusterSecretStore',
    pluralLabel: 'ClusterSecretStores',
    clusterScoped: true
  },
  pushsecrets: {
    category: 'config',
    singular: 'PushSecret',
    pluralLabel: 'PushSecrets'
  },
  sealedsecrets: {
    category: 'config',
    singular: 'SealedSecret',
    pluralLabel: 'SealedSecrets'
  },
  clusterpolicies: {
    category: 'config',
    singular: 'ClusterPolicy',
    pluralLabel: 'ClusterPolicies',
    clusterScoped: true
  },
  policies: {
    category: 'config',
    singular: 'Policy',
    pluralLabel: 'Policies'
  },
  policyreports: {
    category: 'config',
    singular: 'PolicyReport',
    pluralLabel: 'PolicyReports'
  },
  clusterpolicyreports: {
    category: 'config',
    singular: 'ClusterPolicyReport',
    pluralLabel: 'ClusterPolicyReports',
    clusterScoped: true
  },

  // Storage & Snapshots
  persistentvolumeclaims: {
    category: 'storage',
    singular: 'VolumeClaim',
    pluralLabel: 'VolumeClaims'
  },
  persistentvolumes: {
    category: 'storage',
    singular: 'PersistentVolume',
    pluralLabel: 'PersistentVolumes',
    clusterScoped: true
  },
  storageclasses: {
    category: 'storage',
    singular: 'StorageClass',
    pluralLabel: 'StorageClasses',
    clusterScoped: true
  },
  volumeattachments: {
    category: 'storage',
    singular: 'VolumeAttachment',
    pluralLabel: 'VolumeAttachments',
    clusterScoped: true
  },
  volumesnapshots: {
    category: 'storage',
    singular: 'VolumeSnapshot',
    pluralLabel: 'VolumeSnapshots'
  },
  volumesnapshotcontents: {
    category: 'storage',
    singular: 'VolumeSnapshotContent',
    pluralLabel: 'VolumeSnapshotContents',
    clusterScoped: true
  },
  volumesnapshotclasses: {
    category: 'storage',
    singular: 'VolumeSnapshotClass',
    pluralLabel: 'VolumeSnapshotClasses',
    clusterScoped: true
  },
  csidrivers: {
    category: 'storage',
    singular: 'CSIDriver',
    pluralLabel: 'CSIDrivers',
    clusterScoped: true
  },
  csinodes: {
    category: 'storage',
    singular: 'CSINode',
    pluralLabel: 'CSINodes',
    clusterScoped: true
  },
  csistoragecapacities: {
    category: 'storage',
    singular: 'CSIStorageCapacity',
    pluralLabel: 'CSIStorageCapacities'
  },
  backups: {
    category: 'storage',
    singular: 'Backup',
    pluralLabel: 'Backups'
  },
  restores: {
    category: 'storage',
    singular: 'Restore',
    pluralLabel: 'Restores'
  },
  schedules: {
    category: 'storage',
    singular: 'Schedule',
    pluralLabel: 'Schedules'
  },
  backupstoragelocations: {
    category: 'storage',
    singular: 'BackupStorageLocation',
    pluralLabel: 'BackupStorageLocations'
  },

  // Nodes, Karpenter & Cluster Infrastructure
  nodes: {
    category: 'nodes',
    singular: 'Node',
    pluralLabel: 'Nodes',
    clusterScoped: true
  },
  componentstatuses: {
    category: 'nodes',
    singular: 'ComponentStatus',
    pluralLabel: 'ComponentStatuses',
    clusterScoped: true
  },
  nodepools: {
    category: 'capacity',
    singular: 'NodePool',
    pluralLabel: 'NodePools',
    clusterScoped: true
  },
  nodeclaims: {
    category: 'capacity',
    singular: 'NodeClaim',
    pluralLabel: 'NodeClaims',
    clusterScoped: true
  },
  ec2nodeclasses: {
    category: 'capacity',
    singular: 'EC2NodeClass',
    pluralLabel: 'EC2NodeClasses',
    clusterScoped: true
  },
  aksnodeclasses: {
    category: 'capacity',
    singular: 'AKSNodeClass',
    pluralLabel: 'AKSNodeClasses',
    clusterScoped: true
  },
  gcpnodeclasses: {
    category: 'capacity',
    singular: 'GCPNodeClass',
    pluralLabel: 'GCPNodeClasses',
    clusterScoped: true
  },
  machines: {
    category: 'nodes',
    singular: 'Machine',
    pluralLabel: 'Machines'
  },
  machinedeployments: {
    category: 'nodes',
    singular: 'MachineDeployment',
    pluralLabel: 'MachineDeployments'
  },
  machinesets: {
    category: 'nodes',
    singular: 'MachineSet',
    pluralLabel: 'MachineSets'
  },
  kubeadmcontrolplanes: {
    category: 'nodes',
    singular: 'KubeadmControlPlane',
    pluralLabel: 'KubeadmControlPlanes'
  },
  namespaces: {
    category: 'config',
    singular: 'Namespace',
    pluralLabel: 'Namespaces',
    clusterScoped: true
  },
  serviceaccounts: {
    category: 'rbac',
    singular: 'ServiceAccount',
    pluralLabel: 'ServiceAccounts'
  },
  roles: {
    category: 'rbac',
    singular: 'Role',
    pluralLabel: 'Roles'
  },
  rolebindings: {
    category: 'rbac',
    singular: 'RoleBinding',
    pluralLabel: 'RoleBindings'
  },
  clusterroles: {
    category: 'rbac',
    singular: 'ClusterRole',
    pluralLabel: 'ClusterRoles',
    clusterScoped: true
  },
  clusterrolebindings: {
    category: 'rbac',
    singular: 'ClusterRoleBinding',
    pluralLabel: 'ClusterRoleBindings',
    clusterScoped: true
  },
  events: {
    category: 'timeline',
    singular: 'Event',
    pluralLabel: 'Events'
  },
  applicationsets: {
    category: 'gitops',
    singular: 'ApplicationSet',
    pluralLabel: 'ApplicationSets'
  },
  appprojects: {
    category: 'gitops',
    singular: 'AppProject',
    pluralLabel: 'AppProjects'
  },
  kustomizations: {
    category: 'gitops',
    singular: 'Kustomization',
    pluralLabel: 'Kustomizations'
  },
  helmreleases: {
    category: 'gitops',
    singular: 'HelmRelease',
    pluralLabel: 'HelmReleases'
  },
  helmrepositories: {
    category: 'gitops',
    singular: 'HelmRepository',
    pluralLabel: 'HelmRepositories'
  },
  helmcharts: {
    category: 'gitops',
    singular: 'HelmChart',
    pluralLabel: 'HelmCharts'
  },
  gitrepositories: {
    category: 'gitops',
    singular: 'GitRepository',
    pluralLabel: 'GitRepositories'
  },
  ocirepositories: {
    category: 'gitops',
    singular: 'OCIRepository',
    pluralLabel: 'OCIRepositories'
  },
  buckets: {
    category: 'gitops',
    singular: 'Bucket',
    pluralLabel: 'Buckets'
  },

  // Database Operators (CloudNativePG & Zalando)
  poolers: {
    category: 'database',
    singular: 'Pooler',
    pluralLabel: 'Poolers'
  },
  scheduledbackups: {
    category: 'database',
    singular: 'ScheduledBackup',
    pluralLabel: 'ScheduledBackups'
  },
  objectstores: {
    category: 'database',
    singular: 'ObjectStore',
    pluralLabel: 'ObjectStores'
  },
  databases: {
    category: 'database',
    singular: 'Database',
    pluralLabel: 'Databases'
  },
  publications: {
    category: 'database',
    singular: 'Publication',
    pluralLabel: 'Publications'
  },
  subscriptions: {
    category: 'database',
    singular: 'Subscription',
    pluralLabel: 'Subscriptions'
  },
  imagecatalogs: {
    category: 'database',
    singular: 'ImageCatalog',
    pluralLabel: 'ImageCatalogs'
  },
  clusterimagecatalogs: {
    category: 'database',
    singular: 'ClusterImageCatalog',
    pluralLabel: 'ClusterImageCatalogs',
    clusterScoped: true
  },
  postgresqls: {
    category: 'database',
    singular: 'PostgreSQL',
    pluralLabel: 'PostgreSQLs'
  },

  // Observability (Prometheus & OpenTelemetry)
  servicemonitors: {
    category: 'checks',
    singular: 'ServiceMonitor',
    pluralLabel: 'ServiceMonitors'
  },
  podmonitors: {
    category: 'checks',
    singular: 'PodMonitor',
    pluralLabel: 'PodMonitors'
  },
  prometheusrules: {
    category: 'checks',
    singular: 'PrometheusRule',
    pluralLabel: 'PrometheusRules'
  },
  alertmanagers: {
    category: 'checks',
    singular: 'Alertmanager',
    pluralLabel: 'Alertmanagers'
  },
  prometheuses: {
    category: 'checks',
    singular: 'Prometheus',
    pluralLabel: 'Prometheuses'
  },
  probes: {
    category: 'checks',
    singular: 'Probe',
    pluralLabel: 'Probes'
  },
  scrapeconfigs: {
    category: 'checks',
    singular: 'ScrapeConfig',
    pluralLabel: 'ScrapeConfigs'
  },
  opentelemetrycollectors: {
    category: 'checks',
    singular: 'OpenTelemetryCollector',
    pluralLabel: 'OpenTelemetryCollectors'
  },
  instrumentations: {
    category: 'checks',
    singular: 'Instrumentation',
    pluralLabel: 'Instrumentations'
  },

  // CustomResourceDefinitions
  customresourcedefinitions: {
    category: 'crd',
    singular: 'CustomResource',
    pluralLabel: 'Custom Resources',
    clusterScoped: true
  }
}

const K8S_GROUP_RESOURCE_SPECS: Record<string, K8sKindSpec> = {
  'argoproj.io/applications': {
    category: 'gitops',
    singular: 'Application',
    pluralLabel: 'Applications'
  },
  'postgresql.cnpg.io/clusters': {
    category: 'database',
    singular: 'PG Cluster',
    pluralLabel: 'PG Clusters'
  },
  'postgresql.cnpg.io/backups': {
    category: 'database',
    singular: 'PG Backup',
    pluralLabel: 'PG Backups'
  },
  'postgresql.cnpg.io/scheduledbackups': {
    category: 'database',
    singular: 'ScheduledBackup',
    pluralLabel: 'ScheduledBackups'
  },
  'postgresql.cnpg.io/poolers': {
    category: 'database',
    singular: 'Pooler',
    pluralLabel: 'Poolers'
  },
  'barmancloud.cnpg.io/objectstores': {
    category: 'database',
    singular: 'ObjectStore',
    pluralLabel: 'ObjectStores'
  },
  'cluster.x-k8s.io/clusters': {
    category: 'capacity',
    singular: 'Cluster',
    pluralLabel: 'Clusters'
  }
}
const K8S_SHORT_ALIASES: Record<string, string> = {
  po: 'pods',
  deploy: 'deployments',
  sts: 'statefulsets',
  ds: 'daemonsets',
  rs: 'replicasets',
  rc: 'replicationcontrollers',
  cj: 'cronjobs',
  hpa: 'horizontalpodautoscalers',
  horizontalpodautoscaler: 'horizontalpodautoscalers',
  vpa: 'verticalpodautoscalers',
  svc: 'services',
  ing: 'ingresses',
  ingclass: 'ingressclasses',
  ep: 'endpoints',
  netpol: 'networkpolicies',
  cm: 'configmaps',
  ns: 'namespaces',
  pdb: 'poddisruptionbudgets',
  poddisruptionbudget: 'poddisruptionbudgets',
  pc: 'priorityclasses',
  pvc: 'persistentvolumeclaims',
  persistentvolumeclaim: 'persistentvolumeclaims',
  pv: 'persistentvolumes',
  sc: 'storageclasses',
  no: 'nodes',
  sa: 'serviceaccounts',
  ev: 'events',
  crd: 'customresourcedefinitions',
  crds: 'customresourcedefinitions',
  customresourcedefinition: 'customresourcedefinitions',
  csr: 'certificatesigningrequests',
  mutatingwebhookconfiguration: 'mutatingwebhookconfigurations',
  validatingwebhookconfiguration: 'validatingwebhookconfigurations',
  validatingadmissionpolicy: 'validatingadmissionpolicies',
  validatingadmissionpolicybinding: 'validatingadmissionpolicybindings'
}
const K8S_SINGULAR_INDEX: Record<string, string> = (() => {
  const index: Record<string, string> = {}
  for (const [plural, spec] of Object.entries(K8S_PLURAL_SPECS)) {
    const singularKey = spec.singular.toLowerCase().replace(/\s+/g, '')
    if (!index[singularKey]) {
      index[singularKey] = plural
    }
    if (plural.endsWith('s') && !index[plural.slice(0, -1)]) {
      index[plural.slice(0, -1)] = plural
    }
  }
  return index
})()

function resolveResourceSpec(rawSlug: string, apiGroup?: string | null): K8sKindSpec | undefined {
  const slug = (rawSlug || '').trim().toLowerCase()
  if (!slug) return undefined
  const group = (apiGroup || '').trim().toLowerCase()

  const canonical =
    K8S_PLURAL_SPECS[slug]
      ? slug
      : K8S_SHORT_ALIASES[slug] || K8S_SINGULAR_INDEX[slug] || slug

  if (group) {
    const groupKey = `${group}/${canonical}`
    if (K8S_GROUP_RESOURCE_SPECS[groupKey]) {
      return K8S_GROUP_RESOURCE_SPECS[groupKey]
    }
    const rawGroupKey = `${group}/${slug}`
    if (K8S_GROUP_RESOURCE_SPECS[rawGroupKey]) {
      return K8S_GROUP_RESOURCE_SPECS[rawGroupKey]
    }
  }

  return K8S_PLURAL_SPECS[canonical]
}
function inferCategoryFromApiGroup(apiGroup?: string | null): ViewResourceCategory {
  const group = (apiGroup || '').trim().toLowerCase()
  if (!group) return 'crd'

  if (
    group === 'networking.k8s.io' ||
    group === 'discovery.k8s.io' ||
    group.includes('networking') ||
    group.includes('gateway') ||
    group.includes('istio.io') ||
    group.includes('traefik.') ||
    group.includes('cilium.io') ||
    group.includes('projectcalico.org') ||
    group.includes('projectcontour.io') ||
    group.includes('linkerd.io') ||
    group.includes('k8s.nginx.org') ||
    group === 'elbv2.k8s.aws' ||
    group === 'vpcresources.k8s.aws'
  ) {
    return 'network'
  }
  if (
    group === 'postgresql.cnpg.io' ||
    group === 'barmancloud.cnpg.io' ||
    group === 'acid.zalan.do'
  ) {
    return 'database'
  }
  if (
    group === 'argoproj.io' ||
    group.endsWith('.fluxcd.io')
  ) {
    return 'gitops'
  }
  if (
    group.startsWith('karpenter.') ||
    group === 'cluster.x-k8s.io' ||
    group.endsWith('.cluster.x-k8s.io') ||
    group === 'autoscaling.x-k8s.io'
  ) {
    return 'capacity'
  }
  if (
    group === 'storage.k8s.io' ||
    group === 'snapshot.storage.k8s.io' ||
    group === 'ceph.rook.io' ||
    group === 'velero.io'
  ) {
    return 'storage'
  }
  if (
    group === 'rbac.authorization.k8s.io' ||
    group.startsWith('security.')
  ) {
    return 'rbac'
  }
  if (
    group === 'cert-manager.io' ||
    group === 'acme.cert-manager.io' ||
    group === 'external-secrets.io' ||
    group === 'kyverno.io' ||
    group.endsWith('.kyverno.io') ||
    group === 'admissionregistration.k8s.io' ||
    group === 'policy' ||
    group === 'scheduling.k8s.io' ||
    group === 'coordination.k8s.io' ||
    group === 'resource.k8s.io' ||
    group === 'flowcontrol.apiserver.k8s.io'
  ) {
    return 'config'
  }
  if (
    group === 'apps' ||
    group === 'batch' ||
    group === 'autoscaling' ||
    group === 'keda.sh' ||
    group === 'flagger.app' ||
    group === 'ray.io' ||
    group === 'serving.kserve.io' ||
    group === 'serving.knative.dev' ||
    group === 'jobset.x-k8s.io' ||
    group === 'leaderworkerset.x-k8s.io'
  ) {
    return 'workloads'
  }
  if (
    group === 'monitoring.coreos.com' ||
    group === 'opentelemetry.io' ||
    group === 'aquasecurity.github.io'
  ) {
    return 'checks'
  }

  return 'crd'
}
const CNPG_SCREEN_LABELS: Record<string, string> = {
  overview: 'CloudNativePG',
  protection: 'CNPG Backups',
  declarations: 'CNPG-Deklarationen',
  pooling: 'CNPG Pooling',
  operator: 'CNPG Operator'
}

const CNPG_DETAIL_PLURALS: Record<string, { singular: string; clusterScoped?: boolean }> = {
  clusters: { singular: 'PG Cluster' },
  backups: { singular: 'PG Backup' },
  scheduledbackups: { singular: 'ScheduledBackup' },
  objectstores: { singular: 'ObjectStore' },
  databases: { singular: 'Database' },
  publications: { singular: 'Publication' },
  subscriptions: { singular: 'Subscription' },
  databaseroles: { singular: 'DatabaseRole' },
  poolers: { singular: 'Pooler' },
  imagecatalogs: { singular: 'ImageCatalog' },
  clusterimagecatalogs: { singular: 'ClusterImageCatalog', clusterScoped: true }
}
function safeDecode(part: string): string {
  try {
    return decodeURIComponent(part)
  } catch {
    return part
  }
}

function sanitizePageTitle(pageTitle?: string): string | undefined {
  if (!pageTitle) return undefined
  const clean = pageTitle.replace(/\s*[·|-]\s*Radar$/i, '').trim()
  if (!clean || /^radar$/i.test(clean)) return undefined
  return clean
}
function extractNamespaces(searchParams: URLSearchParams): string[] {
  const multi = searchParams.get('namespaces')
  if (multi) {
    return multi
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  }
  const single = searchParams.get('namespace')
  if (single && single.trim()) {
    return [single.trim()]
  }
  return []
}

function parseResourceQueryTarget(
  rawResource: string | null
): { namespace?: string; name?: string } {
  if (!rawResource) return {}
  const trimmed = rawResource.trim()
  if (!trimmed) return {}
  const slashIdx = trimmed.indexOf('/')
  if (slashIdx > 0 && slashIdx < trimmed.length - 1) {
    const ns = trimmed.slice(0, slashIdx)
    const name = trimmed.slice(slashIdx + 1)
    return {
      namespace: ns === '_' ? undefined : ns,
      name
    }
  }
  return { name: trimmed }
}

function parseAppQueryTarget(
  rawApp: string | null
): { namespace?: string; name?: string } {
  if (!rawApp) return {}
  const trimmed = rawApp.trim()
  if (!trimmed) return {}
  const parts = trimmed.split('/').filter(Boolean)
  if (parts.length === 1) {
    return { name: parts[0] }
  }
  if (parts.length === 2) {
    return {
      namespace: parts[0] === '_' ? undefined : parts[0],
      name: parts[1]
    }
  }
  // e.g. kind/namespace/name
  const ns = parts[parts.length - 2]
  return {
    namespace: ns === '_' ? undefined : ns,
    name: parts[parts.length - 1]
  }
}
function humanizeResourcePlural(slug: string): string {
  const clean = slug.replace(/[^a-zA-Z0-9-]/g, '')
  if (!clean) return 'Ressourcen'
  return clean
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

/**
 * Normalizes a full or relative Radar URL into a canonical, port-independent route path
 * (e.g. `/resources/deployments?namespaces=payments`).
 */
export function normalizeRadarRoutePath(rawUrlOrPath: string): string {
  const trimmed = (rawUrlOrPath || '').trim()
  if (!trimmed) return '/'

  try {
    const parsed =
      trimmed.startsWith('http://') || trimmed.startsWith('https://')
        ? new URL(trimmed)
        : new URL(trimmed.startsWith('/') ? trimmed : `/${trimmed}`, 'http://radar.local')
    const pathname = parsed.pathname.replace(/\/+$/, '') || '/'
    return `${pathname}${parsed.search}${parsed.hash}`
  } catch {
    return trimmed.startsWith('/') ? trimmed : `/${trimmed}`
  }
}

/**
 * Deterministically parses a Radar SPA route into a clean Kubernetes hierarchy
 * (Cluster → Namespace/Scope → Kind/Target) with zero API calls.
 */
export function parseRadarRoute(rawUrlOrPath: string, pageTitle?: string): ParsedRadarRoute {
  const routePath = normalizeRadarRoutePath(rawUrlOrPath)
  const parsed = new URL(routePath, 'http://radar.local')
  const segments = parsed.pathname
    .replace(/^\//, '')
    .split('/')
    .filter(Boolean)
    .map(safeDecode)

  const queryNamespaces = extractNamespaces(parsed.searchParams)
  const apiGroup = parsed.searchParams.get('apiGroup') || parsed.searchParams.get('group')
  const root = (segments[0] || '').toLowerCase()

  // 1. Overview / Home
  if (!root || root === 'home') {
    return {
      routePath,
      category: 'overview',
      kindName: 'Übersicht',
      namespaces: queryNamespaces,
      isClusterScoped: false
    }
  }

  // 2. Topology (/topology?mode=resources|traffic|fleet&namespaces=...)
  if (root === 'topology') {
    const mode = (parsed.searchParams.get('mode') || '').toLowerCase()
    const kindName =
      mode === 'traffic'
        ? 'Traffic-Topologie'
        : mode === 'fleet'
          ? 'Fleet-Topologie'
          : 'Topologie'
    return {
      routePath,
      category: 'topology',
      kindName,
      namespaces: queryNamespaces,
      isClusterScoped: false
    }
  }

  // 3. Fullscreen Workload route:
  //    - /workload/:kind/:namespace/:name
  //    - /workload/:kind/_/:name (cluster-scoped sentinel)
  //    - /workload/:kind/:name (2-segment cluster-scoped shorthand)
  if (root === 'workload') {
    const kindSlug = segments[1] || ''
    const hasNamespaceSegment = segments.length >= 4
    const isSentinelClusterScope = hasNamespaceSegment && segments[2] === '_'
    const nsSegment =
      hasNamespaceSegment && segments[2] && !isSentinelClusterScope ? segments[2] : undefined
    const targetName = hasNamespaceSegment
      ? segments.slice(3).join('/') || undefined
      : segments[2] || undefined
    const spec = resolveResourceSpec(kindSlug, apiGroup)
    const isClusterScoped = Boolean(
      spec?.clusterScoped || isSentinelClusterScope || (!hasNamespaceSegment && Boolean(targetName))
    )
    const namespaces = isClusterScoped
      ? []
      : nsSegment
        ? Array.from(new Set([nsSegment, ...queryNamespaces]))
        : queryNamespaces

    return {
      routePath,
      category: spec?.category ?? (apiGroup ? inferCategoryFromApiGroup(apiGroup) : 'workloads'),
      kindName: spec ? spec.singular : humanizeResourcePlural(kindSlug),
      targetName,
      namespaces,
      isClusterScoped
    }
  }

  // 4. Resources list or detail drawer: /resources/:plural?resource=ns/name&apiGroup=...&namespaces=...
  if (root === 'resources') {
    const pluralSlug = segments[1] || ''
    const focused = parseResourceQueryTarget(parsed.searchParams.get('resource'))
    const namespaces = focused.namespace
      ? Array.from(new Set([focused.namespace, ...queryNamespaces]))
      : queryNamespaces

    if (!pluralSlug) {
      return {
        routePath,
        category: 'crd',
        kindName: 'Ressourcen',
        namespaces,
        isClusterScoped: false
      }
    }

    const spec = resolveResourceSpec(pluralSlug, apiGroup)
    if (spec) {
      return {
        routePath,
        category: spec.category,
        kindName: focused.name ? spec.singular : spec.pluralLabel,
        targetName: focused.name,
        namespaces: spec.clusterScoped ? [] : namespaces,
        isClusterScoped: Boolean(spec.clusterScoped)
      }
    }

    const cleanPageTitle = sanitizePageTitle(pageTitle)
    return {
      routePath,
      category: inferCategoryFromApiGroup(apiGroup),
      kindName: cleanPageTitle || humanizeResourcePlural(pluralSlug),
      targetName: focused.name,
      namespaces,
      isClusterScoped: false
    }
  }

  // 5. Helm (/helm or /helm/compare)
  if (root === 'helm') {
    const release = parseResourceQueryTarget(
      parsed.searchParams.get('release') || parsed.searchParams.get('resource')
    )
    const isCompare = (segments[1] || '').toLowerCase() === 'compare'
    return {
      routePath,
      category: 'helm',
      kindName: isCompare ? 'Helm-Vergleich' : release.name ? 'Helm Release' : 'Helm Releases',
      targetName: release.name,
      namespaces: release.namespace
        ? Array.from(new Set([release.namespace, ...queryNamespaces]))
        : queryNamespaces,
      isClusterScoped: false
    }
  }

  // 6. GitOps (/gitops or /gitops/detail/:kind/:ns/:name)
  if (root === 'gitops') {
    const isDetail = (segments[1] || '').toLowerCase() === 'detail'
    const detailKind = isDetail ? segments[2] : undefined
    const isSentinelCluster = isDetail && segments[3] === '_'
    const detailNs = isDetail && segments[3] && !isSentinelCluster ? segments[3] : undefined
    const detailName = isDetail ? segments.slice(4).join('/') || undefined : undefined
    const kindSpec = detailKind ? resolveResourceSpec(detailKind) : undefined
    return {
      routePath,
      category: 'gitops',
      kindName: detailName && kindSpec ? kindSpec.singular : 'GitOps',
      targetName: detailName,
      namespaces: isSentinelCluster
        ? []
        : detailNs
          ? Array.from(new Set([detailNs, ...queryNamespaces]))
          : queryNamespaces,
      isClusterScoped: isSentinelCluster
    }
  }

  // 7. Applications (/applications?app=ns/name)
  if (root === 'applications') {
    const appTarget = parseAppQueryTarget(parsed.searchParams.get('app'))
    return {
      routePath,
      category: 'applications',
      kindName: appTarget.name ? 'Applikation' : 'Applikationen',
      targetName: appTarget.name,
      namespaces: appTarget.namespace
        ? Array.from(new Set([appTarget.namespace, ...queryNamespaces]))
        : queryNamespaces,
      isClusterScoped: false
    }
  }

  // 8. Issues / Warnings (/issues or /issues?kind=Ingress&resource=edge/web)
  if (root === 'issues') {
    const focused = parseResourceQueryTarget(parsed.searchParams.get('resource'))
    const issueKind = parsed.searchParams.get('kind')
    const spec = issueKind ? resolveResourceSpec(issueKind, apiGroup) : undefined
    const isClusterScoped = Boolean(focused.name && !focused.namespace && spec?.clusterScoped)
    return {
      routePath,
      category: 'issues',
      kindName: 'Probleme',
      targetName: focused.name,
      namespaces: isClusterScoped
        ? []
        : focused.namespace
          ? Array.from(new Set([focused.namespace, ...queryNamespaces]))
          : queryNamespaces,
      isClusterScoped
    }
  }

  // 9. Event Timeline
  if (root === 'timeline') {
    return {
      routePath,
      category: 'timeline',
      kindName: 'Events',
      namespaces: queryNamespaces,
      isClusterScoped: false
    }
  }

  // 10. Live Service Traffic
  if (root === 'traffic') {
    return {
      routePath,
      category: 'traffic',
      kindName: 'Service-Traffic',
      namespaces: queryNamespaces,
      isClusterScoped: false
    }
  }

  // 11. Cost (/cost or /cost/rightsizing)
  if (root === 'cost') {
    const isRightsizing = (segments[1] || '').toLowerCase() === 'rightsizing'
    return {
      routePath,
      category: 'cost',
      kindName: isRightsizing ? 'Rightsizing' : 'Kosten',
      namespaces: isRightsizing ? queryNamespaces : [],
      isClusterScoped: !isRightsizing
    }
  }

  // 12. Capacity (/capacity, /capacity/demand, /capacity/activity, /capacity/pools/:poolName/...)
  if (root === 'capacity') {
    const sub = (segments[1] || '').toLowerCase()
    if (sub === 'pools' && segments[2]) {
      return {
        routePath,
        category: 'capacity',
        kindName: 'NodePool',
        targetName: segments[2],
        namespaces: [],
        isClusterScoped: true
      }
    }
    const kindName =
      sub === 'demand'
        ? 'Kapazitätsbedarf'
        : sub === 'activity'
          ? 'Kapazitätsaktivität'
          : 'Kapazität'
    return {
      routePath,
      category: 'capacity',
      kindName,
      namespaces: [],
      isClusterScoped: true
    }
  }

  // 13. CloudNativePG Workspace (/cnpg, /cnpg/:screen, /cnpg/:plural/:ns/:name)
  if (root === 'cnpg') {
    const sub = (segments[1] || '').toLowerCase()
    const detailSpec = CNPG_DETAIL_PLURALS[sub]
    if (detailSpec && segments[2] && segments[3]) {
      const isCluster = Boolean(detailSpec.clusterScoped || segments[2] === '_')
      const ns = isCluster ? undefined : segments[2]
      const targetName = segments.slice(3).join('/')
      return {
        routePath,
        category: 'database',
        kindName: detailSpec.singular,
        targetName,
        namespaces: isCluster
          ? []
          : ns
            ? Array.from(new Set([ns, ...queryNamespaces]))
            : queryNamespaces,
        isClusterScoped: isCluster
      }
    }
    return {
      routePath,
      category: 'database',
      kindName: CNPG_SCREEN_LABELS[sub] || CNPG_SCREEN_LABELS.overview,
      namespaces: queryNamespaces,
      isClusterScoped: false
    }
  }
  // 12. Cluster Checks / Audit / Upgrade readiness
  if (root === 'checks' || root === 'audit') {
    const isUpgrade = (segments[1] || '').toLowerCase() === 'upgrade'
    return {
      routePath,
      category: 'checks',
      kindName: isUpgrade ? 'Upgrade-Prüfung' : 'Cluster-Checks',
      namespaces: isUpgrade ? [] : queryNamespaces,
      isClusterScoped: isUpgrade
    }
  }

  // 15. Resource Compare (/compare?kind=deployments&a=ns/one&b=ns/two&apiGroup=...)
  if (root === 'compare') {
    const compareKind = parsed.searchParams.get('kind')
    const spec = compareKind ? resolveResourceSpec(compareKind, apiGroup) : undefined
    const aTarget = parseResourceQueryTarget(parsed.searchParams.get('a'))
    const bTarget = parseResourceQueryTarget(parsed.searchParams.get('b'))
    const targetName =
      aTarget.name && bTarget.name
        ? `${aTarget.name} ↔ ${bTarget.name}`
        : aTarget.name || bTarget.name
    const namespaces = Array.from(
      new Set(
        [aTarget.namespace, bTarget.namespace, ...queryNamespaces].filter(
          (ns): ns is string => Boolean(ns)
        )
      )
    )
    return {
      routePath,
      category: 'compare',
      kindName: spec ? spec.singular : 'Vergleich',
      targetName,
      namespaces: spec?.clusterScoped ? [] : namespaces,
      isClusterScoped: Boolean(spec?.clusterScoped)
    }
  }
  // 16. Investigations (/investigations or /investigations/:runId)
  if (root === 'investigations') {
    const runId = segments[1] || undefined
    return {
      routePath,
      category: 'investigations',
      kindName: runId ? 'Untersuchung' : 'Untersuchungen',
      targetName: runId,
      namespaces: queryNamespaces,
      isClusterScoped: false
    }
  }
  // Fallback for unknown workspace extensions
  const cleanPageTitle = sanitizePageTitle(pageTitle)
  return {
    routePath,
    category: 'crd',
    kindName: cleanPageTitle || humanizeResourcePlural(root),
    namespaces: queryNamespaces,
    isClusterScoped: false
  }
}

const MOUNT_ONLY_RESOURCE_PARAMS = [
  'search',
  'regex',
  'filters',
  'problems',
  'showInactive',
  'labels',
  'ownerKind',
  'ownerName',
  'tab'
] as const

const MOUNT_ONLY_TOPOLOGY_PARAMS = ['mode', 'group'] as const
const MOUNT_ONLY_TIMELINE_PARAMS = ['view', 'filter', 'time'] as const

function hasDifferingParams(
  a: URLSearchParams,
  b: URLSearchParams,
  keys: readonly string[]
): boolean {
  return keys.some((key) => (a.get(key) || '') !== (b.get(key) || ''))
}

/**
 * Determines whether navigating between two Radar routes requires a clean `loadURL` instead of
 * in-place `history.pushState` + `PopStateEvent`.
 *
 * Several Radar views read specific URL query parameters only on component mount (e.g. topology
 * `mode`/`group`, resource table `search`/`filters`/`labels`/`tab`, and timeline `view`/`filter`/
 * `time`). Navigating between two routes inside the same mounted view with differing mount-only
 * params requires a clean load so Radar initializes the exact saved state instead of overwriting
 * the URL with stale React state.
 */
export function needsHardReloadForNavigation(
  currentRoutePath: string,
  targetRoutePath: string
): boolean {
  const from = new URL(normalizeRadarRoutePath(currentRoutePath), 'http://radar.local')
  const to = new URL(normalizeRadarRoutePath(targetRoutePath), 'http://radar.local')

  const fromRoot = (from.pathname.replace(/^\//, '').split('/')[0] || '').toLowerCase()
  const toRoot = (to.pathname.replace(/^\//, '').split('/')[0] || '').toLowerCase()

  if (toRoot === 'topology') {
    // Topology mode/grouping live in Radar's root App state (only initialized on full page mount)
    if (
      to.searchParams.has('mode') ||
      to.searchParams.has('group') ||
      (fromRoot === 'topology' &&
        hasDifferingParams(from.searchParams, to.searchParams, MOUNT_ONLY_TOPOLOGY_PARAMS))
    ) {
      return true
    }
  }

  if (toRoot === 'resources' && fromRoot === 'resources') {
    return hasDifferingParams(from.searchParams, to.searchParams, MOUNT_ONLY_RESOURCE_PARAMS)
  }

  if (toRoot === 'timeline' && fromRoot === 'timeline') {
    return hasDifferingParams(from.searchParams, to.searchParams, MOUNT_ONLY_TIMELINE_PARAMS)
  }

  return false
}
export function deriveClusterDisplayName(
  contextName: string,
  contexts: ContextSummary[]
): { clusterLabel: string; isTeleport: boolean; defaultNamespace?: string } {
  const summary = contexts.find((c) => c.name === contextName)
  if (!summary) {
    return {
      clusterLabel: contextName || 'No cluster',
      isTeleport: false
    }
  }

  const kubeCluster = summary.teleport.kubeCluster?.trim()
  const clusterLabel = kubeCluster || summary.name
  return {
    clusterLabel,
    isTeleport: summary.teleport.isTeleport,
    defaultNamespace: summary.namespace
  }
}

export function buildWorkspaceViewRef(params: {
  id: string
  context: string
  contexts: ContextSummary[]
  rawUrlOrPath: string
  pageTitle?: string
  customTitle?: string
  createdAt?: number
}): WorkspaceViewRef {
  const parsed = parseRadarRoute(params.rawUrlOrPath, params.pageTitle)
  const clusterMeta = deriveClusterDisplayName(params.context, params.contexts)

  return {
    id: params.id,
    context: params.context,
    clusterLabel: clusterMeta.clusterLabel,
    isTeleport: clusterMeta.isTeleport,
    routePath: parsed.routePath,
    category: parsed.category,
    kindName: parsed.kindName,
    targetName: parsed.targetName,
    namespaces: parsed.namespaces,
    isClusterScoped: parsed.isClusterScoped,
    customTitle: params.customTitle,
    createdAt: params.createdAt ?? Date.now()
  }
}

export function getViewPrimaryLabel(view: WorkspaceViewRef, locale: AppLocale = 'en'): string {
  if (view.customTitle && view.customTitle.trim()) {
    return view.customTitle.trim()
  }
  if (view.targetName) {
    return view.targetName
  }
  return localizeKindName(view.kindName, locale)
}

export function isSameWorkspaceDestination(
  a: Pick<WorkspaceViewRef, 'context' | 'routePath'> | null | undefined,
  b: Pick<WorkspaceViewRef, 'context' | 'routePath'> | null | undefined
): boolean {
  if (!a || !b) return false
  return (
    a.context === b.context &&
    normalizeRadarRoutePath(a.routePath) === normalizeRadarRoutePath(b.routePath)
  )
}
