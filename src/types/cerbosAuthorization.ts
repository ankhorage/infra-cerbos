/** Describe the verified principal a trusted host may map into a Cerbos request. */
export interface CerbosVerifiedCaller {
  readonly id: string;
  readonly roles?: readonly string[];
  readonly attributes?: Readonly<Record<string, unknown>>;
}

/** Describe the trusted server-side scope attached to one broker invocation. */
export interface TrustedExternalBrokerScope {
  readonly appId: string;
  readonly projectId: string;
  readonly environment: string;
}

/** Describe the only caller-controlled identity fields accepted by the API broker. */
export interface TrustedExternalBrokerOperation {
  readonly apiId: string;
  readonly endpointId: string;
  readonly operationId: string;
}

/** Describe the broker input shape consumed without coupling to the API package. */
export interface TrustedExternalBrokerAuthorizationInput {
  readonly context: {
    readonly caller: unknown;
    readonly scope: TrustedExternalBrokerScope;
  };
  readonly request: TrustedExternalBrokerOperation;
}

/** Describe the Cerbos principal supplied to the host-selected PDP transport. */
export interface CerbosPrincipal {
  readonly id: string;
  readonly roles: readonly string[];
  readonly attr: Readonly<Record<string, unknown>>;
}

/** Describe the deterministic resource used for one trusted external operation decision. */
export interface CerbosResource {
  readonly kind: 'trusted_external_api_operation';
  readonly id: string;
  readonly attr: Readonly<Record<string, string>>;
}

/** Describe the portable Cerbos decision request sent through the host-owned transport. */
export interface CerbosDecisionRequest {
  readonly principal: CerbosPrincipal;
  readonly resource: CerbosResource;
  readonly actions: readonly ['execute'];
}

/** Describe one normalized Cerbos PDP decision result. */
export interface CerbosDecisionResult {
  readonly action: string;
  readonly effect: 'allow' | 'deny';
}

/** Describe the normalized response returned by a host-owned Cerbos PDP transport. */
export interface CerbosDecisionResponse {
  readonly results: readonly CerbosDecisionResult[];
}

/** Translate the host's already-authenticated caller into a verified Cerbos principal. */
export type ResolveVerifiedCerbosCaller = (caller: unknown) => CerbosVerifiedCaller | undefined;

/** Invoke a host-configured Cerbos PDP without exposing its configuration to generated code. */
export type CerbosDecisionTransport = (
  request: CerbosDecisionRequest,
) => CerbosDecisionResponse | Promise<CerbosDecisionResponse>;

/** Configure the server-only authorization port supplied to the trusted API broker. */
export interface CreateTrustedExternalBrokerCerbosAuthorizerOptions {
  readonly resolveVerifiedCaller: ResolveVerifiedCerbosCaller;
  readonly decideAsync: CerbosDecisionTransport;
}

/** Describe the fail-closed authorization port directly assignable to the API broker. */
export interface TrustedExternalBrokerCerbosAuthorizer {
  authorizeAsync(input: TrustedExternalBrokerAuthorizationInput): Promise<boolean>;
}
