import { describe, expect, it } from 'vitest'
import {
  buildWorkspaceViewRef,
  getViewPrimaryLabel,
  isSameWorkspaceDestination,
  needsHardReloadForNavigation,
  normalizeRadarRoutePath,
  parseRadarRoute
} from './radar-route'
import type { ContextSummary } from './types'

const SAMPLE_CONTEXTS: ContextSummary[] = [
  {
    name: 'teleport.example.com-prod-eu',
    cluster: 'teleport.example.com',
    namespace: 'default',
    teleport: {
      isTeleport: true,
      proxyAddr: 'teleport.example.com:443',
      teleportCluster: 'teleport.example.com',
      kubeCluster: 'prod-eu'
    }
  },
  {
    name: 'kind-local-dev',
    cluster: 'kind-local-dev',
    teleport: {
      isTeleport: false
    }
  }
]

describe('radar-route hierarchy parser & view builder', () => {
  it('strips ephemeral loopback origins so saved routes remain portable across restarts', () => {
    expect(
      normalizeRadarRoutePath('http://127.0.0.1:54129/resources/deployments/?namespaces=payments')
    ).toBe('/resources/deployments?namespaces=payments')
    expect(normalizeRadarRoutePath('')).toBe('/')
  })

  it('parses overview and topology routes across resources, traffic, and fleet modes', () => {
    const home = parseRadarRoute('/')
    expect(home.category).toBe('overview')
    expect(home.kindName).toBe('Übersicht')
    expect(home.namespaces).toEqual([])
    expect(home.isClusterScoped).toBe(false)

    const topo = parseRadarRoute('/topology?namespaces=payments,checkout&mode=traffic')
    expect(topo.category).toBe('topology')
    expect(topo.kindName).toBe('Traffic-Topologie')
    expect(topo.namespaces).toEqual(['payments', 'checkout'])

    const fleet = parseRadarRoute('/topology?mode=fleet')
    expect(fleet.category).toBe('topology')
    expect(fleet.kindName).toBe('Fleet-Topologie')
  })

  it('parses resource lists and focused resource drawers cleanly across core categories', () => {
    const deployList = parseRadarRoute('/resources/deployments?namespaces=payments')
    expect(deployList.category).toBe('workloads')
    expect(deployList.kindName).toBe('Deployments')
    expect(deployList.targetName).toBeUndefined()
    expect(deployList.namespaces).toEqual(['payments'])

    const podDetail = parseRadarRoute(
      '/resources/pods?resource=payments/checkout-7f9b8c&namespaces=payments'
    )
    expect(podDetail.category).toBe('pods')
    expect(podDetail.kindName).toBe('Pod')
    expect(podDetail.targetName).toBe('checkout-7f9b8c')
    expect(podDetail.namespaces).toEqual(['payments'])
  })

  it('supports networking resources including Ingress, IngressClass, Gateway API, and service mesh CRDs', () => {
    const ingList = parseRadarRoute('/resources/ingresses?namespaces=edge')
    expect(ingList.category).toBe('network')
    expect(ingList.kindName).toBe('Ingresses')
    expect(ingList.namespaces).toEqual(['edge'])
    expect(ingList.isClusterScoped).toBe(false)

    const ingDetail = parseRadarRoute('/resources/ingresses?resource=edge/public-api&namespaces=edge')
    expect(ingDetail.category).toBe('network')
    expect(ingDetail.kindName).toBe('Ingress')
    expect(ingDetail.targetName).toBe('public-api')
    expect(ingDetail.namespaces).toEqual(['edge'])

    const ingClass = parseRadarRoute('/resources/ingressclasses?resource=nginx')
    expect(ingClass.category).toBe('network')
    expect(ingClass.kindName).toBe('IngressClass')
    expect(ingClass.targetName).toBe('nginx')
    expect(ingClass.namespaces).toEqual([])
    expect(ingClass.isClusterScoped).toBe(true)

    const grpcRoute = parseRadarRoute(
      '/resources/grpcroutes?apiGroup=gateway.networking.k8s.io&namespaces=mesh'
    )
    expect(grpcRoute.category).toBe('network')
    expect(grpcRoute.kindName).toBe('GRPCRoutes')

    const istioVs = parseRadarRoute(
      '/resources/virtualservices?apiGroup=networking.istio.io&resource=shop/reviews'
    )
    expect(istioVs.category).toBe('network')
    expect(istioVs.kindName).toBe('VirtualService')
    expect(istioVs.targetName).toBe('reviews')
    expect(istioVs.namespaces).toEqual(['shop'])

    const traefikRoute = parseRadarRoute(
      '/resources/ingressroutes?apiGroup=traefik.io&namespaces=ingress'
    )
    expect(traefikRoute.category).toBe('network')
    expect(traefikRoute.kindName).toBe('IngressRoutes')
  })
  it('supports built-in config, admission, storage, rbac, and cluster resources with accurate scope', () => {
    const priority = parseRadarRoute('/resources/priorityclasses?namespaces=default')
    expect(priority.category).toBe('config')
    expect(priority.kindName).toBe('PriorityClasses')
    expect(priority.isClusterScoped).toBe(true)
    expect(priority.namespaces).toEqual([])

    const webhook = parseRadarRoute('/resources/validatingwebhookconfigurations')
    expect(webhook.category).toBe('config')
    expect(webhook.kindName).toBe('ValidatingWebhooks')
    expect(webhook.isClusterScoped).toBe(true)

    const lease = parseRadarRoute('/resources/leases?namespaces=kube-system')
    expect(lease.category).toBe('config')
    expect(lease.kindName).toBe('Leases')
    expect(lease.isClusterScoped).toBe(false)

    const snapshot = parseRadarRoute('/resources/volumesnapshots?namespaces=data')
    expect(snapshot.category).toBe('storage')
    expect(snapshot.kindName).toBe('VolumeSnapshots')

    const csiDriver = parseRadarRoute('/resources/csidrivers')
    expect(csiDriver.category).toBe('storage')
    expect(csiDriver.isClusterScoped).toBe(true)

    const rollout = parseRadarRoute('/resources/rollouts?apiGroup=argoproj.io&resource=prod/api')
    expect(rollout.category).toBe('workloads')
    expect(rollout.kindName).toBe('Rollout')
    expect(rollout.targetName).toBe('api')

    const clusterRole = parseRadarRoute('/resources/clusterroles?resource=cluster-admin')
    expect(clusterRole.category).toBe('rbac')
    expect(clusterRole.kindName).toBe('ClusterRole')
    expect(clusterRole.isClusterScoped).toBe(true)
    expect(clusterRole.namespaces).toEqual([])
  })
  it('parses fullscreen workload routes in plural, singular, and 2-segment cluster-scoped forms', () => {
    const workload = parseRadarRoute('/workload/deployments/payments/checkout-api?tab=logs')
    expect(workload.category).toBe('workloads')
    expect(workload.kindName).toBe('Deployment')
    expect(workload.targetName).toBe('checkout-api')
    expect(workload.namespaces).toEqual(['payments'])
    expect(workload.isClusterScoped).toBe(false)

    const singularIngress = parseRadarRoute('/workload/Ingress/edge/public-gateway')
    expect(singularIngress.category).toBe('network')
    expect(singularIngress.kindName).toBe('Ingress')
    expect(singularIngress.targetName).toBe('public-gateway')
    expect(singularIngress.namespaces).toEqual(['edge'])

    const nodeWorkload = parseRadarRoute('/workload/nodes/_/worker-node-01')
    expect(nodeWorkload.category).toBe('nodes')
    expect(nodeWorkload.kindName).toBe('Node')
    expect(nodeWorkload.targetName).toBe('worker-node-01')
    expect(nodeWorkload.namespaces).toEqual([])
    expect(nodeWorkload.isClusterScoped).toBe(true)

    const twoSegmentNode = parseRadarRoute('/workload/Node/worker-node-02')
    expect(twoSegmentNode.category).toBe('nodes')
    expect(twoSegmentNode.kindName).toBe('Node')
    expect(twoSegmentNode.targetName).toBe('worker-node-02')
    expect(twoSegmentNode.namespaces).toEqual([])
    expect(twoSegmentNode.isClusterScoped).toBe(true)
  })

  it('parses helm, gitops, applications, issues, cost, capacity, cnpg, compare, and investigations routes', () => {
    const helm = parseRadarRoute('/helm?release=monitoring/kube-prometheus')
    expect(helm.category).toBe('helm')
    expect(helm.kindName).toBe('Helm Release')
    expect(helm.targetName).toBe('kube-prometheus')
    expect(helm.namespaces).toEqual(['monitoring'])

    const helmCompare = parseRadarRoute('/helm/compare?release=monitoring/kube-prometheus&revision1=1&revision2=2')
    expect(helmCompare.category).toBe('helm')
    expect(helmCompare.kindName).toBe('Helm-Vergleich')
    expect(helmCompare.targetName).toBe('kube-prometheus')
    expect(helmCompare.namespaces).toEqual(['monitoring'])

    const gitops = parseRadarRoute('/gitops/detail/applications/argocd/billing-stack')
    expect(gitops.category).toBe('gitops')
    expect(gitops.kindName).toBe('GitOps')
    expect(gitops.targetName).toBe('billing-stack')
    expect(gitops.namespaces).toEqual(['argocd'])

    const gitopsCluster = parseRadarRoute('/gitops/detail/kustomizations/_/flux-system')
    expect(gitopsCluster.category).toBe('gitops')
    expect(gitopsCluster.kindName).toBe('Kustomization')
    expect(gitopsCluster.targetName).toBe('flux-system')
    expect(gitopsCluster.isClusterScoped).toBe(true)

    const focusedIssue = parseRadarRoute(
      '/issues?kind=Ingress&apiGroup=networking.k8s.io&resource=edge/broken-ing'
    )
    expect(focusedIssue.category).toBe('issues')
    expect(focusedIssue.kindName).toBe('Probleme')
    expect(focusedIssue.targetName).toBe('broken-ing')
    expect(focusedIssue.namespaces).toEqual(['edge'])

    const rightsizing = parseRadarRoute('/cost/rightsizing?namespaces=payments')
    expect(rightsizing.category).toBe('cost')
    expect(rightsizing.kindName).toBe('Rightsizing')
    expect(rightsizing.isClusterScoped).toBe(false)
    expect(rightsizing.namespaces).toEqual(['payments'])

    const capacity = parseRadarRoute('/capacity/pools/general-purpose/members')
    expect(capacity.category).toBe('capacity')
    expect(capacity.kindName).toBe('NodePool')
    expect(capacity.targetName).toBe('general-purpose')
    expect(capacity.isClusterScoped).toBe(true)
    expect(capacity.namespaces).toEqual([])

    const capacityDemand = parseRadarRoute('/capacity/demand')
    expect(capacityDemand.category).toBe('capacity')
    expect(capacityDemand.kindName).toBe('Kapazitätsbedarf')
    expect(capacityDemand.isClusterScoped).toBe(true)

    const cnpgScreen = parseRadarRoute('/cnpg/protection?namespaces=db')
    expect(cnpgScreen.category).toBe('database')
    expect(cnpgScreen.kindName).toBe('CNPG Backups')
    expect(cnpgScreen.namespaces).toEqual(['db'])

    const cnpgDetail = parseRadarRoute('/cnpg/clusters/db/orders-pg')
    expect(cnpgDetail.category).toBe('database')
    expect(cnpgDetail.kindName).toBe('PG Cluster')
    expect(cnpgDetail.targetName).toBe('orders-pg')
    expect(cnpgDetail.namespaces).toEqual(['db'])

    const compare = parseRadarRoute('/compare?kind=ingresses&a=edge/ing-v1&b=edge/ing-v2')
    expect(compare.category).toBe('compare')
    expect(compare.kindName).toBe('Ingress')
    expect(compare.targetName).toBe('ing-v1 ↔ ing-v2')
    expect(compare.namespaces).toEqual(['edge'])

    const investigation = parseRadarRoute('/investigations/run-42')
    expect(investigation.category).toBe('investigations')
    expect(investigation.kindName).toBe('Untersuchung')
    expect(investigation.targetName).toBe('run-42')
  })

  it('disambiguates shared resource names by apiGroup and handles custom CRDs without bare Radar titles', () => {
    const cnpgClusters = parseRadarRoute('/resources/clusters?apiGroup=postgresql.cnpg.io&namespaces=db')
    expect(cnpgClusters.category).toBe('database')
    expect(cnpgClusters.kindName).toBe('PG Clusters')

    const capiClusters = parseRadarRoute('/resources/clusters?apiGroup=cluster.x-k8s.io')
    expect(capiClusters.category).toBe('capacity')
    expect(capiClusters.kindName).toBe('Clusters')

    const cert = parseRadarRoute('/resources/certificates?apiGroup=cert-manager.io', 'Certificates · Radar')
    expect(cert.category).toBe('config')
    expect(cert.kindName).toBe('Certificates')

    const customCrd = parseRadarRoute('/resources/widgets?apiGroup=acme.example.com', 'Widgets · Radar')
    expect(customCrd.category).toBe('crd')
    expect(customCrd.kindName).toBe('Widgets')

    const customCrdBareTitle = parseRadarRoute('/resources/my-widgets?apiGroup=acme.example.com', 'Radar')
    expect(customCrdBareTitle.category).toBe('crd')
    expect(customCrdBareTitle.kindName).toBe('My Widgets')

    const unknownNetCrd = parseRadarRoute('/resources/customroutes?apiGroup=custom.networking.example.io')
    expect(unknownNetCrd.category).toBe('network')
    expect(unknownNetCrd.kindName).toBe('Customroutes')
  })
  it('detects when navigation needs a clean loadURL vs in-place pushState', () => {
    expect(needsHardReloadForNavigation('/resources/pods', '/resources/ingresses')).toBe(false)
    expect(
      needsHardReloadForNavigation('/resources/ingresses', '/resources/ingresses?resource=edge/web')
    ).toBe(false)
    expect(needsHardReloadForNavigation('/', '/topology')).toBe(false)
    expect(needsHardReloadForNavigation('/resources/pods', '/topology?mode=traffic')).toBe(true)
    expect(needsHardReloadForNavigation('/topology?mode=traffic', '/topology')).toBe(true)
    expect(
      needsHardReloadForNavigation('/resources/pods', '/resources/ingresses?search=api&filters=status:ready')
    ).toBe(true)
    expect(
      needsHardReloadForNavigation('/timeline?view=list', '/timeline?view=swimlane&time=1h')
    ).toBe(true)
    expect(needsHardReloadForNavigation('/home', '/timeline?view=swimlane')).toBe(false)
  })
  it('builds WorkspaceViewRef with Teleport cluster display names and compares destinations', () => {
    const view = buildWorkspaceViewRef({
      id: 'v1',
      context: 'teleport.example.com-prod-eu',
      contexts: SAMPLE_CONTEXTS,
      rawUrlOrPath: 'http://127.0.0.1:61234/resources/services?namespaces=edge'
    })

    expect(view.clusterLabel).toBe('prod-eu')
    expect(view.isTeleport).toBe(true)
    expect(view.kindName).toBe('Services')
    expect(getViewPrimaryLabel(view)).toBe('Services')

    expect(
      isSameWorkspaceDestination(view, {
        context: 'teleport.example.com-prod-eu',
        routePath: '/resources/services?namespaces=edge'
      })
    ).toBe(true)

    expect(
      isSameWorkspaceDestination(view, {
        context: 'kind-local-dev',
        routePath: '/resources/services?namespaces=edge'
      })
    ).toBe(false)
  })
})
