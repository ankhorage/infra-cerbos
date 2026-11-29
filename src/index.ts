/** Public Cerbos authorization adapter package boundary. */
export { infraAdapterDescriptor } from './constants/infra.js';
export { createInfraAdapter } from './features/authorization-infrastructure/composition/createInfraAdapter.js';
export { createTrustedExternalBrokerCerbosAuthorizer } from './features/authorization-infrastructure/composition/createTrustedExternalBrokerCerbosAuthorizer.js';
export type {
  CerbosDecisionRequest,
  CerbosDecisionResponse,
  CerbosDecisionResult,
  CerbosDecisionTransport,
  CerbosPrincipal,
  CerbosResource,
  CerbosVerifiedCaller,
  CreateTrustedExternalBrokerCerbosAuthorizerOptions,
  ResolveVerifiedCerbosCaller,
  TrustedExternalBrokerAuthorizationInput,
  TrustedExternalBrokerCerbosAuthorizer,
  TrustedExternalBrokerOperation,
  TrustedExternalBrokerScope,
} from './types/cerbosAuthorization.js';
