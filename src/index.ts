/** Public Cerbos authorization adapter package boundary. */
export { infraAdapterDescriptor } from './constants/infra.js';
export { createCerbosHttpDecisionTransport } from './features/authorization-infrastructure/composition/createCerbosHttpDecisionTransport.js';
export { createInfraAdapter } from './features/authorization-infrastructure/composition/createInfraAdapter.js';
export { createTrustedExternalBrokerCerbosAuthorizer } from './features/authorization-infrastructure/composition/createTrustedExternalBrokerCerbosAuthorizer.js';
export type {
  CerbosDecisionRequest,
  CerbosDecisionResponse,
  CerbosDecisionResult,
  CerbosDecisionTransport,
  CerbosHttpFetch,
  CerbosPrincipal,
  CerbosResource,
  CerbosVerifiedCaller,
  CreateCerbosHttpDecisionTransportOptions,
  CreateTrustedExternalBrokerCerbosAuthorizerOptions,
  ResolveVerifiedCerbosCaller,
  TrustedExternalBrokerAuthorizationInput,
  TrustedExternalBrokerCerbosAuthorizer,
  TrustedExternalBrokerOperation,
  TrustedExternalBrokerScope,
} from './types/cerbosAuthorization.js';
