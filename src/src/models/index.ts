/* tslint:disable */
/* eslint-disable */
/**
 * 
 * @export
 * @interface AddAppServiceVolumeInput
 */
export interface AddAppServiceVolumeInput {
    /**
     * 
     * @type {string}
     * @memberof AddAppServiceVolumeInput
     */
    name: string;
    /**
     * 
     * @type {number}
     * @memberof AddAppServiceVolumeInput
     */
    size?: number | null;
    /**
     * 
     * @type {string}
     * @memberof AddAppServiceVolumeInput
     */
    storageClassName?: string | null;
}
/**
 * 
 * @export
 * @interface AgentChat
 */
export interface AgentChat {
    /**
     * 
     * @type {number}
     * @memberof AgentChat
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AgentChat
     */
    orgId: number;
    /**
     * 
     * @type {string}
     * @memberof AgentChat
     */
    title: string;
    /**
     * idle takes a message; running is the agent working; waiting is a call that waits for approval or an answer.
     * @type {string}
     * @memberof AgentChat
     */
    status: AgentChatStatusEnum;
    /**
     * Why the last run stopped without an answer, or empty.
     * @type {string}
     * @memberof AgentChat
     */
    error: string;
    /**
     * 
     * @type {AgentChatApprovalMode}
     * @memberof AgentChat
     */
    approvalMode: AgentChatApprovalMode;
    /**
     * Tokens in the chat's context after the newest reply.
     * @type {number}
     * @memberof AgentChat
     */
    contextTokens: number;
    /**
     * Context size at which the agent summarizes the chat to continue it.
     * @type {number}
     * @memberof AgentChat
     */
    contextLimit: number;
    /**
     * 
     * @type {string}
     * @memberof AgentChat
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AgentChat
     */
    updatedAt: string;
}


/**
 * @export
 */
export const AgentChatStatusEnum = {
    Idle: 'idle',
    Running: 'running',
    Waiting: 'waiting'
} as const;
export type AgentChatStatusEnum = typeof AgentChatStatusEnum[keyof typeof AgentChatStatusEnum];

/**
 * 
 * @export
 * @interface AgentChatAnswerRequest
 */
export interface AgentChatAnswerRequest {
    /**
     * The ask_user message that waits for an answer.
     * @type {number}
     * @memberof AgentChatAnswerRequest
     */
    messageId: number;
    /**
     * 
     * @type {Array<string>}
     * @memberof AgentChatAnswerRequest
     */
    answers: Array<string>;
}

/**
 * Whether the chat's tool calls that change something wait for approval. ask, the default, waits for every change. never_ask runs every change at once, including destructive ones and container commands. A question the agent asks always waits for an answer.
 * @export
 */
export const AgentChatApprovalMode = {
    Ask: 'ask',
    NeverAsk: 'never_ask'
} as const;
export type AgentChatApprovalMode = typeof AgentChatApprovalMode[keyof typeof AgentChatApprovalMode];

/**
 * 
 * @export
 * @interface AgentChatApprovalModeRequest
 */
export interface AgentChatApprovalModeRequest {
    /**
     * 
     * @type {AgentChatApprovalMode}
     * @memberof AgentChatApprovalModeRequest
     */
    approvalMode: AgentChatApprovalMode;
}


/**
 * 
 * @export
 * @interface AgentChatApprovalRequest
 */
export interface AgentChatApprovalRequest {
    /**
     * The tool message that waits for approval.
     * @type {number}
     * @memberof AgentChatApprovalRequest
     */
    messageId: number;
    /**
     * 
     * @type {boolean}
     * @memberof AgentChatApprovalRequest
     */
    approve: boolean;
}
/**
 * 
 * @export
 * @interface AgentChatDetail
 */
export interface AgentChatDetail {
    /**
     * 
     * @type {AgentChat}
     * @memberof AgentChatDetail
     */
    chat: AgentChat;
    /**
     * 
     * @type {Array<AgentChatMessage>}
     * @memberof AgentChatDetail
     */
    messages: Array<AgentChatMessage>;
}
/**
 * 
 * @export
 * @interface AgentChatMessage
 */
export interface AgentChatMessage {
    /**
     * 
     * @type {number}
     * @memberof AgentChatMessage
     */
    id: number;
    /**
     * A tool message is a call's result, or a call that waits; a summary replaced earlier messages for the model.
     * @type {string}
     * @memberof AgentChatMessage
     */
    role: AgentChatMessageRoleEnum;
    /**
     * 
     * @type {string}
     * @memberof AgentChatMessage
     */
    content: string;
    /**
     * For a tool message, the Wodby tool the call is for. ask_user is a question from the agent.
     * @type {string}
     * @memberof AgentChatMessage
     */
    tool?: string;
    /**
     * For a tool message, the call's arguments. For ask_user, the question, its options (label, description, recommended) and whether several may be chosen. The recommended options come first and their labels end with (Recommended).
     * @type {{ [key: string]: any; }}
     * @memberof AgentChatMessage
     */
    toolArguments?: { [key: string]: any; };
    /**
     * Set on a call that changes something or asks a question.
     * @type {string}
     * @memberof AgentChatMessage
     */
    approval: AgentChatMessageApprovalEnum | null;
    /**
     * True for a call that deletes, overwrites, upgrades or interrupts something, or runs a command in a container.
     * @type {boolean}
     * @memberof AgentChatMessage
     */
    toolDestructive: boolean;
    /**
     * For a call that waits for approval, what its ID arguments refer to, as far as the user may see them, each with the argument it names.
     * @type {Array<AgentChatToolTarget>}
     * @memberof AgentChatMessage
     */
    toolTargets: Array<AgentChatToolTarget>;
    /**
     * 
     * @type {boolean}
     * @memberof AgentChatMessage
     */
    isError: boolean;
    /**
     * 
     * @type {string}
     * @memberof AgentChatMessage
     */
    createdAt: string;
}


/**
 * @export
 */
export const AgentChatMessageRoleEnum = {
    User: 'user',
    Assistant: 'assistant',
    Tool: 'tool',
    Summary: 'summary'
} as const;
export type AgentChatMessageRoleEnum = typeof AgentChatMessageRoleEnum[keyof typeof AgentChatMessageRoleEnum];

/**
 * @export
 */
export const AgentChatMessageApprovalEnum = {
    Pending: 'pending',
    Approved: 'approved',
    Rejected: 'rejected'
} as const;
export type AgentChatMessageApprovalEnum = typeof AgentChatMessageApprovalEnum[keyof typeof AgentChatMessageApprovalEnum];

/**
 * 
 * @export
 * @interface AgentChatMessageRequest
 */
export interface AgentChatMessageRequest {
    /**
     * 
     * @type {string}
     * @memberof AgentChatMessageRequest
     */
    message: string;
}
/**
 * 
 * @export
 * @interface AgentChatToolTarget
 */
export interface AgentChatToolTarget {
    /**
     * What the argument refers to, such as Environment, Project or CI integration.
     * @type {string}
     * @memberof AgentChatToolTarget
     */
    kind: string;
    /**
     * 
     * @type {string}
     * @memberof AgentChatToolTarget
     */
    name: string;
    /**
     * The call's argument this names, such as project_id.
     * @type {string}
     * @memberof AgentChatToolTarget
     */
    argument: string;
}
/**
 * 
 * @export
 * @interface AlertDestination
 */
export interface AlertDestination {
    /**
     * 
     * @type {number}
     * @memberof AlertDestination
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof AlertDestination
     */
    kind: AlertDestinationKindEnum;
    /**
     * The member's name, or an optional label for an email address.
     * @type {string}
     * @memberof AlertDestination
     */
    name: string;
    /**
     * The member, for a MEMBER destination.
     * @type {number}
     * @memberof AlertDestination
     */
    userId: number | null;
    /**
     * Where alerts go, the member's primary email address or the email destination's address.
     * @type {string}
     * @memberof AlertDestination
     */
    email: string | null;
    /**
     * Whether alerts are sent to it, always for a member, and for an email address once confirmed and until it unsubscribes.
     * @type {boolean}
     * @memberof AlertDestination
     */
    active: boolean;
    /**
     * 
     * @type {string}
     * @memberof AlertDestination
     */
    confirmedAt: string | null;
    /**
     * 
     * @type {string}
     * @memberof AlertDestination
     */
    unsubscribedAt: string | null;
    /**
     * When the last confirmation email was sent. Another can be sent 5 minutes later.
     * @type {string}
     * @memberof AlertDestination
     */
    confirmationSentAt: string | null;
    /**
     * 
     * @type {string}
     * @memberof AlertDestination
     */
    createdAt: string;
}


/**
 * @export
 */
export const AlertDestinationKindEnum = {
    Member: 'MEMBER',
    Email: 'EMAIL'
} as const;
export type AlertDestinationKindEnum = typeof AlertDestinationKindEnum[keyof typeof AlertDestinationKindEnum];

/**
 * 
 * @export
 * @interface AlertDestinationInput
 */
export interface AlertDestinationInput {
    /**
     * 
     * @type {number}
     * @memberof AlertDestinationInput
     */
    orgId: number;
    /**
     * 
     * @type {string}
     * @memberof AlertDestinationInput
     */
    kind: AlertDestinationInputKindEnum;
    /**
     * A label for an email address. A member destination uses the member's name when it is empty.
     * @type {string}
     * @memberof AlertDestinationInput
     */
    name?: string;
    /**
     * The member, for kind MEMBER.
     * @type {number}
     * @memberof AlertDestinationInput
     */
    userId?: number;
    /**
     * The address, for kind EMAIL. It receives a confirmation email.
     * @type {string}
     * @memberof AlertDestinationInput
     */
    email?: string;
}


/**
 * @export
 */
export const AlertDestinationInputKindEnum = {
    Member: 'MEMBER',
    Email: 'EMAIL'
} as const;
export type AlertDestinationInputKindEnum = typeof AlertDestinationInputKindEnum[keyof typeof AlertDestinationInputKindEnum];

/**
 * 
 * @export
 * @interface AlertRecipients
 */
export interface AlertRecipients {
    /**
     * Whether the scope has no list of its own. Then the organization's list applies, and without one the organization's owners and admins.
     * @type {boolean}
     * @memberof AlertRecipients
     */
    inherited: boolean;
    /**
     * The destinations that receive the notification. Empty when the owners and admins receive it.
     * @type {Array<AlertDestination>}
     * @memberof AlertRecipients
     */
    destinations: Array<AlertDestination>;
}
/**
 * 
 * @export
 * @interface AlertRecipientsInput
 */
export interface AlertRecipientsInput {
    /**
     * 
     * @type {number}
     * @memberof AlertRecipientsInput
     */
    orgId: number;
    /**
     * 
     * @type {string}
     * @memberof AlertRecipientsInput
     */
    notification: AlertRecipientsInputNotificationEnum;
    /**
     * 
     * @type {string}
     * @memberof AlertRecipientsInput
     */
    scope: AlertRecipientsInputScopeEnum;
    /**
     * The uptime check's ID for scope UPTIME_CHECK.
     * @type {number}
     * @memberof AlertRecipientsInput
     */
    scopeId?: number;
    /**
     * The destinations that receive the notification. An empty list removes the scope's own list.
     * @type {Array<number>}
     * @memberof AlertRecipientsInput
     */
    destinationIds: Array<number>;
}


/**
 * @export
 */
export const AlertRecipientsInputNotificationEnum = {
    UptimeCheck: 'UPTIME_CHECK'
} as const;
export type AlertRecipientsInputNotificationEnum = typeof AlertRecipientsInputNotificationEnum[keyof typeof AlertRecipientsInputNotificationEnum];

/**
 * @export
 */
export const AlertRecipientsInputScopeEnum = {
    Org: 'ORG',
    UptimeCheck: 'UPTIME_CHECK'
} as const;
export type AlertRecipientsInputScopeEnum = typeof AlertRecipientsInputScopeEnum[keyof typeof AlertRecipientsInputScopeEnum];

/**
 * 
 * @export
 * @interface App
 */
export interface App {
    /**
     * 
     * @type {number}
     * @memberof App
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof App
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof App
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof App
     */
    status: string;
    /**
     * 
     * @type {boolean}
     * @memberof App
     */
    clusterApp: boolean;
    /**
     * 
     * @type {number}
     * @memberof App
     */
    orgId: number;
    /**
     * 
     * @type {string}
     * @memberof App
     */
    ownershipScope: AppOwnershipScopeEnum;
    /**
     * 
     * @type {number}
     * @memberof App
     */
    ownerProjectId?: number | null;
    /**
     * 
     * @type {AppSettings}
     * @memberof App
     */
    settings?: AppSettings;
    /**
     * Environment types the caller can create app environments of. Returned by getApp and getAppByName only.
     * @type {Array<string>}
     * @memberof App
     */
    creatableEnvironmentTypes?: Array<AppCreatableEnvironmentTypesEnum>;
    /**
     * Whether pull request preview environments can work for this app: one of its environments has an enabled service connected to a branch of its own Git repository. Returned by getApp and getAppByName only.
     * @type {boolean}
     * @memberof App
     */
    previewsAvailable?: boolean;
    /**
     * 
     * @type {string}
     * @memberof App
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof App
     */
    updatedAt: string;
}


/**
 * @export
 */
export const AppOwnershipScopeEnum = {
    Org: 'org',
    Project: 'project'
} as const;
export type AppOwnershipScopeEnum = typeof AppOwnershipScopeEnum[keyof typeof AppOwnershipScopeEnum];

/**
 * @export
 */
export const AppCreatableEnvironmentTypesEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type AppCreatableEnvironmentTypesEnum = typeof AppCreatableEnvironmentTypesEnum[keyof typeof AppCreatableEnvironmentTypesEnum];

/**
 * 
 * @export
 * @interface AppAccess
 */
export interface AppAccess {
    /**
     * 
     * @type {number}
     * @memberof AppAccess
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof AppAccess
     */
    mode: AppAccessModeEnum;
    /**
     * 
     * @type {string}
     * @memberof AppAccess
     */
    scope: AppAccessScopeEnum;
    /**
     * 
     * @type {string}
     * @memberof AppAccess
     */
    status: string;
    /**
     * 
     * @type {Array<AppAccessSetting>}
     * @memberof AppAccess
     */
    settings: Array<AppAccessSetting>;
    /**
     * 
     * @type {boolean}
     * @memberof AppAccess
     */
    publicRoutesSuppressed: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppAccess
     */
    effectiveUrl?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppAccess
     */
    lastError?: string | null;
    /**
     * 
     * @type {number}
     * @memberof AppAccess
     */
    integrationId: number;
    /**
     * 
     * @type {Array<AppAccessEndpoint>}
     * @memberof AppAccess
     */
    endpoints: Array<AppAccessEndpoint>;
    /**
     * 
     * @type {Array<AppAccessResource>}
     * @memberof AppAccess
     */
    resources: Array<AppAccessResource>;
    /**
     * 
     * @type {string}
     * @memberof AppAccess
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppAccess
     */
    updatedAt: string;
}


/**
 * @export
 */
export const AppAccessModeEnum = {
    Protected: 'protected',
    PrivateNetwork: 'private_network'
} as const;
export type AppAccessModeEnum = typeof AppAccessModeEnum[keyof typeof AppAccessModeEnum];

/**
 * @export
 */
export const AppAccessScopeEnum = {
    EntireApp: 'entire_app',
    SelectedEndpoints: 'selected_endpoints'
} as const;
export type AppAccessScopeEnum = typeof AppAccessScopeEnum[keyof typeof AppAccessScopeEnum];

/**
 * 
 * @export
 * @interface AppAccessCleanup
 */
export interface AppAccessCleanup {
    /**
     * 
     * @type {number}
     * @memberof AppAccessCleanup
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppAccessCleanup
     */
    appAccessId: number;
    /**
     * 
     * @type {number}
     * @memberof AppAccessCleanup
     */
    appInstanceId: number;
    /**
     * 
     * @type {number}
     * @memberof AppAccessCleanup
     */
    integrationId: number;
    /**
     * 
     * @type {string}
     * @memberof AppAccessCleanup
     */
    provider: string;
    /**
     * 
     * @type {string}
     * @memberof AppAccessCleanup
     */
    status: string;
    /**
     * 
     * @type {number}
     * @memberof AppAccessCleanup
     */
    attempts: number;
    /**
     * 
     * @type {string}
     * @memberof AppAccessCleanup
     */
    lastError?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppAccessCleanup
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppAccessCleanup
     */
    updatedAt: string;
}
/**
 * 
 * @export
 * @interface AppAccessEndpoint
 */
export interface AppAccessEndpoint {
    /**
     * 
     * @type {number}
     * @memberof AppAccessEndpoint
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppAccessEndpoint
     */
    appPortId: number;
    /**
     * 
     * @type {string}
     * @memberof AppAccessEndpoint
     */
    host: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppAccessEndpoint
     */
    primary: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppAccessEndpoint
     */
    url: string;
}
/**
 * 
 * @export
 * @interface AppAccessEndpointInput
 */
export interface AppAccessEndpointInput {
    /**
     * 
     * @type {number}
     * @memberof AppAccessEndpointInput
     */
    appPortId: number;
    /**
     * 
     * @type {string}
     * @memberof AppAccessEndpointInput
     */
    host?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof AppAccessEndpointInput
     */
    primary: boolean;
}
/**
 * 
 * @export
 * @interface AppAccessOperationResult
 */
export interface AppAccessOperationResult {
    /**
     * 
     * @type {AppAccess}
     * @memberof AppAccessOperationResult
     */
    access: AppAccess;
    /**
     * 
     * @type {number}
     * @memberof AppAccessOperationResult
     */
    taskId?: number | null;
}
/**
 * 
 * @export
 * @interface AppAccessProviderConfiguration
 */
export interface AppAccessProviderConfiguration {
    /**
     * 
     * @type {string}
     * @memberof AppAccessProviderConfiguration
     */
    mode: string;
    /**
     * 
     * @type {string}
     * @memberof AppAccessProviderConfiguration
     */
    endpointHostMode: string;
    /**
     * 
     * @type {Array<AppAccessProviderField>}
     * @memberof AppAccessProviderConfiguration
     */
    fields: Array<AppAccessProviderField>;
}
/**
 * 
 * @export
 * @interface AppAccessProviderField
 */
export interface AppAccessProviderField {
    /**
     * 
     * @type {string}
     * @memberof AppAccessProviderField
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppAccessProviderField
     */
    label: string;
    /**
     * 
     * @type {string}
     * @memberof AppAccessProviderField
     */
    description: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppAccessProviderField
     */
    required: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppAccessProviderField
     */
    radio: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppAccessProviderField
     */
    hostnameSuffix: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppAccessProviderField
     */
    affectsHostname: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppAccessProviderField
     */
    defaultValue?: string | null;
    /**
     * 
     * @type {Array<AppAccessProviderOption>}
     * @memberof AppAccessProviderField
     */
    options: Array<AppAccessProviderOption>;
}
/**
 * 
 * @export
 * @interface AppAccessProviderOption
 */
export interface AppAccessProviderOption {
    /**
     * 
     * @type {string}
     * @memberof AppAccessProviderOption
     */
    value: string;
    /**
     * 
     * @type {string}
     * @memberof AppAccessProviderOption
     */
    label: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppAccessProviderOption
     */
    flattenHostnamePrefix: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppAccessProviderOption
     */
    warningTitle?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppAccessProviderOption
     */
    warning?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppAccessProviderOption
     */
    warningUrl?: string | null;
}
/**
 * 
 * @export
 * @interface AppAccessProviderOptions
 */
export interface AppAccessProviderOptions {
    /**
     * 
     * @type {string}
     * @memberof AppAccessProviderOptions
     */
    provider: string;
    /**
     * 
     * @type {Array<string>}
     * @memberof AppAccessProviderOptions
     */
    modes: Array<string>;
    /**
     * 
     * @type {Array<string>}
     * @memberof AppAccessProviderOptions
     */
    scopes: Array<string>;
    /**
     * 
     * @type {string}
     * @memberof AppAccessProviderOptions
     */
    endpointHostMode: string;
    /**
     * 
     * @type {Array<AppAccessProviderField>}
     * @memberof AppAccessProviderOptions
     */
    fields: Array<AppAccessProviderField>;
    /**
     * 
     * @type {Array<AppAccessProviderConfiguration>}
     * @memberof AppAccessProviderOptions
     */
    configurations: Array<AppAccessProviderConfiguration>;
}
/**
 * 
 * @export
 * @interface AppAccessResource
 */
export interface AppAccessResource {
    /**
     * 
     * @type {number}
     * @memberof AppAccessResource
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof AppAccessResource
     */
    type: string;
    /**
     * 
     * @type {string}
     * @memberof AppAccessResource
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppAccessResource
     */
    externalId: string;
    /**
     * 
     * @type {string}
     * @memberof AppAccessResource
     */
    status: string;
    /**
     * 
     * @type {string}
     * @memberof AppAccessResource
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppAccessResource
     */
    updatedAt: string;
}
/**
 * 
 * @export
 * @interface AppAccessSetting
 */
export interface AppAccessSetting {
    /**
     * 
     * @type {string}
     * @memberof AppAccessSetting
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppAccessSetting
     */
    value: string;
}
/**
 * 
 * @export
 * @interface AppAccessSettingInput
 */
export interface AppAccessSettingInput {
    /**
     * 
     * @type {string}
     * @memberof AppAccessSettingInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppAccessSettingInput
     */
    value: string;
}
/**
 * 
 * @export
 * @interface AppAnnotation
 */
export interface AppAnnotation {
    /**
     * 
     * @type {number}
     * @memberof AppAnnotation
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppAnnotation
     */
    appEnvironmentId: number;
    /**
     * 
     * @type {number}
     * @memberof AppAnnotation
     */
    appServiceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppAnnotation
     */
    appRouteId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof AppAnnotation
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppAnnotation
     */
    value: string;
    /**
     * 
     * @type {string}
     * @memberof AppAnnotation
     */
    type: AppAnnotationTypeEnum;
    /**
     * 
     * @type {string}
     * @memberof AppAnnotation
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppAnnotation
     */
    updatedAt: string;
}


/**
 * @export
 */
export const AppAnnotationTypeEnum = {
    Ingress: 'ingress'
} as const;
export type AppAnnotationTypeEnum = typeof AppAnnotationTypeEnum[keyof typeof AppAnnotationTypeEnum];

/**
 * 
 * @export
 * @interface AppAuth
 */
export interface AppAuth {
    /**
     * 
     * @type {number}
     * @memberof AppAuth
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppAuth
     */
    appInstanceId: number;
    /**
     * 
     * @type {AppAuthScope}
     * @memberof AppAuth
     */
    scope: AppAuthScope;
    /**
     * App services protected by this entry. Empty unless scope is SERVICE.
     * @type {Array<number>}
     * @memberof AppAuth
     */
    appServiceIds: Array<number>;
    /**
     * Single protected app service. Null when the entry protects several services or the whole app environment.
     * @type {number}
     * @memberof AppAuth
     * @deprecated
     */
    appServiceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppAuth
     */
    appRouteId?: number | null;
    /**
     * Empty for exemptions.
     * @type {string}
     * @memberof AppAuth
     */
    login: string;
    /**
     * 
     * @type {string}
     * @memberof AppAuth
     */
    realm: string;
    /**
     * 
     * @type {AppAuthSource}
     * @memberof AppAuth
     */
    source: AppAuthSource;
    /**
     * True while the password is one Wodby generated. Setting a password by hand clears it.
     * @type {boolean}
     * @memberof AppAuth
     */
    generated: boolean;
    /**
     * Exemptions switch basic auth off for their services or route even when a wider entry covers them. They have no login or password.
     * @type {boolean}
     * @memberof AppAuth
     */
    exempt: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppAuth
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppAuth
     */
    updatedAt: string;
}



/**
 * What a basic auth entry protects. Route beats service, service beats app.
 * @export
 */
export const AppAuthScope = {
    App: 'APP',
    Service: 'SERVICE',
    Route: 'ROUTE'
} as const;
export type AppAuthScope = typeof AppAuthScope[keyof typeof AppAuthScope];


/**
 * What created a basic auth entry. SERVICE_DEFAULT entries come with app services their service or stack protects by default; PREVIEW entries protect pull request preview environments.
 * @export
 */
export const AppAuthSource = {
    User: 'USER',
    ServiceDefault: 'SERVICE_DEFAULT',
    Preview: 'PREVIEW'
} as const;
export type AppAuthSource = typeof AppAuthSource[keyof typeof AppAuthSource];

/**
 * 
 * @export
 * @interface AppBuild
 */
export interface AppBuild {
    /**
     * 
     * @type {number}
     * @memberof AppBuild
     */
    id: number;
    /**
     * App environment build-launch number. Build records created by the same Wodby CI launch share this number.
     * @type {number}
     * @memberof AppBuild
     */
    number: number;
    /**
     * 
     * @type {string}
     * @memberof AppBuild
     */
    status: string;
    /**
     * 
     * @type {number}
     * @memberof AppBuild
     */
    appInstanceId: number;
    /**
     * 
     * @type {number}
     * @memberof AppBuild
     */
    appServiceId: number;
    /**
     * 
     * @type {number}
     * @memberof AppBuild
     */
    taskId?: number | null;
    /**
     * 
     * @type {Task}
     * @memberof AppBuild
     */
    task?: Task | null;
    /**
     * 
     * @type {Array<AppServiceBuild>}
     * @memberof AppBuild
     */
    appServiceBuilds: Array<AppServiceBuild>;
    /**
     * 
     * @type {string}
     * @memberof AppBuild
     */
    gitRefType: string;
    /**
     * 
     * @type {string}
     * @memberof AppBuild
     */
    gitRef: string;
    /**
     * 
     * @type {string}
     * @memberof AppBuild
     */
    commitHash: string;
    /**
     * 
     * @type {string}
     * @memberof AppBuild
     */
    commitMessage: string;
    /**
     * 
     * @type {string}
     * @memberof AppBuild
     */
    authorName?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppBuild
     */
    authorEmail?: string | null;
    /**
     * CI workflow that produced an externally built image. Empty for Wodby CI builds.
     * @type {string}
     * @memberof AppBuild
     */
    workflow: string;
    /**
     * Stack revision the build was made for.
     * @type {number}
     * @memberof AppBuild
     */
    stackRevId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppBuild
     */
    gitRepoId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppBuild
     */
    ciIntegrationId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppBuild
     */
    registryIntegrationId?: number | null;
    /**
     * Whether the build's images were voided and can no longer be deployed.
     * @type {string}
     * @memberof AppBuild
     */
    imageVoidStatus: AppBuildImageVoidStatusEnum;
    /**
     * True when the build's images can be voided now.
     * @type {boolean}
     * @memberof AppBuild
     */
    canVoidImages: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppBuild
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppBuild
     */
    updatedAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppBuild
     */
    startedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppBuild
     */
    endedAt?: string | null;
    /**
     * Vulnerability scan summary of the build's currently deployed images. Omitted when none of its images is currently deployed or scanning is unavailable for the organization.
     * @type {AppBuildVulnerabilityScan}
     * @memberof AppBuild
     */
    vulnerabilityScan?: AppBuildVulnerabilityScan | null;
}


/**
 * @export
 */
export const AppBuildImageVoidStatusEnum = {
    None: 'none',
    PartiallyVoided: 'partially_voided',
    Voided: 'voided'
} as const;
export type AppBuildImageVoidStatusEnum = typeof AppBuildImageVoidStatusEnum[keyof typeof AppBuildImageVoidStatusEnum];

/**
 * 
 * @export
 * @interface AppBuildConfig
 */
export interface AppBuildConfig {
    /**
     * 
     * @type {string}
     * @memberof AppBuildConfig
     */
    registryHost: string;
    /**
     * 
     * @type {string}
     * @memberof AppBuildConfig
     */
    registryRepository: string;
    /**
     * 
     * @type {Array<AppServiceBuildConfig>}
     * @memberof AppBuildConfig
     */
    services: Array<AppServiceBuildConfig>;
}
/**
 * 
 * @export
 * @interface AppBuildVulnerabilityScan
 */
export interface AppBuildVulnerabilityScan {
    /**
     * 
     * @type {VulnerabilityScanStatus}
     * @memberof AppBuildVulnerabilityScan
     */
    status: VulnerabilityScanStatus;
    /**
     * Counts from the last successful scans. Omitted until at least one deployed image was scanned successfully.
     * @type {VulnerabilityCounts}
     * @memberof AppBuildVulnerabilityScan
     */
    counts?: VulnerabilityCounts | null;
    /**
     * Oldest last successful scan among the deployed images.
     * @type {string}
     * @memberof AppBuildVulnerabilityScan
     */
    scannedAt?: string | null;
}


/**
 * 
 * @export
 * @interface AppBuildsCreateResponse
 */
export interface AppBuildsCreateResponse {
    /**
     * 
     * @type {Array<AppBuild>}
     * @memberof AppBuildsCreateResponse
     */
    items: Array<AppBuild>;
    /**
     * 
     * @type {number}
     * @memberof AppBuildsCreateResponse
     */
    taskId?: number | null;
}
/**
 * 
 * @export
 * @interface AppBuildsResponse
 */
export interface AppBuildsResponse {
    /**
     * 
     * @type {Array<AppBuild>}
     * @memberof AppBuildsResponse
     */
    items: Array<AppBuild>;
    /**
     * 
     * @type {number}
     * @memberof AppBuildsResponse
     */
    totalCount: number;
    /**
     * 
     * @type {number}
     * @memberof AppBuildsResponse
     */
    nextPage?: number | null;
}
/**
 * 
 * @export
 * @interface AppDeployment
 */
export interface AppDeployment {
    /**
     * 
     * @type {number}
     * @memberof AppDeployment
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppDeployment
     */
    number: number;
    /**
     * Overall result, including the routing updates that follow the service rollout.
     * @type {string}
     * @memberof AppDeployment
     */
    status: string;
    /**
     * Progress of rolling out the selected services. It does not show whether routing has finished.
     * @type {string}
     * @memberof AppDeployment
     */
    rolloutStatus: AppDeploymentRolloutStatusEnum;
    /**
     * 
     * @type {string}
     * @memberof AppDeployment
     */
    rolloutEndedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppDeployment
     */
    rollbackStatus: AppDeploymentRollbackStatusEnum;
    /**
     * 
     * @type {string}
     * @memberof AppDeployment
     */
    postDeploymentStatus: AppDeploymentPostDeploymentStatusEnum;
    /**
     * 
     * @type {boolean}
     * @memberof AppDeployment
     */
    skipRollback: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppDeployment
     */
    canCancel: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppDeployment
     */
    appInstanceId: number;
    /**
     * 
     * @type {Array<AppBuild>}
     * @memberof AppDeployment
     */
    builds: Array<AppBuild>;
    /**
     * 
     * @type {number}
     * @memberof AppDeployment
     */
    preparationTaskId?: number | null;
    /**
     * 
     * @type {Task}
     * @memberof AppDeployment
     */
    preparationTask?: Task | null;
    /**
     * 
     * @type {number}
     * @memberof AppDeployment
     */
    taskId?: number | null;
    /**
     * 
     * @type {Task}
     * @memberof AppDeployment
     */
    task?: Task | null;
    /**
     * 
     * @type {number}
     * @memberof AppDeployment
     */
    postDeploymentTaskId?: number | null;
    /**
     * 
     * @type {Task}
     * @memberof AppDeployment
     */
    postDeploymentTask?: Task | null;
    /**
     * 
     * @type {Array<AppServiceDeployment>}
     * @memberof AppDeployment
     */
    appServiceDeployments: Array<AppServiceDeployment>;
    /**
     * Post-deployment scripts that the deployment's builds provide.
     * @type {Array<string>}
     * @memberof AppDeployment
     */
    postDeploymentScripts: Array<string>;
    /**
     * True when the deployment does not run the post-deployment scripts its builds provide.
     * @type {boolean}
     * @memberof AppDeployment
     */
    skipPostDeploymentScripts: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppDeployment
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppDeployment
     */
    updatedAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppDeployment
     */
    startedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppDeployment
     */
    endedAt?: string | null;
}


/**
 * @export
 */
export const AppDeploymentRolloutStatusEnum = {
    Unknown: 'unknown',
    Pending: 'pending',
    InProgress: 'in_progress',
    Completed: 'completed',
    Canceled: 'canceled',
    Errored: 'errored'
} as const;
export type AppDeploymentRolloutStatusEnum = typeof AppDeploymentRolloutStatusEnum[keyof typeof AppDeploymentRolloutStatusEnum];

/**
 * @export
 */
export const AppDeploymentRollbackStatusEnum = {
    NotAttempted: 'not_attempted',
    RolledBack: 'rolled_back',
    Failed: 'failed'
} as const;
export type AppDeploymentRollbackStatusEnum = typeof AppDeploymentRollbackStatusEnum[keyof typeof AppDeploymentRollbackStatusEnum];

/**
 * @export
 */
export const AppDeploymentPostDeploymentStatusEnum = {
    Unknown: 'unknown',
    NotApplicable: 'not_applicable',
    Skipped: 'skipped',
    NotRun: 'not_run',
    Pending: 'pending',
    InProgress: 'in_progress',
    Completed: 'completed',
    Failed: 'failed',
    Canceled: 'canceled'
} as const;
export type AppDeploymentPostDeploymentStatusEnum = typeof AppDeploymentPostDeploymentStatusEnum[keyof typeof AppDeploymentPostDeploymentStatusEnum];

/**
 * 
 * @export
 * @interface AppDeploymentsResponse
 */
export interface AppDeploymentsResponse {
    /**
     * 
     * @type {Array<AppDeployment>}
     * @memberof AppDeploymentsResponse
     */
    items: Array<AppDeployment>;
    /**
     * 
     * @type {number}
     * @memberof AppDeploymentsResponse
     */
    totalCount: number;
    /**
     * 
     * @type {number}
     * @memberof AppDeploymentsResponse
     */
    nextPage?: number | null;
}
/**
 * 
 * @export
 * @interface AppEndpoint
 */
export interface AppEndpoint {
    /**
     * 
     * @type {number}
     * @memberof AppEndpoint
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof AppEndpoint
     */
    name: string;
    /**
     * 
     * @type {number}
     * @memberof AppEndpoint
     */
    appServiceId: number;
    /**
     * 
     * @type {number}
     * @memberof AppEndpoint
     */
    appEnvironmentId: number;
    /**
     * 
     * @type {boolean}
     * @memberof AppEndpoint
     */
    primary: boolean;
    /**
     * 
     * @type {Array<number>}
     * @memberof AppEndpoint
     */
    routeIds: Array<number>;
    /**
     * 
     * @type {Array<number>}
     * @memberof AppEndpoint
     */
    portIds: Array<number>;
    /**
     * 
     * @type {string}
     * @memberof AppEndpoint
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppEndpoint
     */
    updatedAt: string;
}
/**
 * 
 * @export
 * @interface AppEnvironment
 */
export interface AppEnvironment {
    /**
     * 
     * @type {string}
     * @memberof AppEnvironment
     */
    executionMode?: AppEnvironmentExecutionModeEnum;
    /**
     * 
     * @type {Workspace}
     * @memberof AppEnvironment
     */
    workspace?: Workspace;
    /**
     * 
     * @type {number}
     * @memberof AppEnvironment
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironment
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironment
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironment
     */
    environmentType: AppEnvironmentEnvironmentTypeEnum;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironment
     */
    status: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironment
     */
    outdated: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironment
     */
    mainDomain?: string | null;
    /**
     * Whether basic auth protects the environment's main domain.
     * @type {boolean}
     * @memberof AppEnvironment
     */
    mainDomainBasicAuth: boolean;
    /**
     * Hostname to point custom domains at: a CNAME for subdomains, an ALIAS or flattened CNAME for root domains. Wodby keeps it pointed at wherever the environment runs. Null until it is published.
     * @type {string}
     * @memberof AppEnvironment
     */
    dnsTarget?: string | null;
    /**
     * 
     * @type {AppEnvironmentMainRouteCert}
     * @memberof AppEnvironment
     */
    mainRouteCert: AppEnvironmentMainRouteCert | null;
    /**
     * 
     * @type {number}
     * @memberof AppEnvironment
     */
    appId: number;
    /**
     * 
     * @type {number}
     * @memberof AppEnvironment
     */
    clusterId: number;
    /**
     * 
     * @type {number}
     * @memberof AppEnvironment
     */
    stackId: number;
    /**
     * 
     * @type {number}
     * @memberof AppEnvironment
     */
    stackRevId: number;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironment
     */
    stackName: string;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironment
     */
    stackTitle: string;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironment
     */
    stackIcon: string;
    /**
     * 
     * @type {number}
     * @memberof AppEnvironment
     */
    stackRevNumber: number;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironment
     */
    stackVersion: string;
    /**
     * 
     * @type {AppAccess}
     * @memberof AppEnvironment
     */
    access?: AppAccess | null;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironment
     */
    routingMode: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironment
     */
    routingPending: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironment
     */
    maintenanceMode: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironment
     */
    maintenanceModeActive: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironment
     */
    configurationReady: boolean;
    /**
     * 
     * @type {Array<AppServiceConfigurationIssue>}
     * @memberof AppEnvironment
     */
    configurationIssues: Array<AppServiceConfigurationIssue>;
    /**
     * When the upgrade window deploys stack upgrade changes that still wait under the next_deployment rollout. Absent when nothing waits.
     * @type {string}
     * @memberof AppEnvironment
     */
    stackRolloutDeadline?: string;
    /**
     * 
     * @type {AppEnvironmentSettings}
     * @memberof AppEnvironment
     */
    settings?: AppEnvironmentSettings;
    /**
     * 
     * @type {AppEnvironmentPreview}
     * @memberof AppEnvironment
     */
    preview?: AppEnvironmentPreview | null;
    /**
     * 
     * @type {AppEnvironmentPermissions}
     * @memberof AppEnvironment
     */
    permissions?: AppEnvironmentPermissions;
    /**
     * 
     * @type {AppEnvironmentHealth}
     * @memberof AppEnvironment
     */
    health: AppEnvironmentHealth;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironment
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironment
     */
    updatedAt: string;
}


/**
 * @export
 */
export const AppEnvironmentExecutionModeEnum = {
    Standard: 'standard',
    Workspace: 'workspace'
} as const;
export type AppEnvironmentExecutionModeEnum = typeof AppEnvironmentExecutionModeEnum[keyof typeof AppEnvironmentExecutionModeEnum];

/**
 * @export
 */
export const AppEnvironmentEnvironmentTypeEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type AppEnvironmentEnvironmentTypeEnum = typeof AppEnvironmentEnvironmentTypeEnum[keyof typeof AppEnvironmentEnvironmentTypeEnum];

/**
 * 
 * @export
 * @interface AppEnvironmentAutoStackUpgradeSettings
 */
export interface AppEnvironmentAutoStackUpgradeSettings {
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentAutoStackUpgradeSettings
     */
    enabled: boolean;
    /**
     * 
     * @type {AppEnvironmentStackUpgradeSettings}
     * @memberof AppEnvironmentAutoStackUpgradeSettings
     */
    upgradeSettings?: AppEnvironmentStackUpgradeSettings;
    /**
     * 
     * @type {AutomationTimeWindow}
     * @memberof AppEnvironmentAutoStackUpgradeSettings
     */
    timeWindow?: AutomationTimeWindow;
    /**
     * 
     * @type {AppStackAutoUpgradeRollout}
     * @memberof AppEnvironmentAutoStackUpgradeSettings
     */
    rollout: AppStackAutoUpgradeRollout;
    /**
     * With the next_deployment rollout, how many days changes may wait for a deployment before the upgrade window deploys them.
     * @type {number}
     * @memberof AppEnvironmentAutoStackUpgradeSettings
     */
    maxDeferralDays: number;
    /**
     * Whether services whose build inputs changed are built before they are deployed. When false, they keep their last deployed image until their next build, unless the upgrade moved them to another runtime version.
     * @type {boolean}
     * @memberof AppEnvironmentAutoStackUpgradeSettings
     */
    rebuild: boolean;
}


/**
 * 
 * @export
 * @interface AppEnvironmentAutoStackUpgradeSettingsInput
 */
export interface AppEnvironmentAutoStackUpgradeSettingsInput {
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentAutoStackUpgradeSettingsInput
     */
    enabled: boolean;
    /**
     * 
     * @type {AppEnvironmentStackUpgradeSettingsInput}
     * @memberof AppEnvironmentAutoStackUpgradeSettingsInput
     */
    upgradeSettings?: AppEnvironmentStackUpgradeSettingsInput;
    /**
     * 
     * @type {AutomationTimeWindowInput}
     * @memberof AppEnvironmentAutoStackUpgradeSettingsInput
     */
    timeWindow?: AutomationTimeWindowInput;
    /**
     * 
     * @type {AppStackAutoUpgradeRollout}
     * @memberof AppEnvironmentAutoStackUpgradeSettingsInput
     */
    rollout?: AppStackAutoUpgradeRollout;
    /**
     * Omitted keeps the current value, 7 by default.
     * @type {number}
     * @memberof AppEnvironmentAutoStackUpgradeSettingsInput
     */
    maxDeferralDays?: number;
    /**
     * Omitted keeps the current choice, true by default.
     * @type {boolean}
     * @memberof AppEnvironmentAutoStackUpgradeSettingsInput
     */
    rebuild?: boolean;
}


/**
 * 
 * @export
 * @interface AppEnvironmentBackupHealth
 */
export interface AppEnvironmentBackupHealth {
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentBackupHealth
     */
    failingSchedulesCount: number;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentBackupHealth
     */
    latestFailureAt?: string | null;
}
/**
 * 
 * @export
 * @interface AppEnvironmentCICDSettings
 */
export interface AppEnvironmentCICDSettings {
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentCICDSettings
     */
    appEnvironmentId: number;
    /**
     * Effective CI integration ID. Zero selects the built-in Wodby CI service.
     * @type {number}
     * @memberof AppEnvironmentCICDSettings
     */
    ciIntegrationId: number;
    /**
     * Effective registry integration ID. Zero selects the built-in Wodby registry service.
     * @type {number}
     * @memberof AppEnvironmentCICDSettings
     */
    registryIntegrationId: number;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentCICDSettings
     */
    registryRepository: string;
}
/**
 * 
 * @export
 * @interface AppEnvironmentCICDSettingsInput
 */
export interface AppEnvironmentCICDSettingsInput {
    /**
     * CI integration ID. Set to zero to use the built-in Wodby CI service.
     * @type {number}
     * @memberof AppEnvironmentCICDSettingsInput
     */
    ciIntegrationId: number;
    /**
     * Registry integration ID. Set to zero to use the built-in Wodby registry service.
     * @type {number}
     * @memberof AppEnvironmentCICDSettingsInput
     */
    registryIntegrationId: number;
}
/**
 * 
 * @export
 * @interface AppEnvironmentCronHealth
 */
export interface AppEnvironmentCronHealth {
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentCronHealth
     */
    failingSchedulesCount: number;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentCronHealth
     */
    latestFailureAt?: string | null;
}
/**
 * Defaults for the environment's deployments.
 * @export
 * @interface AppEnvironmentDeploymentSettings
 */
export interface AppEnvironmentDeploymentSettings {
    /**
     * Run repository pre- and post-deployment scripts when a deployment rolls an app service back to an older build.
     * @type {boolean}
     * @memberof AppEnvironmentDeploymentSettings
     */
    runScriptsForOlderBuilds: boolean;
    /**
     * Keep a failed rollout in place instead of restoring the previous release, for every deployment.
     * @type {boolean}
     * @memberof AppEnvironmentDeploymentSettings
     */
    skipRollback: boolean;
}
/**
 * 
 * @export
 * @interface AppEnvironmentHealth
 */
export interface AppEnvironmentHealth {
    /**
     * 
     * @type {AppEnvironmentCronHealth}
     * @memberof AppEnvironmentHealth
     */
    cron: AppEnvironmentCronHealth;
    /**
     * 
     * @type {AppEnvironmentBackupHealth}
     * @memberof AppEnvironmentHealth
     */
    backups: AppEnvironmentBackupHealth;
    /**
     * Critical and high vulnerabilities in the build images the environment currently runs, from their last successful scans. Null when vulnerability scanning is unavailable for the organization.
     * @type {AppEnvironmentVulnerabilityHealth}
     * @memberof AppEnvironmentHealth
     */
    vulnerabilities?: AppEnvironmentVulnerabilityHealth | null;
}
/**
 * 
 * @export
 * @interface AppEnvironmentMainRouteCert
 */
export interface AppEnvironmentMainRouteCert {
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentMainRouteCert
     */
    issuer: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentMainRouteCert
     */
    custom: boolean;
}
/**
 * 
 * @export
 * @interface AppEnvironmentMaintenanceModeInput
 */
export interface AppEnvironmentMaintenanceModeInput {
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentMaintenanceModeInput
     */
    enabled: boolean;
}
/**
 * 
 * @export
 * @interface AppEnvironmentMigration
 */
export interface AppEnvironmentMigration {
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentMigration
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentMigration
     */
    appEnvironmentId: number;
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentMigration
     */
    sourceClusterId: number;
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentMigration
     */
    targetClusterId: number;
    /**
     * Task that runs the migration.
     * @type {number}
     * @memberof AppEnvironmentMigration
     */
    taskId: number;
    /**
     * Deployment that brings the environment up on the target cluster.
     * @type {number}
     * @memberof AppEnvironmentMigration
     */
    deploymentId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentMigration
     */
    status: AppEnvironmentMigrationStatusEnum;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentMigration
     */
    phase: AppEnvironmentMigrationPhaseEnum;
    /**
     * Services whose data the migration copies with a backup on the source and an import on the target.
     * @type {Array<AppEnvironmentMigrationComponent>}
     * @memberof AppEnvironmentMigration
     */
    components: Array<AppEnvironmentMigrationComponent>;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentMigration
     */
    failureMessage: string;
    /**
     * When the retained source is removed automatically.
     * @type {string}
     * @memberof AppEnvironmentMigration
     */
    retainUntil?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentMigration
     */
    cutoverAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentMigration
     */
    endedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentMigration
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentMigration
     */
    updatedAt: string;
}


/**
 * @export
 */
export const AppEnvironmentMigrationStatusEnum = {
    Pending: 'pending',
    InProgress: 'in_progress',
    Completed: 'completed',
    Failed: 'failed',
    RollingBack: 'rolling_back',
    RolledBack: 'rolled_back',
    RollbackFailed: 'rollback_failed',
    Cleaned: 'cleaned'
} as const;
export type AppEnvironmentMigrationStatusEnum = typeof AppEnvironmentMigrationStatusEnum[keyof typeof AppEnvironmentMigrationStatusEnum];

/**
 * @export
 */
export const AppEnvironmentMigrationPhaseEnum = {
    Preparing: 'preparing',
    FreezingSource: 'freezing_source',
    BackingUp: 'backing_up',
    RestoringTarget: 'restoring_target',
    CuttingOver: 'cutting_over',
    RetainingSource: 'retaining_source',
    RollingBack: 'rolling_back',
    CleaningSource: 'cleaning_source',
    Done: 'done'
} as const;
export type AppEnvironmentMigrationPhaseEnum = typeof AppEnvironmentMigrationPhaseEnum[keyof typeof AppEnvironmentMigrationPhaseEnum];

/**
 * 
 * @export
 * @interface AppEnvironmentMigrationComponent
 */
export interface AppEnvironmentMigrationComponent {
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentMigrationComponent
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentMigrationComponent
     */
    appServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentMigrationComponent
     */
    name: string;
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentMigrationComponent
     */
    backupId: number;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentMigrationComponent
     */
    backupStatus?: string | null;
    /**
     * True when the component restores a backup chosen at the start instead of a final backup.
     * @type {boolean}
     * @memberof AppEnvironmentMigrationComponent
     */
    existingBackup: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentMigrationComponent
     */
    importId: number;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentMigrationComponent
     */
    importStatus?: string | null;
}
/**
 * 
 * @export
 * @interface AppEnvironmentMigrationInput
 */
export interface AppEnvironmentMigrationInput {
    /**
     * Cluster of the same organization that the environment moves to.
     * @type {number}
     * @memberof AppEnvironmentMigrationInput
     */
    targetClusterId: number;
    /**
     * Target cluster storage classes for the environment's volumes. A volume left out uses its current storage class, which must exist on the target cluster.
     * @type {Array<AppEnvironmentMigrationVolumeInput>}
     * @memberof AppEnvironmentMigrationInput
     */
    volumes?: Array<AppEnvironmentMigrationVolumeInput>;
    /**
     * Completed backups of this environment to restore instead of creating final backups. Data written after a backup was taken does not reach the target. Components without a backup listed here get a final backup.
     * @type {Array<number>}
     * @memberof AppEnvironmentMigrationInput
     */
    existingBackupIds?: Array<number>;
}
/**
 * 
 * @export
 * @interface AppEnvironmentMigrationOperationResult
 */
export interface AppEnvironmentMigrationOperationResult {
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentMigrationOperationResult
     */
    success: boolean;
    /**
     * Task that runs the requested step.
     * @type {number}
     * @memberof AppEnvironmentMigrationOperationResult
     */
    taskId?: number | null;
    /**
     * 
     * @type {AppEnvironmentMigration}
     * @memberof AppEnvironmentMigrationOperationResult
     */
    migration: AppEnvironmentMigration;
}
/**
 * 
 * @export
 * @interface AppEnvironmentMigrationVolumeInput
 */
export interface AppEnvironmentMigrationVolumeInput {
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentMigrationVolumeInput
     */
    appServiceVolumeId: number;
    /**
     * Target cluster storage class for the volume.
     * @type {string}
     * @memberof AppEnvironmentMigrationVolumeInput
     */
    storageClassName?: string | null;
}
/**
 * What the caller can do in the app environment, from their organization role and project role. Returned by getAppEnvironment and getAppEnvironmentByName only.
 * @export
 * @interface AppEnvironmentPermissions
 */
export interface AppEnvironmentPermissions {
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentPermissions
     */
    deploy: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentPermissions
     */
    operate: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentPermissions
     */
    configure: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentPermissions
     */
    upgrade: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentPermissions
     */
    shell: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentPermissions
     */
    backup: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentPermissions
     */
    restore: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentPermissions
     */
    _delete: boolean;
}
/**
 * Pull request metadata of an automatic preview environment.
 * @export
 * @interface AppEnvironmentPreview
 */
export interface AppEnvironmentPreview {
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentPreview
     */
    number: number;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentPreview
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentPreview
     */
    url: string;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentPreview
     */
    headRef: string;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentPreview
     */
    headSha: string;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentPreview
     */
    baseRef: string;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentPreview
     */
    author: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentPreview
     */
    draft: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentPreview
     */
    baseAppEnvironmentId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentPreview
     */
    lastActivityAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentPreview
     */
    closedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentPreview
     */
    createdAt: string;
}
/**
 * 
 * @export
 * @interface AppEnvironmentSecretStore
 */
export interface AppEnvironmentSecretStore {
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentSecretStore
     */
    appEnvironmentId: number;
    /**
     * Secret store integration ID, or zero when the environment has none.
     * @type {number}
     * @memberof AppEnvironmentSecretStore
     */
    secretStoreIntegrationId: number;
}
/**
 * 
 * @export
 * @interface AppEnvironmentSecretStoreInput
 */
export interface AppEnvironmentSecretStoreInput {
    /**
     * Secret store integration ID. Set to zero to remove the secret store.
     * @type {number}
     * @memberof AppEnvironmentSecretStoreInput
     */
    secretStoreIntegrationId: number;
}
/**
 * 
 * @export
 * @interface AppEnvironmentSettings
 */
export interface AppEnvironmentSettings {
    /**
     * 
     * @type {AppEnvironmentAutoStackUpgradeSettings}
     * @memberof AppEnvironmentSettings
     */
    autoStackUpgrade?: AppEnvironmentAutoStackUpgradeSettings;
    /**
     * 
     * @type {BuildImageCleanupSettings}
     * @memberof AppEnvironmentSettings
     */
    buildImageCleanup?: BuildImageCleanupSettings;
    /**
     * 
     * @type {AppEnvironmentDeploymentSettings}
     * @memberof AppEnvironmentSettings
     */
    deployment?: AppEnvironmentDeploymentSettings;
}
/**
 * 
 * @export
 * @interface AppEnvironmentSettingsInput
 */
export interface AppEnvironmentSettingsInput {
    /**
     * 
     * @type {AppEnvironmentAutoStackUpgradeSettingsInput}
     * @memberof AppEnvironmentSettingsInput
     */
    autoStackUpgrade?: AppEnvironmentAutoStackUpgradeSettingsInput;
    /**
     * Omit it to keep the current build image retention.
     * @type {BuildImageCleanupSettingsInput}
     * @memberof AppEnvironmentSettingsInput
     */
    buildImageCleanup?: BuildImageCleanupSettingsInput;
    /**
     * Omit it to keep the current deployment settings.
     * @type {AppEnvironmentDeploymentSettings}
     * @memberof AppEnvironmentSettingsInput
     */
    deployment?: AppEnvironmentDeploymentSettings;
}
/**
 * 
 * @export
 * @interface AppEnvironmentStackReconciliationInput
 */
export interface AppEnvironmentStackReconciliationInput {
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackReconciliationInput
     */
    versions: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackReconciliationInput
     */
    replicas: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackReconciliationInput
     */
    resources: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackReconciliationInput
     */
    integrations: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackReconciliationInput
     */
    services: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackReconciliationInput
     */
    settings: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackReconciliationInput
     */
    links: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackReconciliationInput
     */
    tokens: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackReconciliationInput
     */
    configs: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackReconciliationInput
     */
    cron: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackReconciliationInput
     */
    volumes: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackReconciliationInput
     */
    main: boolean;
}
/**
 * 
 * @export
 * @interface AppEnvironmentStackUpgradeChangelog
 */
export interface AppEnvironmentStackUpgradeChangelog {
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentStackUpgradeChangelog
     */
    previousStackVersion: string;
    /**
     * 
     * @type {string}
     * @memberof AppEnvironmentStackUpgradeChangelog
     */
    stackVersion: string;
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentStackUpgradeChangelog
     */
    previousStackRevNumber: number;
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentStackUpgradeChangelog
     */
    stackRevNumber: number;
    /**
     * 
     * @type {Array<ServiceRevisionChange>}
     * @memberof AppEnvironmentStackUpgradeChangelog
     */
    serviceChanges: Array<ServiceRevisionChange>;
    /**
     * Volumes the upgrade deletes with their data. The upgrade refuses unless volume changes are enabled.
     * @type {Array<StackUpgradeVolumeDeletion>}
     * @memberof AppEnvironmentStackUpgradeChangelog
     */
    volumeDeletions: Array<StackUpgradeVolumeDeletion>;
}
/**
 * 
 * @export
 * @interface AppEnvironmentStackUpgradeInput
 */
export interface AppEnvironmentStackUpgradeInput {
    /**
     * Build affected services when required and deploy the upgraded stack configuration.
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeInput
     */
    deployment?: boolean;
    /**
     * Build services whose build inputs the upgrade changes before deploying them. When false, those services are deployed with their current build and stay marked as needing a rebuild until their next build; a service with no build to reuse is still built. Ignored when deployment is false.
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeInput
     */
    rebuild?: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeInput
     */
    versions: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeInput
     */
    replicas: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeInput
     */
    resources: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeInput
     */
    integrations: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeInput
     */
    services: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeInput
     */
    settings: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeInput
     */
    links: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeInput
     */
    tokens: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeInput
     */
    configs: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeInput
     */
    cron: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeInput
     */
    volumes: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeInput
     */
    main: boolean;
}
/**
 * 
 * @export
 * @interface AppEnvironmentStackUpgradeSettings
 */
export interface AppEnvironmentStackUpgradeSettings {
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettings
     */
    versions: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettings
     */
    replicas: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettings
     */
    resources: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettings
     */
    integrations: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettings
     */
    services: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettings
     */
    settings: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettings
     */
    links: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettings
     */
    tokens: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettings
     */
    configs: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettings
     */
    cron: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettings
     */
    volumes: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettings
     */
    main: boolean;
}
/**
 * 
 * @export
 * @interface AppEnvironmentStackUpgradeSettingsInput
 */
export interface AppEnvironmentStackUpgradeSettingsInput {
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettingsInput
     */
    versions?: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettingsInput
     */
    replicas?: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettingsInput
     */
    resources?: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettingsInput
     */
    integrations?: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettingsInput
     */
    services?: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettingsInput
     */
    settings?: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettingsInput
     */
    links?: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettingsInput
     */
    tokens?: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettingsInput
     */
    configs?: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettingsInput
     */
    cron?: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettingsInput
     */
    volumes?: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppEnvironmentStackUpgradeSettingsInput
     */
    main?: boolean;
}
/**
 * 
 * @export
 * @interface AppEnvironmentVulnerabilityHealth
 */
export interface AppEnvironmentVulnerabilityHealth {
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentVulnerabilityHealth
     */
    critical: number;
    /**
     * 
     * @type {number}
     * @memberof AppEnvironmentVulnerabilityHealth
     */
    high: number;
}
/**
 * 
 * @export
 * @interface AppPort
 */
export interface AppPort {
    /**
     * 
     * @type {number}
     * @memberof AppPort
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof AppPort
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppPort
     */
    protocol: string;
    /**
     * 
     * @type {number}
     * @memberof AppPort
     */
    number: number;
    /**
     * 
     * @type {number}
     * @memberof AppPort
     */
    publicPort?: number | null;
    /**
     * 
     * @type {boolean}
     * @memberof AppPort
     */
    _private: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppPort
     */
    appEndpointId: number;
    /**
     * 
     * @type {number}
     * @memberof AppPort
     */
    appInstanceId: number;
    /**
     * 
     * @type {number}
     * @memberof AppPort
     */
    appServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppPort
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppPort
     */
    updatedAt: string;
}
/**
 * 
 * @export
 * @interface AppPortSetting
 */
export interface AppPortSetting {
    /**
     * 
     * @type {number}
     * @memberof AppPortSetting
     */
    id: number;
    /**
     * 
     * @type {AppPortSettingName}
     * @memberof AppPortSetting
     */
    name: AppPortSettingName;
    /**
     * 
     * @type {string}
     * @memberof AppPortSetting
     */
    value: string;
    /**
     * 
     * @type {string}
     * @memberof AppPortSetting
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppPortSetting
     */
    updatedAt: string;
}


/**
 * 
 * @export
 * @interface AppPortSettingInput
 */
export interface AppPortSettingInput {
    /**
     * 
     * @type {AppPortSettingName}
     * @memberof AppPortSettingInput
     */
    name: AppPortSettingName;
    /**
     * 
     * @type {string}
     * @memberof AppPortSettingInput
     */
    value: string;
}



/**
 * 
 * @export
 */
export const AppPortSettingName = {
    IdleTimeout: 'IDLE_TIMEOUT',
    ConnectionLimit: 'CONNECTION_LIMIT',
    TcpKeepalive: 'TCP_KEEPALIVE'
} as const;
export type AppPortSettingName = typeof AppPortSettingName[keyof typeof AppPortSettingName];

/**
 * 
 * @export
 * @interface AppPortSettingsInput
 */
export interface AppPortSettingsInput {
    /**
     * The complete list of settings. A setting left out is removed.
     * @type {Array<AppPortSettingInput>}
     * @memberof AppPortSettingsInput
     */
    settings: Array<AppPortSettingInput>;
}
/**
 * Automatic preview environments for pull requests opened against the branch tracked by the base environment.
 * @export
 * @interface AppPreviewEnvironmentsSettings
 */
export interface AppPreviewEnvironmentsSettings {
    /**
     * 
     * @type {boolean}
     * @memberof AppPreviewEnvironmentsSettings
     */
    enabled: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppPreviewEnvironmentsSettings
     */
    baseAppEnvironmentId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof AppPreviewEnvironmentsSettings
     */
    environmentType: AppPreviewEnvironmentsSettingsEnvironmentTypeEnum;
    /**
     * 
     * @type {Array<AppPreviewImport>}
     * @memberof AppPreviewEnvironmentsSettings
     */
    imports: Array<AppPreviewImport>;
    /**
     * 
     * @type {boolean}
     * @memberof AppPreviewEnvironmentsSettings
     */
    buildDrafts: boolean;
    /**
     * Run the base environment's cron jobs in every preview. When false, the default, cron jobs are copied disabled. Previews never copy backup presets and run every service with one replica.
     * @type {boolean}
     * @memberof AppPreviewEnvironmentsSettings
     */
    runCronJobs: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppPreviewEnvironmentsSettings
     */
    maxConcurrent: number;
    /**
     * 
     * @type {number}
     * @memberof AppPreviewEnvironmentsSettings
     */
    idleTtlDays: number;
    /**
     * Every preview is protected with basic auth using one generated password shared by all previews of the app.
     * @type {boolean}
     * @memberof AppPreviewEnvironmentsSettings
     */
    basicAuth: boolean;
    /**
     * Username of the shared preview basic auth. Members reveal the password in the dashboard.
     * @type {string}
     * @memberof AppPreviewEnvironmentsSettings
     */
    basicAuthUsername: string;
}


/**
 * @export
 */
export const AppPreviewEnvironmentsSettingsEnvironmentTypeEnum = {
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type AppPreviewEnvironmentsSettingsEnvironmentTypeEnum = typeof AppPreviewEnvironmentsSettingsEnvironmentTypeEnum[keyof typeof AppPreviewEnvironmentsSettingsEnvironmentTypeEnum];

/**
 * 
 * @export
 * @interface AppPreviewEnvironmentsSettingsInput
 */
export interface AppPreviewEnvironmentsSettingsInput {
    /**
     * 
     * @type {boolean}
     * @memberof AppPreviewEnvironmentsSettingsInput
     */
    enabled: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppPreviewEnvironmentsSettingsInput
     */
    baseAppEnvironmentId?: number;
    /**
     * 
     * @type {string}
     * @memberof AppPreviewEnvironmentsSettingsInput
     */
    environmentType?: AppPreviewEnvironmentsSettingsInputEnvironmentTypeEnum;
    /**
     * 
     * @type {Array<AppPreviewImport>}
     * @memberof AppPreviewEnvironmentsSettingsInput
     */
    imports?: Array<AppPreviewImport>;
    /**
     * 
     * @type {boolean}
     * @memberof AppPreviewEnvironmentsSettingsInput
     */
    buildDrafts?: boolean;
    /**
     * Omitted keeps the stored value; apps that never set it do not run cron jobs in previews.
     * @type {boolean}
     * @memberof AppPreviewEnvironmentsSettingsInput
     */
    runCronJobs?: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppPreviewEnvironmentsSettingsInput
     */
    maxConcurrent?: number;
    /**
     * 
     * @type {number}
     * @memberof AppPreviewEnvironmentsSettingsInput
     */
    idleTtlDays?: number;
    /**
     * Protect every preview with basic auth and one shared generated password. Defaults to true.
     * @type {boolean}
     * @memberof AppPreviewEnvironmentsSettingsInput
     */
    basicAuth?: boolean;
}


/**
 * @export
 */
export const AppPreviewEnvironmentsSettingsInputEnvironmentTypeEnum = {
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type AppPreviewEnvironmentsSettingsInputEnvironmentTypeEnum = typeof AppPreviewEnvironmentsSettingsInputEnvironmentTypeEnum[keyof typeof AppPreviewEnvironmentsSettingsInputEnvironmentTypeEnum];

/**
 * 
 * @export
 * @interface AppPreviewImport
 */
export interface AppPreviewImport {
    /**
     * 
     * @type {string}
     * @memberof AppPreviewImport
     */
    appServiceName: string;
    /**
     * 
     * @type {string}
     * @memberof AppPreviewImport
     */
    importName: string;
    /**
     * 
     * @type {string}
     * @memberof AppPreviewImport
     */
    backupName: string;
}
/**
 * An open pull request into the branch the preview base environment tracks.
 * @export
 * @interface AppPreviewPullRequest
 */
export interface AppPreviewPullRequest {
    /**
     * 
     * @type {number}
     * @memberof AppPreviewPullRequest
     */
    number: number;
    /**
     * 
     * @type {string}
     * @memberof AppPreviewPullRequest
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof AppPreviewPullRequest
     */
    url: string;
    /**
     * Remote repository of the pull request. Pass it when creating the preview environment.
     * @type {string}
     * @memberof AppPreviewPullRequest
     */
    remoteGitRepoId: string;
    /**
     * 
     * @type {string}
     * @memberof AppPreviewPullRequest
     */
    repositoryUrl: string;
    /**
     * 
     * @type {string}
     * @memberof AppPreviewPullRequest
     */
    headRef: string;
    /**
     * 
     * @type {string}
     * @memberof AppPreviewPullRequest
     */
    baseRef: string;
    /**
     * 
     * @type {string}
     * @memberof AppPreviewPullRequest
     */
    author: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppPreviewPullRequest
     */
    draft: boolean;
    /**
     * The head branch lives in another repository. Pull requests from forks never get preview environments.
     * @type {boolean}
     * @memberof AppPreviewPullRequest
     */
    fromFork: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppPreviewPullRequest
     */
    updatedAt?: string | null;
    /**
     * The pull request already has a preview environment, possibly one being deleted.
     * @type {boolean}
     * @memberof AppPreviewPullRequest
     */
    hasPreview: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppPreviewPullRequest
     */
    previewAppEnvironmentId?: number | null;
    /**
     * Why a preview environment cannot be created for this pull request now. Null when it can.
     * @type {string}
     * @memberof AppPreviewPullRequest
     */
    skipReason?: string | null;
}
/**
 * Open pull requests a preview environment can be created for by hand.
 * @export
 * @interface AppPreviewPullRequestList
 */
export interface AppPreviewPullRequestList {
    /**
     * True when preview environments are enabled and the base environment exists.
     * @type {boolean}
     * @memberof AppPreviewPullRequestList
     */
    configured: boolean;
    /**
     * 
     * @type {Array<AppPreviewPullRequest>}
     * @memberof AppPreviewPullRequestList
     */
    pullRequests: Array<AppPreviewPullRequest>;
}
/**
 * 
 * @export
 * @interface AppRoute
 */
export interface AppRoute {
    /**
     * 
     * @type {number}
     * @memberof AppRoute
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof AppRoute
     */
    host: string;
    /**
     * 
     * @type {string}
     * @memberof AppRoute
     */
    path: string;
    /**
     * 
     * @type {string}
     * @memberof AppRoute
     */
    pathType: string;
    /**
     * 
     * @type {string}
     * @memberof AppRoute
     */
    action: string;
    /**
     * 
     * @type {string}
     * @memberof AppRoute
     */
    redirectScheme?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppRoute
     */
    redirectHost?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppRoute
     */
    redirectPath?: string | null;
    /**
     * 
     * @type {number}
     * @memberof AppRoute
     */
    redirectStatusCode?: number | null;
    /**
     * 
     * @type {string}
     * @memberof AppRoute
     */
    status: string;
    /**
     * 
     * @type {string}
     * @memberof AppRoute
     */
    attachmentStatus: AppRouteAttachmentStatusEnum;
    /**
     * 
     * @type {string}
     * @memberof AppRoute
     */
    attachmentCheckedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppRoute
     */
    attachmentError?: string | null;
    /**
     * The uptime check of this route's domain, shared by all routes of the domain. Null when the domain can't be checked, which covers routes Wodby manages, wildcard domains and routes behind App Access.
     * @type {AppRouteUptimeCheck}
     * @memberof AppRoute
     */
    uptimeCheck?: AppRouteUptimeCheck | null;
    /**
     * 
     * @type {boolean}
     * @memberof AppRoute
     */
    disabled: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppRoute
     */
    main: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppRoute
     */
    primary: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppRoute
     */
    _private: boolean;
    /**
     * Whether Wodby generates and manages the route.
     * @type {boolean}
     * @memberof AppRoute
     */
    readonly technical: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppRoute
     */
    appInstanceId: number;
    /**
     * 
     * @type {number}
     * @memberof AppRoute
     */
    appServiceId: number;
    /**
     * 
     * @type {number}
     * @memberof AppRoute
     */
    portId: number;
    /**
     * 
     * @type {Cert}
     * @memberof AppRoute
     */
    cert?: Cert | null;
    /**
     * 
     * @type {string}
     * @memberof AppRoute
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppRoute
     */
    updatedAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppRoute
     */
    lastSyncedAt?: string | null;
}


/**
 * @export
 */
export const AppRouteAttachmentStatusEnum = {
    Unknown: 'UNKNOWN',
    Checking: 'CHECKING',
    AwaitingDns: 'AWAITING_DNS',
    NotConnected: 'NOT_CONNECTED',
    Connected: 'CONNECTED',
    Error: 'ERROR'
} as const;
export type AppRouteAttachmentStatusEnum = typeof AppRouteAttachmentStatusEnum[keyof typeof AppRouteAttachmentStatusEnum];

/**
 * 
 * @export
 * @interface AppRouteSetting
 */
export interface AppRouteSetting {
    /**
     * 
     * @type {number}
     * @memberof AppRouteSetting
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppRouteSetting
     */
    appInstanceId: number;
    /**
     * 
     * @type {number}
     * @memberof AppRouteSetting
     */
    routeId: number;
    /**
     * 
     * @type {boolean}
     * @memberof AppRouteSetting
     */
    _default: boolean;
    /**
     * 
     * @type {AppRouteSettingName}
     * @memberof AppRouteSetting
     */
    name: AppRouteSettingName;
    /**
     * 
     * @type {string}
     * @memberof AppRouteSetting
     */
    value: string;
    /**
     * 
     * @type {string}
     * @memberof AppRouteSetting
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppRouteSetting
     */
    updatedAt: string;
}


/**
 * 
 * @export
 * @interface AppRouteSettingInput
 */
export interface AppRouteSettingInput {
    /**
     * 
     * @type {AppRouteSettingName}
     * @memberof AppRouteSettingInput
     */
    name: AppRouteSettingName;
    /**
     * 
     * @type {string}
     * @memberof AppRouteSettingInput
     */
    value: string;
}



/**
 * ORIGIN_ACCESS is any (default) or cloudflare. It applies to the whole domain, so every path must use the same value. cloudflare makes the domain accept HTTPS only from Cloudflare with Authenticated Origin Pulls and requires HTTPS_REDIRECT true.
 * @export
 */
export const AppRouteSettingName = {
    HttpsRedirect: 'HTTPS_REDIRECT',
    NoIndex: 'NO_INDEX',
    RequestBodySize: 'REQUEST_BODY_SIZE',
    SessionAffinity: 'SESSION_AFFINITY',
    PathRewrite: 'PATH_REWRITE',
    Hsts: 'HSTS',
    RequestTimeout: 'REQUEST_TIMEOUT',
    BackendRequestTimeout: 'BACKEND_REQUEST_TIMEOUT',
    RateLimitPerIp: 'RATE_LIMIT_PER_IP',
    RateLimitTotal: 'RATE_LIMIT_TOTAL',
    OriginAccess: 'ORIGIN_ACCESS'
} as const;
export type AppRouteSettingName = typeof AppRouteSettingName[keyof typeof AppRouteSettingName];


/**
 * 
 * @export
 */
export const AppRouteSettingSource = {
    AppDefault: 'APP_DEFAULT',
    ServiceDefault: 'SERVICE_DEFAULT',
    RouteOverride: 'ROUTE_OVERRIDE'
} as const;
export type AppRouteSettingSource = typeof AppRouteSettingSource[keyof typeof AppRouteSettingSource];

/**
 * 
 * @export
 * @interface AppRouteSettingsInput
 */
export interface AppRouteSettingsInput {
    /**
     * The complete list of settings. A setting left out is removed.
     * @type {Array<AppRouteSettingInput>}
     * @memberof AppRouteSettingsInput
     */
    settings: Array<AppRouteSettingInput>;
}
/**
 * 
 * @export
 * @interface AppRouteTLSInput
 */
export interface AppRouteTLSInput {
    /**
     * 
     * @type {string}
     * @memberof AppRouteTLSInput
     */
    mode: AppRouteTLSInputModeEnum;
    /**
     * Required only when mode is CUSTOM.
     * @type {number}
     * @memberof AppRouteTLSInput
     */
    certId?: number | null;
}


/**
 * @export
 */
export const AppRouteTLSInputModeEnum = {
    None: 'NONE',
    LetsEncrypt: 'LETS_ENCRYPT',
    Custom: 'CUSTOM'
} as const;
export type AppRouteTLSInputModeEnum = typeof AppRouteTLSInputModeEnum[keyof typeof AppRouteTLSInputModeEnum];

/**
 * 
 * @export
 * @interface AppRouteUptimeCheck
 */
export interface AppRouteUptimeCheck {
    /**
     * 
     * @type {boolean}
     * @memberof AppRouteUptimeCheck
     */
    enabled: boolean;
    /**
     * The path, optionally with a query, requested instead of the route's own path. Null requests the route's path.
     * @type {string}
     * @memberof AppRouteUptimeCheck
     */
    path?: string | null;
    /**
     * Whether only 2xx and 3xx answers count as up. Otherwise any answer below 500 does.
     * @type {boolean}
     * @memberof AppRouteUptimeCheck
     */
    requireSuccess: boolean;
    /**
     * UNKNOWN until the domain has passed a check. PAUSED means the domain has been down for 7 days and is checked once an hour.
     * @type {string}
     * @memberof AppRouteUptimeCheck
     */
    state: AppRouteUptimeCheckStateEnum;
    /**
     * Why the domain isn't checked right now, null while it is. When several apply, the one most directly in the customer's hands is given.
     * @type {string}
     * @memberof AppRouteUptimeCheck
     */
    inactiveReason?: AppRouteUptimeCheckInactiveReasonEnum | null;
    /**
     * When the domain was first seen pointing somewhere. Checks start after this.
     * @type {string}
     * @memberof AppRouteUptimeCheck
     */
    resolvedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppRouteUptimeCheck
     */
    lastCheckedAt?: string | null;
    /**
     * 
     * @type {number}
     * @memberof AppRouteUptimeCheck
     */
    lastStatusCode?: number | null;
    /**
     * 
     * @type {string}
     * @memberof AppRouteUptimeCheck
     */
    lastErrorKind?: string | null;
    /**
     * 
     * @type {number}
     * @memberof AppRouteUptimeCheck
     */
    lastResponseMs?: number | null;
    /**
     * 
     * @type {string}
     * @memberof AppRouteUptimeCheck
     */
    downSince?: string | null;
}


/**
 * @export
 */
export const AppRouteUptimeCheckStateEnum = {
    Unknown: 'UNKNOWN',
    Up: 'UP',
    Down: 'DOWN',
    Paused: 'PAUSED'
} as const;
export type AppRouteUptimeCheckStateEnum = typeof AppRouteUptimeCheckStateEnum[keyof typeof AppRouteUptimeCheckStateEnum];

/**
 * @export
 */
export const AppRouteUptimeCheckInactiveReasonEnum = {
    SwitchedOff: 'SWITCHED_OFF',
    Plan: 'PLAN',
    EnvironmentUnavailable: 'ENVIRONMENT_UNAVAILABLE',
    MaintenanceMode: 'MAINTENANCE_MODE',
    RoutesDisabled: 'ROUTES_DISABLED',
    NotResolved: 'NOT_RESOLVED'
} as const;
export type AppRouteUptimeCheckInactiveReasonEnum = typeof AppRouteUptimeCheckInactiveReasonEnum[keyof typeof AppRouteUptimeCheckInactiveReasonEnum];

/**
 * 
 * @export
 * @interface AppRouteUptimeCheckInput
 */
export interface AppRouteUptimeCheckInput {
    /**
     * Switching a check on needs a paid plan and one of the organization's included checks.
     * @type {boolean}
     * @memberof AppRouteUptimeCheckInput
     */
    enabled?: boolean;
    /**
     * A path, optionally with a query, to request instead of the route's own path. An empty string goes back to the route's path.
     * @type {string}
     * @memberof AppRouteUptimeCheckInput
     */
    path?: string;
    /**
     * Whether only 2xx and 3xx answers count as up. Otherwise any answer below 500 does.
     * @type {boolean}
     * @memberof AppRouteUptimeCheckInput
     */
    requireSuccess?: boolean;
}
/**
 * 
 * @export
 * @interface AppService
 */
export interface AppService {
    /**
     * 
     * @type {number}
     * @memberof AppService
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof AppService
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppService
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof AppService
     */
    type: string;
    /**
     * 
     * @type {string}
     * @memberof AppService
     */
    status: string;
    /**
     * 
     * @type {number}
     * @memberof AppService
     */
    replicas: number;
    /**
     * 
     * @type {AppServiceScalability}
     * @memberof AppService
     */
    scalability?: AppServiceScalability | null;
    /**
     * 
     * @type {string}
     * @memberof AppService
     */
    version: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppService
     */
    main: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppService
     */
    disabled: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppService
     */
    external: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppService
     */
    required: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppService
     */
    needsRebuild: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppService
     */
    needsRedeploy: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppService
     */
    stackState: AppServiceStackStateEnum;
    /**
     * 
     * @type {boolean}
     * @memberof AppService
     */
    configurationReady: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppService
     */
    buildSourceBoilerplate?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppService
     */
    ciPolicy: AppServiceCiPolicyEnum;
    /**
     * 
     * @type {number}
     * @memberof AppService
     */
    effectiveCiIntegrationId?: number | null;
    /**
     * 
     * @type {Array<AppServiceConfigurationIssue>}
     * @memberof AppService
     */
    configurationIssues: Array<AppServiceConfigurationIssue>;
    /**
     * 
     * @type {number}
     * @memberof AppService
     */
    appInstanceId: number;
    /**
     * 
     * @type {number}
     * @memberof AppService
     */
    serviceRevId: number;
    /**
     * 
     * @type {number}
     * @memberof AppService
     */
    parentAppServiceId?: number | null;
    /**
     * 
     * @type {ServiceDeploymentConfiguration}
     * @memberof AppService
     */
    deploymentConfiguration: ServiceDeploymentConfiguration;
    /**
     * 
     * @type {string}
     * @memberof AppService
     */
    icon?: string;
    /**
     * True when the app service's version has reached its end of life.
     * @type {boolean}
     * @memberof AppService
     */
    eol?: boolean;
    /**
     * How the app service gets its source code to build, public, clone or connect. Null when it is not built from source.
     * @type {string}
     * @memberof AppService
     */
    buildSourceType?: string | null;
    /**
     * The service derivative the app service runs. Null for the service itself.
     * @type {string}
     * @memberof AppService
     */
    derivative?: string | null;
    /**
     * 
     * @type {number}
     * @memberof AppService
     */
    gitRepoId?: number | null;
    /**
     * Workspace code mounts of the service, with its settings resolved in the paths. Empty without a workspace contract.
     * @type {Array<AppServiceWorkspaceMount>}
     * @memberof AppService
     */
    workspaceMounts?: Array<AppServiceWorkspaceMount>;
    /**
     * The database the app service uses on a provider-managed database server.
     * @type {number}
     * @memberof AppService
     */
    databaseDbId?: number | null;
    /**
     * The database user the app service connects as on a provider-managed database server.
     * @type {number}
     * @memberof AppService
     */
    databaseUserId?: number | null;
    /**
     * What this app environment set differently from the stack service the app service was created from, such as a setting value, an extra variable or another link target. Only names are returned, never values. Returned only by GET /app-services/{id}.
     * @type {Array<AppServiceCustomization>}
     * @memberof AppService
     */
    customizations?: Array<AppServiceCustomization>;
    /**
     * 
     * @type {string}
     * @memberof AppService
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppService
     */
    updatedAt: string;
}


/**
 * @export
 */
export const AppServiceStackStateEnum = {
    Current: 'current',
    NeedsRebuild: 'needs_rebuild',
    NeedsRedeploy: 'needs_redeploy'
} as const;
export type AppServiceStackStateEnum = typeof AppServiceStackStateEnum[keyof typeof AppServiceStackStateEnum];

/**
 * @export
 */
export const AppServiceCiPolicyEnum = {
    Inherit: 'INHERIT',
    Wodby: 'WODBY',
    Integration: 'INTEGRATION'
} as const;
export type AppServiceCiPolicyEnum = typeof AppServiceCiPolicyEnum[keyof typeof AppServiceCiPolicyEnum];

/**
 * 
 * @export
 * @interface AppServiceAnnotation
 */
export interface AppServiceAnnotation {
    /**
     * 
     * @type {number}
     * @memberof AppServiceAnnotation
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceAnnotation
     */
    appServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceAnnotation
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceAnnotation
     */
    value: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceAnnotation
     */
    envType?: string | null;
    /**
     * 
     * @type {AppServiceAnnotationSource}
     * @memberof AppServiceAnnotation
     */
    source?: AppServiceAnnotationSource | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceAnnotation
     */
    createdAt?: string | null;
}
/**
 * 
 * @export
 * @interface AppServiceAnnotationSource
 */
export interface AppServiceAnnotationSource {
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceAnnotationSource
     */
    fromService: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceAnnotationSource
     */
    fromStack: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceAnnotationSource
     */
    fromWodby: boolean;
}
/**
 * 
 * @export
 * @interface AppServiceBuild
 */
export interface AppServiceBuild {
    /**
     * 
     * @type {number}
     * @memberof AppServiceBuild
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceBuild
     */
    status: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceBuild
     */
    image: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceBuild
     */
    imageDeleted: boolean;
    /**
     * True when the image was built from a Dockerfile that does not derive from the service image, so it no longer tracks service image updates.
     * @type {boolean}
     * @memberof AppServiceBuild
     */
    unmanagedImage: boolean;
    /**
     * Repository path of an author-provided Dockerfile. Empty when the build used a service-provided or generated Dockerfile.
     * @type {string}
     * @memberof AppServiceBuild
     */
    dockerfilePath: string;
    /**
     * SHA-256 of the Dockerfile that produced the image. Empty when the build did not report it.
     * @type {string}
     * @memberof AppServiceBuild
     */
    dockerfileHash: string;
    /**
     * 
     * @type {number}
     * @memberof AppServiceBuild
     */
    size: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceBuild
     */
    appServiceId: number;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceBuild
     */
    previouslyDeployed: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceBuild
     */
    currentlyDeployed: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppServiceBuild
     */
    currentBuildNumber?: number | null;
    /**
     * Latest vulnerability scan of this image. Images are scanned only while they are currently deployed. Omitted when the image was never scanned and is not deployed, when scanning is unavailable for the organization, and for builds nested in deployments.
     * @type {AppServiceBuildVulnerabilityScan}
     * @memberof AppServiceBuild
     */
    vulnerabilityScan?: AppServiceBuildVulnerabilityScan | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceBuild
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceBuild
     */
    updatedAt: string;
}
/**
 * 
 * @export
 * @interface AppServiceBuildArg
 */
export interface AppServiceBuildArg {
    /**
     * 
     * @type {string}
     * @memberof AppServiceBuildArg
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceBuildArg
     */
    value: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceBuildArg
     */
    secret: boolean;
}
/**
 * 
 * @export
 * @interface AppServiceBuildConfig
 */
export interface AppServiceBuildConfig {
    /**
     * 
     * @type {string}
     * @memberof AppServiceBuildConfig
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceBuildConfig
     */
    title: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceBuildConfig
     */
    managed: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceBuildConfig
     */
    main: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppServiceBuildConfig
     */
    image: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceBuildConfig
     */
    dockerfile?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceBuildConfig
     */
    dockerignore?: string | null;
    /**
     * Resolved subdirectory this build copies, applied under both the CI --from and --to paths. Empty means the whole context.
     * @type {string}
     * @memberof AppServiceBuildConfig
     */
    copySubdir: string;
    /**
     * 
     * @type {Array<AppServiceBuildArg>}
     * @memberof AppServiceBuildConfig
     */
    args?: Array<AppServiceBuildArg> | null;
}
/**
 * 
 * @export
 * @interface AppServiceBuildVulnerabilityScan
 */
export interface AppServiceBuildVulnerabilityScan {
    /**
     * 
     * @type {VulnerabilityScanStatus}
     * @memberof AppServiceBuildVulnerabilityScan
     */
    status: VulnerabilityScanStatus;
    /**
     * Counts from the last successful scan. A failed rescan keeps them.
     * @type {VulnerabilityCounts}
     * @memberof AppServiceBuildVulnerabilityScan
     */
    counts?: VulnerabilityCounts | null;
    /**
     * Time of the last successful scan.
     * @type {string}
     * @memberof AppServiceBuildVulnerabilityScan
     */
    scannedAt?: string | null;
    /**
     * Time of the latest scan attempt.
     * @type {string}
     * @memberof AppServiceBuildVulnerabilityScan
     */
    attemptedAt?: string | null;
    /**
     * Why the latest scan attempt failed.
     * @type {string}
     * @memberof AppServiceBuildVulnerabilityScan
     */
    error?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceBuildVulnerabilityScan
     */
    imageDigest?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceBuildVulnerabilityScan
     */
    platform?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceBuildVulnerabilityScan
     */
    scannerVersion?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceBuildVulnerabilityScan
     */
    databaseBuiltAt?: string | null;
    /**
     * Number of findings in the last successful scan.
     * @type {number}
     * @memberof AppServiceBuildVulnerabilityScan
     */
    findingsTotal: number;
}


/**
 * 
 * @export
 * @interface AppServiceCapacityPreflight
 */
export interface AppServiceCapacityPreflight {
    /**
     * Whether the proposed usage increase is permitted by the effective backend policy.
     * @type {boolean}
     * @memberof AppServiceCapacityPreflight
     */
    allowed: boolean;
    /**
     * Whether subscription capacity limits apply to this organization.
     * @type {boolean}
     * @memberof AppServiceCapacityPreflight
     */
    enforced: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppServiceCapacityPreflight
     */
    usage: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceCapacityPreflight
     */
    usageIncluded: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceCapacityPreflight
     */
    projectedUsage: number;
}
/**
 * 
 * @export
 * @interface AppServiceCapacityPreflightRequest
 */
export interface AppServiceCapacityPreflightRequest {
    /**
     * Number of enabled app services the operation would add.
     * @type {number}
     * @memberof AppServiceCapacityPreflightRequest
     */
    additionalUsage: number;
}
/**
 * 
 * @export
 * @interface AppServiceConfig
 */
export interface AppServiceConfig {
    /**
     * 
     * @type {number}
     * @memberof AppServiceConfig
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceConfig
     */
    appServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceConfig
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceConfig
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceConfig
     */
    config?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceConfig
     */
    disabled: boolean;
}
/**
 * 
 * @export
 * @interface AppServiceConfigurationIssue
 */
export interface AppServiceConfigurationIssue {
    /**
     * 
     * @type {number}
     * @memberof AppServiceConfigurationIssue
     */
    appServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceConfigurationIssue
     */
    appServiceName: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceConfigurationIssue
     */
    appServiceTitle: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceConfigurationIssue
     */
    code: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceConfigurationIssue
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceConfigurationIssue
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceConfigurationIssue
     */
    message: string;
}
/**
 * 
 * @export
 * @interface AppServiceContainer
 */
export interface AppServiceContainer {
    /**
     * 
     * @type {GPUResources}
     * @memberof AppServiceContainer
     */
    gpu?: GPUResources | null;
    /**
     * 
     * @type {number}
     * @memberof AppServiceContainer
     */
    id?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServiceContainer
     */
    appServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceContainer
     */
    workload: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceContainer
     */
    name: string;
    /**
     * 
     * @type {number}
     * @memberof AppServiceContainer
     */
    requestCPU?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServiceContainer
     */
    requestMem?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServiceContainer
     */
    limitCPU?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServiceContainer
     */
    limitMem?: number | null;
}
/**
 * 
 * @export
 * @interface AppServiceCronJob
 */
export interface AppServiceCronJob {
    /**
     * 
     * @type {number}
     * @memberof AppServiceCronJob
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceCronJob
     */
    appServiceId: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceCronJob
     */
    scheduleId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServiceCronJob
     */
    taskId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCronJob
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCronJob
     */
    command: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCronJob
     */
    status: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCronJob
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCronJob
     */
    updatedAt: string;
}
/**
 * 
 * @export
 * @interface AppServiceCronJobsResponse
 */
export interface AppServiceCronJobsResponse {
    /**
     * 
     * @type {Array<AppServiceCronJob>}
     * @memberof AppServiceCronJobsResponse
     */
    items: Array<AppServiceCronJob>;
    /**
     * 
     * @type {number}
     * @memberof AppServiceCronJobsResponse
     */
    totalCount: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceCronJobsResponse
     */
    nextPage?: number | null;
}
/**
 * 
 * @export
 * @interface AppServiceCronSchedule
 */
export interface AppServiceCronSchedule {
    /**
     * 
     * @type {number}
     * @memberof AppServiceCronSchedule
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceCronSchedule
     */
    appServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCronSchedule
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCronSchedule
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCronSchedule
     */
    crontab: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCronSchedule
     */
    command: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCronSchedule
     */
    workload?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceCronSchedule
     */
    disabled: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCronSchedule
     */
    envType?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCronSchedule
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCronSchedule
     */
    updatedAt: string;
}
/**
 * 
 * @export
 * @interface AppServiceCustomLink
 */
export interface AppServiceCustomLink {
    /**
     * 
     * @type {number}
     * @memberof AppServiceCustomLink
     */
    appServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCustomLink
     */
    name: string;
    /**
     * The values the link declares, in its order.
     * @type {Array<AppServiceCustomLinkValue>}
     * @memberof AppServiceCustomLink
     */
    values: Array<AppServiceCustomLinkValue>;
}
/**
 * 
 * @export
 * @interface AppServiceCustomLinkInput
 */
export interface AppServiceCustomLinkInput {
    /**
     * 
     * @type {Array<AppServiceCustomLinkInputValuesInner>}
     * @memberof AppServiceCustomLinkInput
     */
    values: Array<AppServiceCustomLinkInputValuesInner>;
}
/**
 * 
 * @export
 * @interface AppServiceCustomLinkInputValuesInner
 */
export interface AppServiceCustomLinkInputValuesInner {
    /**
     * 
     * @type {string}
     * @memberof AppServiceCustomLinkInputValuesInner
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCustomLinkInputValuesInner
     */
    value: string;
}
/**
 * 
 * @export
 * @interface AppServiceCustomLinkValue
 */
export interface AppServiceCustomLinkValue {
    /**
     * 
     * @type {string}
     * @memberof AppServiceCustomLinkValue
     */
    name: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceCustomLinkValue
     */
    secret: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceCustomLinkValue
     */
    hasValue: boolean;
    /**
     * The value; null for a secret value.
     * @type {string}
     * @memberof AppServiceCustomLinkValue
     */
    value: string | null;
}
/**
 * 
 * @export
 * @interface AppServiceCustomization
 */
export interface AppServiceCustomization {
    /**
     * The part of the app service where the customization is: general, resources, variables, helm, annotations, settings, links, integrations, volumes or configs.
     * @type {string}
     * @memberof AppServiceCustomization
     */
    section: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCustomization
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceCustomization
     */
    title: string;
}
/**
 * 
 * @export
 * @interface AppServiceDatabaseInput
 */
export interface AppServiceDatabaseInput {
    /**
     * 
     * @type {number}
     * @memberof AppServiceDatabaseInput
     */
    databaseId: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceDatabaseInput
     */
    databaseDbId?: number | null;
}
/**
 * 
 * @export
 * @interface AppServiceDeployment
 */
export interface AppServiceDeployment {
    /**
     * 
     * @type {number}
     * @memberof AppServiceDeployment
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceDeployment
     */
    jobName: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceDeployment
     */
    status: string;
    /**
     * 
     * @type {number}
     * @memberof AppServiceDeployment
     */
    appServiceId: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceDeployment
     */
    appServiceBuildId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServiceDeployment
     */
    previousAppServiceBuildId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceDeployment
     */
    buildSelectionKind: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceDeployment
     */
    skipPostDeployment: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceDeployment
     */
    force: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppServiceDeployment
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceDeployment
     */
    updatedAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceDeployment
     */
    startedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceDeployment
     */
    endedAt?: string | null;
}
/**
 * 
 * @export
 * @interface AppServiceDeploymentRequest
 */
export interface AppServiceDeploymentRequest {
    /**
     * 
     * @type {number}
     * @memberof AppServiceDeploymentRequest
     */
    appServiceId: number;
    /**
     * Build image to deploy for this service: the `id` of an item in an app build's `appServiceBuilds` that belongs to this service, not the app build `id`. A derivative service may name its parent service's build. Use `0` to start a new build. Required for services with a build source. To deploy every image of an app build, use `POST /app-builds/{id}/deploy` instead.
     * @type {number}
     * @memberof AppServiceDeploymentRequest
     */
    appServiceBuildId?: number | null;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceDeploymentRequest
     */
    skipPostDeployment?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceDeploymentRequest
     */
    force: boolean;
}
/**
 * 
 * @export
 * @interface AppServiceEnvVar
 */
export interface AppServiceEnvVar {
    /**
     * 
     * @type {number}
     * @memberof AppServiceEnvVar
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceEnvVar
     */
    appServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceEnvVar
     */
    workload: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceEnvVar
     */
    container: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceEnvVar
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceEnvVar
     */
    value: string;
    /**
     * 
     * @type {number}
     * @memberof AppServiceEnvVar
     */
    valueSecretId?: number | null;
    /**
     * 
     * @type {SecretStoreRef}
     * @memberof AppServiceEnvVar
     */
    secretStoreRef?: SecretStoreRef | null;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceEnvVar
     */
    runtime: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceEnvVar
     */
    build: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppServiceEnvVar
     */
    envType?: string | null;
    /**
     * 
     * @type {AppServiceEnvVarSource}
     * @memberof AppServiceEnvVar
     */
    source?: AppServiceEnvVarSource | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceEnvVar
     */
    createdAt?: string | null;
}
/**
 * 
 * @export
 * @interface AppServiceEnvVarSource
 */
export interface AppServiceEnvVarSource {
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceEnvVarSource
     */
    fromService: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceEnvVarSource
     */
    fromStack: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceEnvVarSource
     */
    fromWodby: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppServiceEnvVarSource
     */
    setting?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceEnvVarSource
     */
    link?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceEnvVarSource
     */
    integration?: string | null;
}
/**
 * 
 * @export
 * @interface AppServiceHelmValue
 */
export interface AppServiceHelmValue {
    /**
     * 
     * @type {number}
     * @memberof AppServiceHelmValue
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceHelmValue
     */
    appServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceHelmValue
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceHelmValue
     */
    value: string;
    /**
     * 
     * @type {number}
     * @memberof AppServiceHelmValue
     */
    valueSecretId?: number | null;
    /**
     * 
     * @type {AppServiceHelmValueSource}
     * @memberof AppServiceHelmValue
     */
    source?: AppServiceHelmValueSource | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceHelmValue
     */
    createdAt?: string | null;
}
/**
 * 
 * @export
 * @interface AppServiceHelmValueSource
 */
export interface AppServiceHelmValueSource {
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceHelmValueSource
     */
    fromService: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceHelmValueSource
     */
    fromStack: boolean;
}
/**
 * 
 * @export
 * @interface AppServiceInput
 */
export interface AppServiceInput {
    /**
     * 
     * @type {number}
     * @memberof AppServiceInput
     */
    replicas?: number | null;
    /**
     * 
     * @type {AppServiceScalabilityUpdateInput}
     * @memberof AppServiceInput
     */
    scalability?: AppServiceScalabilityUpdateInput;
    /**
     * 
     * @type {string}
     * @memberof AppServiceInput
     */
    version?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceInput
     */
    disabled?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceInput
     */
    main?: boolean | null;
    /**
     * 
     * @type {BuildSourceInput}
     * @memberof AppServiceInput
     */
    buildSource?: BuildSourceInput;
    /**
     * 
     * @type {ServiceDeploymentConfigurationInput}
     * @memberof AppServiceInput
     */
    deployment?: ServiceDeploymentConfigurationInput;
}
/**
 * 
 * @export
 * @interface AppServiceIntegration
 */
export interface AppServiceIntegration {
    /**
     * 
     * @type {number}
     * @memberof AppServiceIntegration
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceIntegration
     */
    appServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceIntegration
     */
    name: string;
    /**
     * 
     * @type {number}
     * @memberof AppServiceIntegration
     */
    integrationId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceIntegration
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceIntegration
     */
    updatedAt: string;
}
/**
 * 
 * @export
 * @interface AppServiceIntegrationInput
 */
export interface AppServiceIntegrationInput {
    /**
     * 
     * @type {string}
     * @memberof AppServiceIntegrationInput
     */
    name: string;
    /**
     * 
     * @type {Array<number>}
     * @memberof AppServiceIntegrationInput
     */
    integrationIds: Array<number>;
}
/**
 * 
 * @export
 * @interface AppServiceLink
 */
export interface AppServiceLink {
    /**
     * 
     * @type {number}
     * @memberof AppServiceLink
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceLink
     */
    appServiceId: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceLink
     */
    linkedAppServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceLink
     */
    name: string;
    /**
     * The linked app service is in another app environment, of the same app or another one.
     * @type {boolean}
     * @memberof AppServiceLink
     */
    crossApp: boolean;
    /**
     * The app environment of a linked app service in another environment; null otherwise.
     * @type {number}
     * @memberof AppServiceLink
     */
    targetAppInstanceId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceLink
     */
    targetAppInstanceName?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceLink
     */
    targetAppInstanceTitle?: string | null;
    /**
     * The app of a linked app service in another environment; null otherwise.
     * @type {number}
     * @memberof AppServiceLink
     */
    targetAppId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceLink
     */
    targetAppName?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceLink
     */
    targetAppTitle?: string | null;
}
/**
 * 
 * @export
 * @interface AppServiceLinkCandidate
 */
export interface AppServiceLinkCandidate {
    /**
     * 
     * @type {number}
     * @memberof AppServiceLinkCandidate
     */
    appServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceLinkCandidate
     */
    appServiceName: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceLinkCandidate
     */
    appServiceTitle: string;
    /**
     * The candidate is in another app environment.
     * @type {boolean}
     * @memberof AppServiceLinkCandidate
     */
    crossApp: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppServiceLinkCandidate
     */
    appId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceLinkCandidate
     */
    appTitle: string;
    /**
     * 
     * @type {number}
     * @memberof AppServiceLinkCandidate
     */
    appInstanceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceLinkCandidate
     */
    appInstanceTitle: string;
}
/**
 * 
 * @export
 * @interface AppServiceLinkInput
 */
export interface AppServiceLinkInput {
    /**
     * 
     * @type {number}
     * @memberof AppServiceLinkInput
     */
    linkedAppServiceId?: number | null;
}
/**
 * 
 * @export
 * @interface AppServicePod
 */
export interface AppServicePod {
    /**
     * 
     * @type {string}
     * @memberof AppServicePod
     */
    id: string;
    /**
     * 
     * @type {string}
     * @memberof AppServicePod
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppServicePod
     */
    workload: string;
    /**
     * 
     * @type {string}
     * @memberof AppServicePod
     */
    kubeWorkloadName: string;
    /**
     * 
     * @type {string}
     * @memberof AppServicePod
     */
    node?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServicePod
     */
    phase: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppServicePod
     */
    ready: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppServicePod
     */
    terminating: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppServicePod
     */
    reason?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServicePod
     */
    message?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServicePod
     */
    createdAt: string;
    /**
     * CPU cores in use.
     * @type {number}
     * @memberof AppServicePod
     */
    cpuUsage?: number | null;
    /**
     * Memory in use in bytes.
     * @type {number}
     * @memberof AppServicePod
     */
    memoryUsage?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServicePod
     */
    cpuRequest?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServicePod
     */
    memoryRequest?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServicePod
     */
    cpuLimit?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServicePod
     */
    memoryLimit?: number | null;
    /**
     * 
     * @type {Array<AppServicePodContainer>}
     * @memberof AppServicePod
     */
    containers: Array<AppServicePodContainer>;
    /**
     * The pod's conditions that aren't met and say why, such as PodScheduled with reason Unschedulable. Known secret values in messages are masked.
     * @type {Array<AppServicePodCondition>}
     * @memberof AppServicePod
     */
    conditions: Array<AppServicePodCondition>;
}
/**
 * A pod condition that isn't met.
 * @export
 * @interface AppServicePodCondition
 */
export interface AppServicePodCondition {
    /**
     * The condition, such as PodScheduled, Initialized, ContainersReady or Ready.
     * @type {string}
     * @memberof AppServicePodCondition
     */
    type: string;
    /**
     * False or Unknown.
     * @type {string}
     * @memberof AppServicePodCondition
     */
    status: string;
    /**
     * 
     * @type {string}
     * @memberof AppServicePodCondition
     */
    reason?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServicePodCondition
     */
    message?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServicePodCondition
     */
    lastTransitionTime?: string | null;
}
/**
 * 
 * @export
 * @interface AppServicePodContainer
 */
export interface AppServicePodContainer {
    /**
     * 
     * @type {string}
     * @memberof AppServicePodContainer
     */
    id: string;
    /**
     * 
     * @type {string}
     * @memberof AppServicePodContainer
     */
    name: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppServicePodContainer
     */
    primary: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppServicePodContainer
     */
    ready: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppServicePodContainer
     */
    restarts: number;
    /**
     * 
     * @type {string}
     * @memberof AppServicePodContainer
     */
    state: string;
    /**
     * 
     * @type {string}
     * @memberof AppServicePodContainer
     */
    reason?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServicePodContainer
     */
    message?: string | null;
    /**
     * 
     * @type {number}
     * @memberof AppServicePodContainer
     */
    exitCode?: number | null;
    /**
     * 
     * @type {string}
     * @memberof AppServicePodContainer
     */
    startedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServicePodContainer
     */
    finishedAt?: string | null;
    /**
     * Why the container's previous run ended, such as OOMKilled or Error. Null when it hasn't restarted.
     * @type {string}
     * @memberof AppServicePodContainer
     */
    lastTerminationReason?: string | null;
    /**
     * Exit code of the container's previous run. Null when it hasn't restarted.
     * @type {number}
     * @memberof AppServicePodContainer
     */
    lastExitCode?: number | null;
    /**
     * When the container's previous run ended. Null when it hasn't restarted.
     * @type {string}
     * @memberof AppServicePodContainer
     */
    lastFinishedAt?: string | null;
    /**
     * 
     * @type {number}
     * @memberof AppServicePodContainer
     */
    cpuUsage?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServicePodContainer
     */
    memoryUsage?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServicePodContainer
     */
    cpuRequest?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServicePodContainer
     */
    memoryRequest?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServicePodContainer
     */
    cpuLimit?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServicePodContainer
     */
    memoryLimit?: number | null;
}
/**
 * 
 * @export
 * @interface AppServiceScalability
 */
export interface AppServiceScalability {
    /**
     * 
     * @type {number}
     * @memberof AppServiceScalability
     */
    averageCPU: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceScalability
     */
    minReplicas: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceScalability
     */
    maxReplicas: number;
}
/**
 * 
 * @export
 * @interface AppServiceScalabilityUpdateInput
 */
export interface AppServiceScalabilityUpdateInput {
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceScalabilityUpdateInput
     */
    enabled: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppServiceScalabilityUpdateInput
     */
    averageCPU?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServiceScalabilityUpdateInput
     */
    minReplicas?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServiceScalabilityUpdateInput
     */
    maxReplicas?: number | null;
}
/**
 * 
 * @export
 * @interface AppServiceSetting
 */
export interface AppServiceSetting {
    /**
     * 
     * @type {number}
     * @memberof AppServiceSetting
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceSetting
     */
    appServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceSetting
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceSetting
     */
    value: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceSetting
     */
    secret: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceSetting
     */
    hasValue: boolean;
    /**
     * 
     * @type {string}
     * @memberof AppServiceSetting
     */
    _var: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceSetting
     */
    runtime: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceSetting
     */
    build: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppServiceSetting
     */
    fromSettingId?: number | null;
}
/**
 * 
 * @export
 * @interface AppServiceSettingInput
 */
export interface AppServiceSettingInput {
    /**
     * 
     * @type {string}
     * @memberof AppServiceSettingInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceSettingInput
     */
    value: string;
}
/**
 * 
 * @export
 * @interface AppServiceToken
 */
export interface AppServiceToken {
    /**
     * 
     * @type {number}
     * @memberof AppServiceToken
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceToken
     */
    appServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceToken
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceToken
     */
    value: string;
    /**
     * 
     * @type {number}
     * @memberof AppServiceToken
     */
    valueSecretId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceToken
     */
    envType?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AppServiceToken
     */
    createdAt: string;
}
/**
 * 
 * @export
 * @interface AppServiceVolume
 */
export interface AppServiceVolume {
    /**
     * 
     * @type {number}
     * @memberof AppServiceVolume
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppServiceVolume
     */
    appServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceVolume
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof AppServiceVolume
     */
    path: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceVolume
     */
    shared: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceVolume
     */
    readOnly: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppServiceVolume
     */
    size: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceVolume
     */
    configuredStorageClassName?: string | null;
    /**
     * 
     * @type {Array<string>}
     * @memberof AppServiceVolume
     */
    effectiveStorageClassNames: Array<string>;
    /**
     * 
     * @type {string}
     * @memberof AppServiceVolume
     */
    storageClassStatus: AppServiceVolumeStorageClassStatusEnum;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceVolume
     */
    storageClassSelectable: boolean;
    /**
     * 
     * @type {number}
     * @memberof AppServiceVolume
     */
    fromVolumeId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof AppServiceVolume
     */
    storageAppServiceId?: number | null;
}


/**
 * @export
 */
export const AppServiceVolumeStorageClassStatusEnum = {
    Current: 'current',
    Mismatch: 'mismatch',
    Mixed: 'mixed',
    Unknown: 'unknown',
    Unavailable: 'unavailable'
} as const;
export type AppServiceVolumeStorageClassStatusEnum = typeof AppServiceVolumeStorageClassStatusEnum[keyof typeof AppServiceVolumeStorageClassStatusEnum];

/**
 * 
 * @export
 * @interface AppServiceVolumeStorageClassState
 */
export interface AppServiceVolumeStorageClassState {
    /**
     * 
     * @type {number}
     * @memberof AppServiceVolumeStorageClassState
     */
    volumeId: number;
    /**
     * 
     * @type {string}
     * @memberof AppServiceVolumeStorageClassState
     */
    configuredStorageClassName?: string | null;
    /**
     * 
     * @type {Array<string>}
     * @memberof AppServiceVolumeStorageClassState
     */
    effectiveStorageClassNames: Array<string>;
    /**
     * 
     * @type {string}
     * @memberof AppServiceVolumeStorageClassState
     */
    status: string;
}
/**
 * 
 * @export
 * @interface AppServiceWorkspaceMount
 */
export interface AppServiceWorkspaceMount {
    /**
     * 
     * @type {string}
     * @memberof AppServiceWorkspaceMount
     */
    name: string;
    /**
     * Absolute path in the container.
     * @type {string}
     * @memberof AppServiceWorkspaceMount
     */
    path: string;
    /**
     * Directory of the checkout that is mounted; empty for the whole repository.
     * @type {string}
     * @memberof AppServiceWorkspaceMount
     */
    subPath: string;
    /**
     * 
     * @type {boolean}
     * @memberof AppServiceWorkspaceMount
     */
    readOnly: boolean;
}
/**
 * 
 * @export
 * @interface AppSettings
 */
export interface AppSettings {
    /**
     * 
     * @type {AppPreviewEnvironmentsSettings}
     * @memberof AppSettings
     */
    previewEnvironments: AppPreviewEnvironmentsSettings;
}
/**
 * 
 * @export
 * @interface AppSettingsInput
 */
export interface AppSettingsInput {
    /**
     * 
     * @type {AppPreviewEnvironmentsSettingsInput}
     * @memberof AppSettingsInput
     */
    previewEnvironments?: AppPreviewEnvironmentsSettingsInput;
}

/**
 * When an automatic stack upgrade deploys the app services it changes. in_window deploys them right after the upgrade. next_deployment applies the upgrade without deploying; the environment's next deployment from a build deploys the changed stateless services, and services that keep data, or anything still waiting after maxDeferralDays, are deployed in the next upgrade window or by a manual deployment. Omitted in input keeps the current rollout.
 * @export
 */
export const AppStackAutoUpgradeRollout = {
    InWindow: 'in_window',
    NextDeployment: 'next_deployment'
} as const;
export type AppStackAutoUpgradeRollout = typeof AppStackAutoUpgradeRollout[keyof typeof AppStackAutoUpgradeRollout];

/**
 * 
 * @export
 * @interface AppVulnerabilityIgnore
 */
export interface AppVulnerabilityIgnore {
    /**
     * 
     * @type {number}
     * @memberof AppVulnerabilityIgnore
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof AppVulnerabilityIgnore
     */
    appId: number;
    /**
     * 
     * @type {string}
     * @memberof AppVulnerabilityIgnore
     */
    vulnerabilityId: string;
    /**
     * 
     * @type {string}
     * @memberof AppVulnerabilityIgnore
     */
    packageName: string;
    /**
     * 
     * @type {string}
     * @memberof AppVulnerabilityIgnore
     */
    reason?: string;
    /**
     * 
     * @type {string}
     * @memberof AppVulnerabilityIgnore
     */
    createdAt: string;
}
/**
 * 
 * @export
 * @interface AppVulnerabilityIgnoreInput
 */
export interface AppVulnerabilityIgnoreInput {
    /**
     * Vulnerability ID as reported by the scan, such as CVE-2024-12345.
     * @type {string}
     * @memberof AppVulnerabilityIgnoreInput
     */
    vulnerabilityId: string;
    /**
     * Name of the vulnerable package as reported by the scan.
     * @type {string}
     * @memberof AppVulnerabilityIgnoreInput
     */
    packageName: string;
    /**
     * Why the vulnerability is accepted.
     * @type {string}
     * @memberof AppVulnerabilityIgnoreInput
     */
    reason?: string;
}
/**
 * 
 * @export
 * @interface AutomationTimeWindow
 */
export interface AutomationTimeWindow {
    /**
     * 
     * @type {string}
     * @memberof AutomationTimeWindow
     */
    start: string;
    /**
     * 
     * @type {string}
     * @memberof AutomationTimeWindow
     */
    end: string;
    /**
     * 
     * @type {string}
     * @memberof AutomationTimeWindow
     */
    timeZone: string;
    /**
     * 
     * @type {Array<string>}
     * @memberof AutomationTimeWindow
     */
    days: Array<AutomationTimeWindowDaysEnum>;
}


/**
 * @export
 */
export const AutomationTimeWindowDaysEnum = {
    Monday: 'MONDAY',
    Tuesday: 'TUESDAY',
    Wednesday: 'WEDNESDAY',
    Thursday: 'THURSDAY',
    Friday: 'FRIDAY',
    Saturday: 'SATURDAY',
    Sunday: 'SUNDAY'
} as const;
export type AutomationTimeWindowDaysEnum = typeof AutomationTimeWindowDaysEnum[keyof typeof AutomationTimeWindowDaysEnum];

/**
 * 
 * @export
 * @interface AutomationTimeWindowInput
 */
export interface AutomationTimeWindowInput {
    /**
     * Set to false to remove the configured time window.
     * @type {boolean}
     * @memberof AutomationTimeWindowInput
     */
    enabled: boolean;
    /**
     * 
     * @type {string}
     * @memberof AutomationTimeWindowInput
     */
    start?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AutomationTimeWindowInput
     */
    end?: string | null;
    /**
     * 
     * @type {string}
     * @memberof AutomationTimeWindowInput
     */
    timeZone?: string | null;
    /**
     * Selected weekdays. Omit for every day. Overnight windows use the day on which the window starts.
     * @type {Array<string>}
     * @memberof AutomationTimeWindowInput
     */
    days?: Array<AutomationTimeWindowInputDaysEnum> | null;
}


/**
 * @export
 */
export const AutomationTimeWindowInputDaysEnum = {
    Monday: 'MONDAY',
    Tuesday: 'TUESDAY',
    Wednesday: 'WEDNESDAY',
    Thursday: 'THURSDAY',
    Friday: 'FRIDAY',
    Saturday: 'SATURDAY',
    Sunday: 'SUNDAY'
} as const;
export type AutomationTimeWindowInputDaysEnum = typeof AutomationTimeWindowInputDaysEnum[keyof typeof AutomationTimeWindowInputDaysEnum];

/**
 * 
 * @export
 * @interface Backup
 */
export interface Backup {
    /**
     * 
     * @type {number}
     * @memberof Backup
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof Backup
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof Backup
     */
    status: string;
    /**
     * 
     * @type {number}
     * @memberof Backup
     */
    appInstanceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Backup
     */
    appServiceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Backup
     */
    databaseId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Backup
     */
    databaseDbId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Backup
     */
    backupPresetId?: number | null;
    /**
     * 
     * @type {boolean}
     * @memberof Backup
     */
    manual: boolean;
    /**
     * Storage integration that owns the backup. Null identifies Wodby's built-in blob storage.
     * @type {number}
     * @memberof Backup
     */
    integrationId: number | null;
    /**
     * Region used by Wodby Blob Storage. Null for third-party storage and legacy backups.
     * @type {string}
     * @memberof Backup
     */
    blobStorageRegion?: BackupBlobStorageRegionEnum | null;
    /**
     * 
     * @type {number}
     * @memberof Backup
     */
    taskId?: number | null;
    /**
     * Final stored archive size in bytes. Null when the size has not been recorded.
     * @type {number}
     * @memberof Backup
     */
    size?: number | null;
    /**
     * Whether the stored backup file has been permanently removed.
     * @type {boolean}
     * @memberof Backup
     */
    fileDeleted: boolean;
    /**
     * Whether the backup file can be permanently removed now.
     * @type {boolean}
     * @memberof Backup
     */
    canVoidFile: boolean;
    /**
     * 
     * @type {Array<BackupOption>}
     * @memberof Backup
     */
    options: Array<BackupOption>;
    /**
     * 
     * @type {string}
     * @memberof Backup
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof Backup
     */
    updatedAt: string;
    /**
     * 
     * @type {string}
     * @memberof Backup
     */
    startedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof Backup
     */
    endedAt?: string | null;
}


/**
 * @export
 */
export const BackupBlobStorageRegionEnum = {
    Eu: 'eu',
    Us: 'us'
} as const;
export type BackupBlobStorageRegionEnum = typeof BackupBlobStorageRegionEnum[keyof typeof BackupBlobStorageRegionEnum];

/**
 * 
 * @export
 * @interface BackupDownload
 */
export interface BackupDownload {
    /**
     * 
     * @type {string}
     * @memberof BackupDownload
     */
    url: string;
    /**
     * 
     * @type {string}
     * @memberof BackupDownload
     */
    expiresAt: string;
}
/**
 * 
 * @export
 * @interface BackupOption
 */
export interface BackupOption {
    /**
     * 
     * @type {string}
     * @memberof BackupOption
     */
    name: string;
    /**
     * 
     * @type {Array<string>}
     * @memberof BackupOption
     */
    values: Array<string>;
}
/**
 * 
 * @export
 * @interface BackupPreset
 */
export interface BackupPreset {
    /**
     * 
     * @type {number}
     * @memberof BackupPreset
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof BackupPreset
     */
    appInstanceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof BackupPreset
     */
    appServiceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof BackupPreset
     */
    databaseId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof BackupPreset
     */
    databaseDbId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof BackupPreset
     */
    orgId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof BackupPreset
     */
    envId?: number | null;
    /**
     * 
     * @type {Array<string>}
     * @memberof BackupPreset
     */
    envTypes: Array<BackupPresetEnvTypesEnum>;
    /**
     * 
     * @type {string}
     * @memberof BackupPreset
     */
    backupCategory: BackupPresetBackupCategoryEnum;
    /**
     * Organization-wide presets only. Projects whose apps and databases the preset backs up; empty means every project.
     * @type {Array<number>}
     * @memberof BackupPreset
     */
    projectIds: Array<number>;
    /**
     * 
     * @type {string}
     * @memberof BackupPreset
     */
    backupName?: string | null;
    /**
     * 
     * @type {number}
     * @memberof BackupPreset
     */
    integrationId: number;
    /**
     * 
     * @type {string}
     * @memberof BackupPreset
     */
    bucket: string;
    /**
     * 
     * @type {string}
     * @memberof BackupPreset
     */
    storageClass?: string | null;
    /**
     * Region used by Wodby Blob Storage. Null for third-party storage and legacy presets.
     * @type {string}
     * @memberof BackupPreset
     */
    blobStorageRegion?: BackupPresetBlobStorageRegionEnum | null;
    /**
     * 
     * @type {Array<BackupOption>}
     * @memberof BackupPreset
     */
    options: Array<BackupOption>;
    /**
     * 
     * @type {boolean}
     * @memberof BackupPreset
     */
    override: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof BackupPreset
     */
    auto: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof BackupPreset
     */
    disabled: boolean;
    /**
     * 
     * @type {string}
     * @memberof BackupPreset
     */
    crontab?: string | null;
    /**
     * 
     * @type {AutomationTimeWindow}
     * @memberof BackupPreset
     */
    timeWindow?: AutomationTimeWindow;
    /**
     * 
     * @type {number}
     * @memberof BackupPreset
     */
    duration?: number | null;
    /**
     * 
     * @type {string}
     * @memberof BackupPreset
     */
    nextRunAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof BackupPreset
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof BackupPreset
     */
    updatedAt: string;
}


/**
 * @export
 */
export const BackupPresetEnvTypesEnum = {
    Dev: 'dev',
    Feature: 'feature',
    Test: 'test',
    Staging: 'staging',
    Prod: 'prod'
} as const;
export type BackupPresetEnvTypesEnum = typeof BackupPresetEnvTypesEnum[keyof typeof BackupPresetEnvTypesEnum];

/**
 * @export
 */
export const BackupPresetBackupCategoryEnum = {
    Any: 'any',
    Files: 'files',
    Database: 'database'
} as const;
export type BackupPresetBackupCategoryEnum = typeof BackupPresetBackupCategoryEnum[keyof typeof BackupPresetBackupCategoryEnum];

/**
 * @export
 */
export const BackupPresetBlobStorageRegionEnum = {
    Eu: 'eu',
    Us: 'us'
} as const;
export type BackupPresetBlobStorageRegionEnum = typeof BackupPresetBlobStorageRegionEnum[keyof typeof BackupPresetBlobStorageRegionEnum];

/**
 * 
 * @export
 * @interface BackupsResponse
 */
export interface BackupsResponse {
    /**
     * 
     * @type {Array<Backup>}
     * @memberof BackupsResponse
     */
    items: Array<Backup>;
    /**
     * 
     * @type {number}
     * @memberof BackupsResponse
     */
    totalCount: number;
    /**
     * 
     * @type {number}
     * @memberof BackupsResponse
     */
    nextPage?: number | null;
}

/**
 * 
 * @export
 */
export const BillingSubscriptionStatus = {
    Active: 'ACTIVE',
    Expired: 'EXPIRED',
    Creating: 'CREATING',
    Updating: 'UPDATING',
    Errored: 'ERRORED',
    Renewing: 'RENEWING',
    Canceling: 'CANCELING'
} as const;
export type BillingSubscriptionStatus = typeof BillingSubscriptionStatus[keyof typeof BillingSubscriptionStatus];

/**
 * How long images of unused builds are kept in the Wodby container registry before they are voided.
 * @export
 * @interface BuildImageCleanupSettings
 */
export interface BuildImageCleanupSettings {
    /**
     * Age after which images of unused builds are voided automatically. never disables the cleanup.
     * @type {string}
     * @memberof BuildImageCleanupSettings
     */
    retention: BuildImageCleanupSettingsRetentionEnum;
}


/**
 * @export
 */
export const BuildImageCleanupSettingsRetentionEnum = {
    Never: 'never',
    OneMonth: 'one_month',
    ThreeMonths: 'three_months',
    SixMonths: 'six_months',
    OneYear: 'one_year'
} as const;
export type BuildImageCleanupSettingsRetentionEnum = typeof BuildImageCleanupSettingsRetentionEnum[keyof typeof BuildImageCleanupSettingsRetentionEnum];

/**
 * 
 * @export
 * @interface BuildImageCleanupSettingsInput
 */
export interface BuildImageCleanupSettingsInput {
    /**
     * 
     * @type {string}
     * @memberof BuildImageCleanupSettingsInput
     */
    retention: BuildImageCleanupSettingsInputRetentionEnum;
}


/**
 * @export
 */
export const BuildImageCleanupSettingsInputRetentionEnum = {
    Never: 'never',
    OneMonth: 'one_month',
    ThreeMonths: 'three_months',
    SixMonths: 'six_months',
    OneYear: 'one_year'
} as const;
export type BuildImageCleanupSettingsInputRetentionEnum = typeof BuildImageCleanupSettingsInputRetentionEnum[keyof typeof BuildImageCleanupSettingsInputRetentionEnum];

/**
 * 
 * @export
 * @interface BuildSourceInput
 */
export interface BuildSourceInput {
    /**
     * 
     * @type {string}
     * @memberof BuildSourceInput
     */
    buildSourceType: string;
    /**
     * 
     * @type {string}
     * @memberof BuildSourceInput
     */
    boilerplate?: string | null;
    /**
     * 
     * @type {string}
     * @memberof BuildSourceInput
     */
    newRepoName?: string | null;
    /**
     * 
     * @type {number}
     * @memberof BuildSourceInput
     */
    integrationId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof BuildSourceInput
     */
    remoteGitRepoId?: string | null;
    /**
     * 
     * @type {string}
     * @memberof BuildSourceInput
     */
    gitRef?: string | null;
    /**
     * 
     * @type {string}
     * @memberof BuildSourceInput
     */
    gitRefType?: string | null;
}
/**
 * 
 * @export
 * @interface BulkAppRouteOperationInput
 */
export interface BulkAppRouteOperationInput {
    /**
     * 
     * @type {number}
     * @memberof BulkAppRouteOperationInput
     */
    appEnvironmentId: number;
    /**
     * Routes of the app environment to change.
     * @type {Array<number>}
     * @memberof BulkAppRouteOperationInput
     */
    routeIds: Array<number>;
    /**
     * 
     * @type {string}
     * @memberof BulkAppRouteOperationInput
     */
    operation: BulkAppRouteOperationInputOperationEnum;
}


/**
 * @export
 */
export const BulkAppRouteOperationInputOperationEnum = {
    Enable: 'enable',
    Disable: 'disable',
    Delete: 'delete'
} as const;
export type BulkAppRouteOperationInputOperationEnum = typeof BulkAppRouteOperationInputOperationEnum[keyof typeof BulkAppRouteOperationInputOperationEnum];

/**
 * 
 * @export
 * @interface Cert
 */
export interface Cert {
    /**
     * 
     * @type {number}
     * @memberof Cert
     */
    id: number;
    /**
     * 
     * @type {boolean}
     * @memberof Cert
     */
    custom: boolean;
    /**
     * Human-readable certificate authority name parsed from uploaded certificates, or the managed issuer identifier.
     * @type {string}
     * @memberof Cert
     */
    issuer: string;
    /**
     * 
     * @type {string}
     * @memberof Cert
     */
    domain: string;
    /**
     * 
     * @type {Array<string>}
     * @memberof Cert
     */
    dnsNames: Array<string>;
    /**
     * 
     * @type {Array<number>}
     * @memberof Cert
     */
    routeIds: Array<number>;
    /**
     * 
     * @type {string}
     * @memberof Cert
     */
    fingerprint?: string | null;
    /**
     * 
     * @type {string}
     * @memberof Cert
     */
    keyType: string;
    /**
     * 
     * @type {number}
     * @memberof Cert
     */
    keyLength: number;
    /**
     * 
     * @type {string}
     * @memberof Cert
     */
    status: string;
    /**
     * 
     * @type {number}
     * @memberof Cert
     */
    appInstanceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Cert
     */
    appServiceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Cert
     */
    databaseId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof Cert
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof Cert
     */
    updatedAt: string;
    /**
     * 
     * @type {string}
     * @memberof Cert
     */
    issuedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof Cert
     */
    renewsAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof Cert
     */
    expiresAt?: string | null;
}
/**
 * 
 * @export
 * @interface CloudGPU
 */
export interface CloudGPU {
    /**
     * 
     * @type {string}
     * @memberof CloudGPU
     */
    manufacturer: string;
    /**
     * 
     * @type {string}
     * @memberof CloudGPU
     */
    model: string;
    /**
     * 
     * @type {number}
     * @memberof CloudGPU
     */
    count: number;
    /**
     * Memory per device in MiB; absent when the provider does not report it.
     * @type {number}
     * @memberof CloudGPU
     */
    memoryMiB?: number | null;
}
/**
 * 
 * @export
 * @interface CloudMachineType
 */
export interface CloudMachineType {
    /**
     * 
     * @type {string}
     * @memberof CloudMachineType
     */
    name?: string;
    /**
     * 
     * @type {number}
     * @memberof CloudMachineType
     */
    cpu?: number;
    /**
     * 
     * @type {number}
     * @memberof CloudMachineType
     */
    mem?: number;
    /**
     * 
     * @type {number}
     * @memberof CloudMachineType
     */
    disk?: number;
    /**
     * 
     * @type {boolean}
     * @memberof CloudMachineType
     */
    sharedCPU?: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof CloudMachineType
     */
    available?: boolean;
    /**
     * 
     * @type {string}
     * @memberof CloudMachineType
     */
    family?: string;
    /**
     * 
     * @type {number}
     * @memberof CloudMachineType
     */
    minStorageSize?: number | null;
    /**
     * 
     * @type {number}
     * @memberof CloudMachineType
     */
    maxStorageSize?: number | null;
    /**
     * 
     * @type {number}
     * @memberof CloudMachineType
     */
    minIOPS?: number | null;
    /**
     * 
     * @type {number}
     * @memberof CloudMachineType
     */
    maxIOPS?: number | null;
    /**
     * 
     * @type {number}
     * @memberof CloudMachineType
     */
    defaultIOPS?: number | null;
    /**
     * 
     * @type {Array<{ [key: string]: any; }>}
     * @memberof CloudMachineType
     */
    storageOptions?: Array<{ [key: string]: any; }>;
    /**
     * Provider-reported devices. This does not guarantee driver setup or spare capacity.
     * @type {Array<CloudGPU>}
     * @memberof CloudMachineType
     */
    gpus?: Array<CloudGPU> | null;
}
/**
 * 
 * @export
 * @interface Cluster
 */
export interface Cluster {
    /**
     * 
     * @type {number}
     * @memberof Cluster
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof Cluster
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof Cluster
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof Cluster
     */
    status: string;
    /**
     * 
     * @type {boolean}
     * @memberof Cluster
     */
    serverless: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof Cluster
     */
    demo: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof Cluster
     */
    wodby: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof Cluster
     */
    k3s: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof Cluster
     */
    singleNode: boolean;
    /**
     * 
     * @type {string}
     * @memberof Cluster
     */
    version?: string | null;
    /**
     * Whether the cluster's Kubernetes version has reached its end of life. Always false for Wodby Cloud and serverless clusters and for versions Wodby has no lifecycle data for.
     * @type {boolean}
     * @memberof Cluster
     */
    kubernetesVersionEol: boolean;
    /**
     * When the cluster's Kubernetes version reaches or reached its end of life, when known.
     * @type {string}
     * @memberof Cluster
     */
    kubernetesVersionEolDate?: string | null;
    /**
     * 
     * @type {string}
     * @memberof Cluster
     */
    infraVersion: string;
    /**
     * 
     * @type {number}
     * @memberof Cluster
     */
    minNodeCount?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Cluster
     */
    maxNodeCount?: number | null;
    /**
     * How many pods each node of a K3s cluster runs at most. Absent when it can't be changed: the cluster isn't k3s, or its infrastructure hasn't been upgraded to set it yet.
     * @type {number}
     * @memberof Cluster
     */
    k3sMaxPods?: number | null;
    /**
     * 
     * @type {ClusterNodePool}
     * @memberof Cluster
     */
    gpuNodePool?: ClusterNodePool | null;
    /**
     * 
     * @type {number}
     * @memberof Cluster
     */
    lastNodesReady?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Cluster
     */
    lastNodesTotal?: number | null;
    /**
     * 
     * @type {string}
     * @memberof Cluster
     */
    region?: string | null;
    /**
     * 
     * @type {string}
     * @memberof Cluster
     */
    zone?: string | null;
    /**
     * 
     * @type {Array<string>}
     * @memberof Cluster
     */
    ips?: Array<string> | null;
    /**
     * 
     * @type {string}
     * @memberof Cluster
     */
    hostname?: string | null;
    /**
     * 
     * @type {number}
     * @memberof Cluster
     */
    integrationId?: number | null;
    /**
     * Legacy internal environment entity ID. Use envType.
     * @type {number}
     * @memberof Cluster
     * @deprecated
     */
    envId: number;
    /**
     * 
     * @type {string}
     * @memberof Cluster
     */
    envType: ClusterEnvTypeEnum;
    /**
     * 
     * @type {string}
     * @memberof Cluster
     */
    envScope: ClusterEnvScopeEnum;
    /**
     * Legacy internal environment entity IDs. Use allowedEnvTypes.
     * @type {Array<number>}
     * @memberof Cluster
     * @deprecated
     */
    allowedEnvIds: Array<number>;
    /**
     * 
     * @type {Array<string>}
     * @memberof Cluster
     */
    allowedEnvTypes: Array<ClusterAllowedEnvTypesEnum>;
    /**
     * 
     * @type {number}
     * @memberof Cluster
     */
    orgId: number;
    /**
     * 
     * @type {string}
     * @memberof Cluster
     */
    ownershipScope: ClusterOwnershipScopeEnum;
    /**
     * 
     * @type {number}
     * @memberof Cluster
     */
    ownerProjectId?: number | null;
    /**
     * True when every project in the organization can use the resource without a project share.
     * @type {boolean}
     * @memberof Cluster
     */
    availableToAllProjects: boolean;
    /**
     * 
     * @type {ClusterCapabilities}
     * @memberof Cluster
     */
    capabilities: ClusterCapabilities;
    /**
     * 
     * @type {ClusterSettings}
     * @memberof Cluster
     */
    settings?: ClusterSettings;
    /**
     * 
     * @type {Array<StorageClass>}
     * @memberof Cluster
     */
    storageClasses?: Array<StorageClass> | null;
    /**
     * 
     * @type {string}
     * @memberof Cluster
     */
    storageClassesObservedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof Cluster
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof Cluster
     */
    updatedAt: string;
}


/**
 * @export
 */
export const ClusterEnvTypeEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type ClusterEnvTypeEnum = typeof ClusterEnvTypeEnum[keyof typeof ClusterEnvTypeEnum];

/**
 * @export
 */
export const ClusterEnvScopeEnum = {
    All: 'all',
    Selected: 'selected'
} as const;
export type ClusterEnvScopeEnum = typeof ClusterEnvScopeEnum[keyof typeof ClusterEnvScopeEnum];

/**
 * @export
 */
export const ClusterAllowedEnvTypesEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type ClusterAllowedEnvTypesEnum = typeof ClusterAllowedEnvTypesEnum[keyof typeof ClusterAllowedEnvTypesEnum];

/**
 * @export
 */
export const ClusterOwnershipScopeEnum = {
    Org: 'org',
    Project: 'project'
} as const;
export type ClusterOwnershipScopeEnum = typeof ClusterOwnershipScopeEnum[keyof typeof ClusterOwnershipScopeEnum];

/**
 * 
 * @export
 * @interface ClusterAutoInfrastructureComponentSettings
 */
export interface ClusterAutoInfrastructureComponentSettings {
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoInfrastructureComponentSettings
     */
    enabled: boolean;
    /**
     * 
     * @type {ClusterAutoUpgradeVersionPolicy}
     * @memberof ClusterAutoInfrastructureComponentSettings
     */
    versionPolicy?: ClusterAutoUpgradeVersionPolicy;
    /**
     * 
     * @type {AutomationTimeWindow}
     * @memberof ClusterAutoInfrastructureComponentSettings
     */
    timeWindow?: AutomationTimeWindow;
}
/**
 * 
 * @export
 * @interface ClusterAutoInfrastructureComponentSettingsInput
 */
export interface ClusterAutoInfrastructureComponentSettingsInput {
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoInfrastructureComponentSettingsInput
     */
    enabled?: boolean | null;
    /**
     * 
     * @type {ClusterAutoUpgradeVersionPolicyInput}
     * @memberof ClusterAutoInfrastructureComponentSettingsInput
     */
    versionPolicy?: ClusterAutoUpgradeVersionPolicyInput;
    /**
     * 
     * @type {AutomationTimeWindowInput}
     * @memberof ClusterAutoInfrastructureComponentSettingsInput
     */
    timeWindow?: AutomationTimeWindowInput;
}
/**
 * 
 * @export
 * @interface ClusterAutoInfrastructureUpgradeSettings
 */
export interface ClusterAutoInfrastructureUpgradeSettings {
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoInfrastructureUpgradeSettings
     */
    enabled: boolean;
    /**
     * 
     * @type {ClusterAutoInfrastructureComponentSettings}
     * @memberof ClusterAutoInfrastructureUpgradeSettings
     */
    infra?: ClusterAutoInfrastructureComponentSettings;
    /**
     * 
     * @type {ClusterAutoInfrastructureComponentSettings}
     * @memberof ClusterAutoInfrastructureUpgradeSettings
     */
    apps?: ClusterAutoInfrastructureComponentSettings;
}
/**
 * 
 * @export
 * @interface ClusterAutoInfrastructureUpgradeSettingsInput
 */
export interface ClusterAutoInfrastructureUpgradeSettingsInput {
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoInfrastructureUpgradeSettingsInput
     */
    enabled: boolean;
    /**
     * 
     * @type {ClusterAutoInfrastructureComponentSettingsInput}
     * @memberof ClusterAutoInfrastructureUpgradeSettingsInput
     */
    infra?: ClusterAutoInfrastructureComponentSettingsInput;
    /**
     * 
     * @type {ClusterAutoInfrastructureComponentSettingsInput}
     * @memberof ClusterAutoInfrastructureUpgradeSettingsInput
     */
    apps?: ClusterAutoInfrastructureComponentSettingsInput;
}
/**
 * Automatic Kubernetes version upgrades. Kubernetes versions are 1.MINOR.PATCH, so there is no major upgrade. A newer provider build of the same version, such as 1.36.5-do.1 to 1.36.5-do.2, counts as a patch. When there is no version upgrade to start, the same policy and window apply the cluster's component updates, such as Cilium on K3s and EKS add-ons, unless includeComponentUpdates is off; an update within the component's minor counts as a patch. On by default for K3s clusters, which are upgraded in place. Off by default for managed clusters, because each upgrade replaces their nodes and restarts every pod. Always disabled for Wodby Cloud and serverless clusters. Turning it on is refused for a single-node managed cluster with custom domains, because each upgrade changes its public IP; a policy that was already on starts nothing while the cluster has them.
 * @export
 * @interface ClusterAutoKubernetesUpgradeSettings
 */
export interface ClusterAutoKubernetesUpgradeSettings {
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoKubernetesUpgradeSettings
     */
    enabled: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoKubernetesUpgradeSettings
     */
    allowPatch: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoKubernetesUpgradeSettings
     */
    allowMinor: boolean;
    /**
     * Holds an allowed minor upgrade until the current minor reaches upstream end of life.
     * @type {boolean}
     * @memberof ClusterAutoKubernetesUpgradeSettings
     */
    minorOnlyAfterEndOfLife: boolean;
    /**
     * When an upgrade may start. Absent means any time.
     * @type {AutomationTimeWindow}
     * @memberof ClusterAutoKubernetesUpgradeSettings
     */
    timeWindow?: AutomationTimeWindow;
    /**
     * Also applies the cluster's component updates when there is no version upgrade to start, under the same policy and window. On by default.
     * @type {boolean}
     * @memberof ClusterAutoKubernetesUpgradeSettings
     */
    includeComponentUpdates: boolean;
}
/**
 * Omitted fields keep their current values.
 * @export
 * @interface ClusterAutoKubernetesUpgradeSettingsInput
 */
export interface ClusterAutoKubernetesUpgradeSettingsInput {
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoKubernetesUpgradeSettingsInput
     */
    enabled?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoKubernetesUpgradeSettingsInput
     */
    allowPatch?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoKubernetesUpgradeSettingsInput
     */
    allowMinor?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoKubernetesUpgradeSettingsInput
     */
    minorOnlyAfterEndOfLife?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoKubernetesUpgradeSettingsInput
     */
    includeComponentUpdates?: boolean | null;
    /**
     * A window with enabled false lets upgrades start at any time.
     * @type {AutomationTimeWindowInput}
     * @memberof ClusterAutoKubernetesUpgradeSettingsInput
     */
    timeWindow?: AutomationTimeWindowInput;
}
/**
 * 
 * @export
 * @interface ClusterAutoUpgradeVersionPolicy
 */
export interface ClusterAutoUpgradeVersionPolicy {
    /**
     * Allow newer infrastructure app stack revisions that keep the same stable semantic version. Ignored for cluster-level infrastructure versions.
     * @type {boolean}
     * @memberof ClusterAutoUpgradeVersionPolicy
     */
    allowSameVersion: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoUpgradeVersionPolicy
     */
    allowPatch: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoUpgradeVersionPolicy
     */
    allowMinor: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoUpgradeVersionPolicy
     */
    allowMajor: boolean;
}
/**
 * 
 * @export
 * @interface ClusterAutoUpgradeVersionPolicyInput
 */
export interface ClusterAutoUpgradeVersionPolicyInput {
    /**
     * Allow newer infrastructure app stack revisions that keep the same stable semantic version. Ignored for cluster-level infrastructure versions.
     * @type {boolean}
     * @memberof ClusterAutoUpgradeVersionPolicyInput
     */
    allowSameVersion?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoUpgradeVersionPolicyInput
     */
    allowPatch?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoUpgradeVersionPolicyInput
     */
    allowMinor?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof ClusterAutoUpgradeVersionPolicyInput
     */
    allowMajor?: boolean | null;
}
/**
 * 
 * @export
 * @interface ClusterCapabilities
 */
export interface ClusterCapabilities {
    /**
     * Whether this cluster uses Envoy Gateway for application routing.
     * @type {boolean}
     * @memberof ClusterCapabilities
     */
    envoyGateway: boolean;
    /**
     * Whether this cluster supports routes with the REDIRECT action.
     * @type {boolean}
     * @memberof ClusterCapabilities
     */
    redirectRoutes: boolean;
}
/**
 * 
 * @export
 * @interface ClusterCapabilityPolicy
 */
export interface ClusterCapabilityPolicy {
    /**
     * 
     * @type {boolean}
     * @memberof ClusterCapabilityPolicy
     */
    autoInstall: boolean;
    /**
     * Approved immutable stack revision IDs for discovery and optional installation.
     * @type {Set<number>}
     * @memberof ClusterCapabilityPolicy
     */
    stackRevisionIds: Set<number>;
}
/**
 * 
 * @export
 * @interface ClusterComponent
 */
export interface ClusterComponent {
    /**
     * 
     * @type {string}
     * @memberof ClusterComponent
     */
    name: string;
    /**
     * The image tag or reported version as published; empty for an image referenced only by digest.
     * @type {string}
     * @memberof ClusterComponent
     */
    version: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterComponent
     */
    source: ClusterComponentSourceEnum;
    /**
     * Who can update the component. wodby is installed by Wodby outside an app, such as Cilium on K3s; infra_app runs in an infrastructure app; k3s comes with the K3s release; provider is run by the managed Kubernetes provider; host is the operating system of a server you run; and other was installed outside Wodby or is not recognized.
     * @type {string}
     * @memberof ClusterComponent
     */
    manager: ClusterComponentManagerEnum;
    /**
     * Empty for node components, as are workloadKind, workload, container, image and imageDigest.
     * @type {string}
     * @memberof ClusterComponent
     */
    namespace: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterComponent
     */
    workloadKind: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterComponent
     */
    workload: string;
    /**
     * Container names, separated by commas when a workload runs several from one image.
     * @type {string}
     * @memberof ClusterComponent
     */
    container: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterComponent
     */
    image: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterComponent
     */
    imageDigest: string;
    /**
     * Running pods, or nodes for a node component.
     * @type {number}
     * @memberof ClusterComponent
     */
    count: number;
    /**
     * 
     * @type {string}
     * @memberof ClusterComponent
     */
    observedAt: string;
    /**
     * Whether the component needs anything. update_available means Wodby can apply a newer version, and latestVersion and updatePath say which version and how. bundled follows the cluster's Kubernetes version, infra_app is reported by its infrastructure app, and unknown means the check could not run or Wodby has nothing to offer.
     * @type {string}
     * @memberof ClusterComponent
     */
    status: ClusterComponentStatusEnum;
    /**
     * The version an available update would apply.
     * @type {string}
     * @memberof ClusterComponent
     */
    latestVersion?: string;
    /**
     * The operation that updates the component.
     * @type {string}
     * @memberof ClusterComponent
     */
    updatePath?: ClusterComponentUpdatePathEnum;
}


/**
 * @export
 */
export const ClusterComponentSourceEnum = {
    Pod: 'pod',
    Node: 'node'
} as const;
export type ClusterComponentSourceEnum = typeof ClusterComponentSourceEnum[keyof typeof ClusterComponentSourceEnum];

/**
 * @export
 */
export const ClusterComponentManagerEnum = {
    Wodby: 'wodby',
    InfraApp: 'infra_app',
    K3s: 'k3s',
    Provider: 'provider',
    Host: 'host',
    Other: 'other'
} as const;
export type ClusterComponentManagerEnum = typeof ClusterComponentManagerEnum[keyof typeof ClusterComponentManagerEnum];

/**
 * @export
 */
export const ClusterComponentStatusEnum = {
    UpToDate: 'up_to_date',
    UpdateAvailable: 'update_available',
    Bundled: 'bundled',
    ProviderManaged: 'provider_managed',
    InfraApp: 'infra_app',
    CustomerManaged: 'customer_managed',
    Unknown: 'unknown'
} as const;
export type ClusterComponentStatusEnum = typeof ClusterComponentStatusEnum[keyof typeof ClusterComponentStatusEnum];

/**
 * @export
 */
export const ClusterComponentUpdatePathEnum = {
    KubernetesVersion: 'kubernetes_version',
    InfrastructureVersion: 'infrastructure_version',
    InfraApps: 'infra_apps',
    ComponentUpdate: 'component_update',
    RecycleNodes: 'recycle_nodes'
} as const;
export type ClusterComponentUpdatePathEnum = typeof ClusterComponentUpdatePathEnum[keyof typeof ClusterComponentUpdatePathEnum];

/**
 * 
 * @export
 * @interface ClusterComponentUpdate
 */
export interface ClusterComponentUpdate {
    /**
     * cilium upgrades the Cilium release on a K3s cluster; provider_addon asks the provider to update an add-on.
     * @type {string}
     * @memberof ClusterComponentUpdate
     */
    kind: ClusterComponentUpdateKindEnum;
    /**
     * Identifies the update within its cluster.
     * @type {string}
     * @memberof ClusterComponentUpdate
     */
    name: string;
    /**
     * Absent when the update replaces a copy the provider does not manage yet.
     * @type {string}
     * @memberof ClusterComponentUpdate
     */
    currentVersion?: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterComponentUpdate
     */
    targetVersion: string;
    /**
     * The names of the cluster components this update changes.
     * @type {Array<string>}
     * @memberof ClusterComponentUpdate
     */
    components: Array<string>;
    /**
     * What to expect while the update runs.
     * @type {string}
     * @memberof ClusterComponentUpdate
     */
    note?: string;
}


/**
 * @export
 */
export const ClusterComponentUpdateKindEnum = {
    Cilium: 'cilium',
    ProviderAddon: 'provider_addon'
} as const;
export type ClusterComponentUpdateKindEnum = typeof ClusterComponentUpdateKindEnum[keyof typeof ClusterComponentUpdateKindEnum];

/**
 * 
 * @export
 * @interface ClusterCreationResult
 */
export interface ClusterCreationResult {
    /**
     * 
     * @type {Cluster}
     * @memberof ClusterCreationResult
     */
    cluster: Cluster;
    /**
     * Task that provisions the cluster.
     * @type {number}
     * @memberof ClusterCreationResult
     */
    taskId?: number | null;
}
/**
 * Use envType and allowedEnvTypes. Legacy ID fields remain accepted but cannot be mixed with their type equivalents.
 * @export
 * @interface ClusterEnvironmentPolicyInput
 */
export interface ClusterEnvironmentPolicyInput {
    /**
     * 
     * @type {number}
     * @memberof ClusterEnvironmentPolicyInput
     * @deprecated
     */
    envId?: number;
    /**
     * 
     * @type {string}
     * @memberof ClusterEnvironmentPolicyInput
     */
    envType?: ClusterEnvironmentPolicyInputEnvTypeEnum;
    /**
     * 
     * @type {string}
     * @memberof ClusterEnvironmentPolicyInput
     */
    scope: ClusterEnvironmentPolicyInputScopeEnum;
    /**
     * 
     * @type {Array<number>}
     * @memberof ClusterEnvironmentPolicyInput
     * @deprecated
     */
    allowedEnvIds?: Array<number>;
    /**
     * 
     * @type {Array<string>}
     * @memberof ClusterEnvironmentPolicyInput
     */
    allowedEnvTypes?: Array<ClusterEnvironmentPolicyInputAllowedEnvTypesEnum>;
}


/**
 * @export
 */
export const ClusterEnvironmentPolicyInputEnvTypeEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type ClusterEnvironmentPolicyInputEnvTypeEnum = typeof ClusterEnvironmentPolicyInputEnvTypeEnum[keyof typeof ClusterEnvironmentPolicyInputEnvTypeEnum];

/**
 * @export
 */
export const ClusterEnvironmentPolicyInputScopeEnum = {
    All: 'all',
    Selected: 'selected'
} as const;
export type ClusterEnvironmentPolicyInputScopeEnum = typeof ClusterEnvironmentPolicyInputScopeEnum[keyof typeof ClusterEnvironmentPolicyInputScopeEnum];

/**
 * @export
 */
export const ClusterEnvironmentPolicyInputAllowedEnvTypesEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type ClusterEnvironmentPolicyInputAllowedEnvTypesEnum = typeof ClusterEnvironmentPolicyInputAllowedEnvTypesEnum[keyof typeof ClusterEnvironmentPolicyInputAllowedEnvTypesEnum];

/**
 * 
 * @export
 * @interface ClusterHostCheck
 */
export interface ClusterHostCheck {
    /**
     * Identifies the check, such as ipv4_options_filter or mptcp_disabled. More checks may be added.
     * @type {string}
     * @memberof ClusterHostCheck
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterHostCheck
     */
    title: string;
    /**
     * The security advisory the check protects against, such as CVE-2026-98432. Group checks by this field.
     * @type {string}
     * @memberof ClusterHostCheck
     */
    advisory: string;
    /**
     * Describes the advisory, such as Linux kernel TCP bug.
     * @type {string}
     * @memberof ClusterHostCheck
     */
    advisoryTitle: string;
    /**
     * The node the check is for. Each node of the cluster is listed; empty when the nodes have not been observed yet.
     * @type {string}
     * @memberof ClusterHostCheck
     */
    node: string;
    /**
     * Whether the protection is in place. unknown means the server hasn't reported the check, or its last report is more than two days old.
     * @type {string}
     * @memberof ClusterHostCheck
     */
    state: ClusterHostCheckStateEnum;
    /**
     * What the state means and what to do about it.
     * @type {string}
     * @memberof ClusterHostCheck
     */
    message: string;
    /**
     * The kernel release the server ran at the check; empty when it hasn't reported.
     * @type {string}
     * @memberof ClusterHostCheck
     */
    kernel: string;
    /**
     * When the server ran the check. Absent when it hasn't reported.
     * @type {string}
     * @memberof ClusterHostCheck
     */
    checkedAt?: string;
    /**
     * When Wodby read the report. Absent when the server hasn't reported.
     * @type {string}
     * @memberof ClusterHostCheck
     */
    observedAt?: string;
}


/**
 * @export
 */
export const ClusterHostCheckStateEnum = {
    Protected: 'protected',
    NotProtected: 'not_protected',
    Unknown: 'unknown'
} as const;
export type ClusterHostCheckStateEnum = typeof ClusterHostCheckStateEnum[keyof typeof ClusterHostCheckStateEnum];

/**
 * 
 * @export
 * @interface ClusterInfraAppUpgradeChangelog
 */
export interface ClusterInfraAppUpgradeChangelog {
    /**
     * 
     * @type {number}
     * @memberof ClusterInfraAppUpgradeChangelog
     */
    appInstanceId: number;
    /**
     * 
     * @type {string}
     * @memberof ClusterInfraAppUpgradeChangelog
     */
    appName: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterInfraAppUpgradeChangelog
     */
    appTitle: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterInfraAppUpgradeChangelog
     */
    previousStackVersion: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterInfraAppUpgradeChangelog
     */
    stackVersion: string;
    /**
     * 
     * @type {number}
     * @memberof ClusterInfraAppUpgradeChangelog
     */
    previousStackRevNumber: number;
    /**
     * 
     * @type {number}
     * @memberof ClusterInfraAppUpgradeChangelog
     */
    stackRevNumber: number;
    /**
     * 
     * @type {Array<ServiceRevisionChange>}
     * @memberof ClusterInfraAppUpgradeChangelog
     */
    serviceChanges: Array<ServiceRevisionChange>;
}
/**
 * 
 * @export
 * @interface ClusterKubernetesVulnerabilities
 */
export interface ClusterKubernetesVulnerabilities {
    /**
     * The upstream patch version the vulnerabilities apply to, such as 1.33.5.
     * @type {string}
     * @memberof ClusterKubernetesVulnerabilities
     */
    version: string;
    /**
     * 
     * @type {Array<ClusterKubernetesVulnerability>}
     * @memberof ClusterKubernetesVulnerabilities
     */
    vulnerabilities: Array<ClusterKubernetesVulnerability>;
}
/**
 * 
 * @export
 * @interface ClusterKubernetesVulnerability
 */
export interface ClusterKubernetesVulnerability {
    /**
     * The CVE ID, such as CVE-2024-10220, or the OSV ID when the vulnerability has no CVE.
     * @type {string}
     * @memberof ClusterKubernetesVulnerability
     */
    id: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterKubernetesVulnerability
     */
    summary: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterKubernetesVulnerability
     */
    severity: ClusterKubernetesVulnerabilitySeverityEnum;
    /**
     * The vulnerability's record at cve.org or osv.dev.
     * @type {string}
     * @memberof ClusterKubernetesVulnerability
     */
    url: string;
    /**
     * The closest upstream Kubernetes version that fixes the vulnerability. Absent when no fixed version is known.
     * @type {string}
     * @memberof ClusterKubernetesVulnerability
     */
    fixedIn?: string;
}


/**
 * @export
 */
export const ClusterKubernetesVulnerabilitySeverityEnum = {
    Critical: 'critical',
    High: 'high',
    Medium: 'medium',
    Low: 'low',
    Negligible: 'negligible',
    Unknown: 'unknown'
} as const;
export type ClusterKubernetesVulnerabilitySeverityEnum = typeof ClusterKubernetesVulnerabilitySeverityEnum[keyof typeof ClusterKubernetesVulnerabilitySeverityEnum];

/**
 * 
 * @export
 * @interface ClusterNode
 */
export interface ClusterNode {
    /**
     * 
     * @type {string}
     * @memberof ClusterNode
     */
    name: string;
    /**
     * 
     * @type {boolean}
     * @memberof ClusterNode
     */
    ready: boolean;
    /**
     * Whether the node accepts new pods. A node being drained, recycled or upgraded doesn't.
     * @type {boolean}
     * @memberof ClusterNode
     */
    schedulable: boolean;
    /**
     * The node's Kubernetes version, as its kubelet reports it.
     * @type {string}
     * @memberof ClusterNode
     */
    version: string;
    /**
     * The provider's machine type of the node, such as m6i.large, when the node reports it.
     * @type {string}
     * @memberof ClusterNode
     */
    machineType?: string;
    /**
     * The availability zone of the node, when the node reports it.
     * @type {string}
     * @memberof ClusterNode
     */
    zone?: string;
    /**
     * Whether the node belongs to the cluster's GPU node pool.
     * @type {boolean}
     * @memberof ClusterNode
     */
    gpuNodePool: boolean;
    /**
     * 
     * @type {string}
     * @memberof ClusterNode
     */
    internalIp?: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterNode
     */
    externalIp?: string;
    /**
     * 
     * @type {NodeCapacity}
     * @memberof ClusterNode
     */
    capacity: NodeCapacity;
    /**
     * 
     * @type {string}
     * @memberof ClusterNode
     */
    createdAt: string;
}
/**
 * An optional node pool of the cluster, such as the GPU node pool.
 * @export
 * @interface ClusterNodePool
 */
export interface ClusterNodePool {
    /**
     * 
     * @type {string}
     * @memberof ClusterNodePool
     */
    machineType: string;
    /**
     * 
     * @type {number}
     * @memberof ClusterNodePool
     */
    minNodeCount: number;
    /**
     * 
     * @type {number}
     * @memberof ClusterNodePool
     */
    maxNodeCount: number;
    /**
     * 
     * @type {number}
     * @memberof ClusterNodePool
     */
    nodeDiskSize?: number | null;
}
/**
 * An optional GPU node pool. Only machine types that report GPUs are accepted, and the provider must support GPU node pools.
 * @export
 * @interface ClusterNodePoolInput
 */
export interface ClusterNodePoolInput {
    /**
     * 
     * @type {string}
     * @memberof ClusterNodePoolInput
     */
    machineType: string;
    /**
     * Zero lets the pool scale down to no nodes where the provider supports it.
     * @type {number}
     * @memberof ClusterNodePoolInput
     */
    minNodeCount: number;
    /**
     * 
     * @type {number}
     * @memberof ClusterNodePoolInput
     */
    maxNodeCount: number;
    /**
     * Node disk size in GB. Required when the provider's node disk size is configurable.
     * @type {number}
     * @memberof ClusterNodePoolInput
     */
    nodeDiskSize?: number | null;
}
/**
 * 
 * @export
 * @interface ClusterSecurityAdvisory
 */
export interface ClusterSecurityAdvisory {
    /**
     * The advisory, such as CVE-2026-98432.
     * @type {string}
     * @memberof ClusterSecurityAdvisory
     */
    advisory: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterSecurityAdvisory
     */
    title: string;
    /**
     * mitigated or not_mitigated for a K3s cluster, by the protections Wodby keeps on its server. fixed or not_fixed for a managed cluster, by the node images its provider ships.
     * @type {string}
     * @memberof ClusterSecurityAdvisory
     */
    state: ClusterSecurityAdvisoryStateEnum;
    /**
     * The operation that fixes or mitigates the advisory. Absent when nothing is needed, or when the provider has no fixed node image yet.
     * @type {string}
     * @memberof ClusterSecurityAdvisory
     */
    action?: ClusterSecurityAdvisoryActionEnum;
    /**
     * Why the cluster is in this state and what to do about it.
     * @type {string}
     * @memberof ClusterSecurityAdvisory
     */
    message: string;
}


/**
 * @export
 */
export const ClusterSecurityAdvisoryStateEnum = {
    Mitigated: 'mitigated',
    NotMitigated: 'not_mitigated',
    Fixed: 'fixed',
    NotFixed: 'not_fixed'
} as const;
export type ClusterSecurityAdvisoryStateEnum = typeof ClusterSecurityAdvisoryStateEnum[keyof typeof ClusterSecurityAdvisoryStateEnum];

/**
 * @export
 */
export const ClusterSecurityAdvisoryActionEnum = {
    UpgradeInfrastructure: 'upgrade_infrastructure',
    RecycleNodes: 'recycle_nodes',
    UpdateKubernetes: 'update_kubernetes'
} as const;
export type ClusterSecurityAdvisoryActionEnum = typeof ClusterSecurityAdvisoryActionEnum[keyof typeof ClusterSecurityAdvisoryActionEnum];

/**
 * 
 * @export
 * @interface ClusterSettings
 */
export interface ClusterSettings {
    /**
     * 
     * @type {ClusterAutoInfrastructureUpgradeSettings}
     * @memberof ClusterSettings
     */
    autoInfrastructureUpgrade?: ClusterAutoInfrastructureUpgradeSettings;
    /**
     * 
     * @type {ClusterAutoKubernetesUpgradeSettings}
     * @memberof ClusterSettings
     */
    autoKubernetesUpgrade?: ClusterAutoKubernetesUpgradeSettings;
    /**
     * 
     * @type {ClusterCapabilityPolicy}
     * @memberof ClusterSettings
     */
    clusterCapabilities?: ClusterCapabilityPolicy;
}
/**
 * 
 * @export
 * @interface ClusterSettingsInput
 */
export interface ClusterSettingsInput {
    /**
     * 
     * @type {ClusterAutoInfrastructureUpgradeSettingsInput}
     * @memberof ClusterSettingsInput
     */
    autoInfrastructureUpgrade?: ClusterAutoInfrastructureUpgradeSettingsInput;
    /**
     * 
     * @type {ClusterAutoKubernetesUpgradeSettingsInput}
     * @memberof ClusterSettingsInput
     */
    autoKubernetesUpgrade?: ClusterAutoKubernetesUpgradeSettingsInput;
    /**
     * 
     * @type {ClusterCapabilityPolicy}
     * @memberof ClusterSettingsInput
     */
    clusterCapabilities?: ClusterCapabilityPolicy;
}
/**
 * 
 * @export
 * @interface ClusterVulnerabilitiesResponse
 */
export interface ClusterVulnerabilitiesResponse {
    /**
     * 
     * @type {Array<ClusterVulnerability>}
     * @memberof ClusterVulnerabilitiesResponse
     */
    items: Array<ClusterVulnerability>;
    /**
     * 
     * @type {number}
     * @memberof ClusterVulnerabilitiesResponse
     */
    totalCount: number;
    /**
     * 
     * @type {number}
     * @memberof ClusterVulnerabilitiesResponse
     */
    nextPage?: number;
    /**
     * 
     * @type {VulnerabilityCounts}
     * @memberof ClusterVulnerabilitiesResponse
     */
    counts: VulnerabilityCounts;
    /**
     * 
     * @type {Array<ClusterVulnerabilitySource>}
     * @memberof ClusterVulnerabilitiesResponse
     */
    sources: Array<ClusterVulnerabilitySource>;
    /**
     * Whether a vulnerability check of the cluster is waiting or running. Until it ends, the list shows the results of the checks that finished before it.
     * @type {boolean}
     * @memberof ClusterVulnerabilitiesResponse
     */
    scanning: boolean;
    /**
     * The cluster's critical and high vulnerabilities, not ignored, that a restart of its K3s servers fixes: the fix is installed and runs after the restart. Covers the whole cluster, whatever the filter.
     * @type {number}
     * @memberof ClusterVulnerabilitiesResponse
     */
    restartRequired: number;
    /**
     * The cluster's critical and high vulnerabilities, not ignored, that wait for a fix from an infrastructure image's maintainers. They aren't in counts. Covers the whole cluster, whatever the filter.
     * @type {number}
     * @memberof ClusterVulnerabilitiesResponse
     */
    waitingForUpstream: number;
}
/**
 * 
 * @export
 * @interface ClusterVulnerability
 */
export interface ClusterVulnerability {
    /**
     * The CVE ID when there is one, otherwise the advisory's own ID. Not unique: the same vulnerability is listed once per affected thing.
     * @type {string}
     * @memberof ClusterVulnerability
     */
    id: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterVulnerability
     */
    summary: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterVulnerability
     */
    component: ClusterVulnerabilityComponentEnum;
    /**
     * What is vulnerable, such as Kubernetes 1.35.10.
     * @type {string}
     * @memberof ClusterVulnerability
     */
    affected: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterVulnerability
     */
    severity: ClusterVulnerabilitySeverityEnum;
    /**
     * Whether the cluster is still exposed: not_fixed, not_mitigated or fixed_after_restart. Wodby's protections mitigate some vulnerabilities without fixing them. fixed_after_restart is a vulnerability of a K3s server's running kernel that the newer kernel installed on the server doesn't have; the server is exposed until it restarts into that kernel. waiting_for_upstream is a vulnerability of an infrastructure app's image that no upgrade Wodby can offer fixes yet; it needs a new release from the image's maintainers and isn't counted among those that need action.
     * @type {string}
     * @memberof ClusterVulnerability
     */
    state: ClusterVulnerabilityStateEnum;
    /**
     * What fixes or mitigates the vulnerability. update_server_packages and restart_server are done on the K3s server, not by Wodby: restart_server applies updates already installed on it, such as a new kernel. Absent when nothing is needed or no fix is available yet.
     * @type {string}
     * @memberof ClusterVulnerability
     */
    action?: ClusterVulnerabilityActionEnum;
    /**
     * The version that fixes the vulnerability. Absent when none is known.
     * @type {string}
     * @memberof ClusterVulnerability
     */
    fixedIn?: string;
    /**
     * The vulnerability's public record. Absent when Wodby has none.
     * @type {string}
     * @memberof ClusterVulnerability
     */
    url?: string;
    /**
     * Why the cluster is in this state, for vulnerabilities Wodby tracks itself and those a restart fixes.
     * @type {string}
     * @memberof ClusterVulnerability
     */
    message?: string;
    /**
     * Whether the cluster can ignore the vulnerability: true for findings of a scan and the known vulnerabilities of the Kubernetes version, false for the advisories Wodby tracks itself and notices such as an outdated node image.
     * @type {boolean}
     * @memberof ClusterVulnerability
     */
    ignorable: boolean;
    /**
     * Whether the cluster ignores the vulnerability. Ignored vulnerabilities are listed last.
     * @type {boolean}
     * @memberof ClusterVulnerability
     */
    ignored: boolean;
    /**
     * The ignore that matches an ignored vulnerability, or one marked ignoredBeforeUrgent. Absent otherwise.
     * @type {number}
     * @memberof ClusterVulnerability
     */
    ignoreId?: number;
    /**
     * Whether the vulnerability is on CISA's catalog of known exploited vulnerabilities.
     * @type {boolean}
     * @memberof ClusterVulnerability
     */
    exploited: boolean;
    /**
     * The EPSS probability that the vulnerability is exploited in the next 30 days, from 0 to 1. Absent when unknown.
     * @type {number}
     * @memberof ClusterVulnerability
     */
    epss?: number;
    /**
     * Whether the vulnerability raises the alert: it is known or likely to be exploited, or Wodby tracks it, as it does critical vulnerabilities in PHP and nginx before public databases list them.
     * @type {boolean}
     * @memberof ClusterVulnerability
     */
    urgent: boolean;
    /**
     * Whether the cluster ignored the vulnerability before it raised the alert. Such an ignore doesn't apply while the vulnerability raises the alert, so it counts until the cluster ignores it again.
     * @type {boolean}
     * @memberof ClusterVulnerability
     */
    ignoredBeforeUrgent: boolean;
}


/**
 * @export
 */
export const ClusterVulnerabilityComponentEnum = {
    OperatingSystem: 'operating_system',
    NodeImage: 'node_image',
    Kubernetes: 'kubernetes',
    InfrastructureApp: 'infrastructure_app'
} as const;
export type ClusterVulnerabilityComponentEnum = typeof ClusterVulnerabilityComponentEnum[keyof typeof ClusterVulnerabilityComponentEnum];

/**
 * @export
 */
export const ClusterVulnerabilitySeverityEnum = {
    Critical: 'critical',
    High: 'high',
    Medium: 'medium',
    Low: 'low',
    Negligible: 'negligible',
    Unknown: 'unknown'
} as const;
export type ClusterVulnerabilitySeverityEnum = typeof ClusterVulnerabilitySeverityEnum[keyof typeof ClusterVulnerabilitySeverityEnum];

/**
 * @export
 */
export const ClusterVulnerabilityStateEnum = {
    NotFixed: 'not_fixed',
    NotMitigated: 'not_mitigated',
    Mitigated: 'mitigated',
    Fixed: 'fixed',
    FixedAfterRestart: 'fixed_after_restart',
    WaitingForUpstream: 'waiting_for_upstream'
} as const;
export type ClusterVulnerabilityStateEnum = typeof ClusterVulnerabilityStateEnum[keyof typeof ClusterVulnerabilityStateEnum];

/**
 * @export
 */
export const ClusterVulnerabilityActionEnum = {
    UpdateKubernetes: 'update_kubernetes',
    UpgradeInfrastructure: 'upgrade_infrastructure',
    UpgradeInfrastructureApps: 'upgrade_infrastructure_apps',
    RecycleNodes: 'recycle_nodes',
    UpdateServerPackages: 'update_server_packages',
    RestartServer: 'restart_server'
} as const;
export type ClusterVulnerabilityActionEnum = typeof ClusterVulnerabilityActionEnum[keyof typeof ClusterVulnerabilityActionEnum];

/**
 * 
 * @export
 * @interface ClusterVulnerabilityIgnore
 */
export interface ClusterVulnerabilityIgnore {
    /**
     * 
     * @type {number}
     * @memberof ClusterVulnerabilityIgnore
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof ClusterVulnerabilityIgnore
     */
    clusterId: number;
    /**
     * 
     * @type {string}
     * @memberof ClusterVulnerabilityIgnore
     */
    vulnerabilityId: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterVulnerabilityIgnore
     */
    reason?: string;
    /**
     * 
     * @type {string}
     * @memberof ClusterVulnerabilityIgnore
     */
    createdAt: string;
}
/**
 * 
 * @export
 * @interface ClusterVulnerabilityIgnoreInput
 */
export interface ClusterVulnerabilityIgnoreInput {
    /**
     * Vulnerability ID as listed for the cluster, such as CVE-2024-12345.
     * @type {string}
     * @memberof ClusterVulnerabilityIgnoreInput
     */
    vulnerabilityId: string;
    /**
     * Why the vulnerability is accepted.
     * @type {string}
     * @memberof ClusterVulnerabilityIgnoreInput
     */
    reason?: string;
}
/**
 * 
 * @export
 * @interface ClusterVulnerabilitySource
 */
export interface ClusterVulnerabilitySource {
    /**
     * 
     * @type {string}
     * @memberof ClusterVulnerabilitySource
     */
    component: ClusterVulnerabilitySourceComponentEnum;
    /**
     * checked when the component's vulnerabilities are listed; failed keeps earlier results.
     * @type {string}
     * @memberof ClusterVulnerabilitySource
     */
    status: ClusterVulnerabilitySourceStatusEnum;
    /**
     * 
     * @type {string}
     * @memberof ClusterVulnerabilitySource
     */
    checkedAt?: string;
    /**
     * Why the check is pending or failed.
     * @type {string}
     * @memberof ClusterVulnerabilitySource
     */
    message?: string;
}


/**
 * @export
 */
export const ClusterVulnerabilitySourceComponentEnum = {
    OperatingSystem: 'operating_system',
    NodeImage: 'node_image',
    Kubernetes: 'kubernetes',
    InfrastructureApp: 'infrastructure_app'
} as const;
export type ClusterVulnerabilitySourceComponentEnum = typeof ClusterVulnerabilitySourceComponentEnum[keyof typeof ClusterVulnerabilitySourceComponentEnum];

/**
 * @export
 */
export const ClusterVulnerabilitySourceStatusEnum = {
    Checked: 'checked',
    Pending: 'pending',
    Failed: 'failed'
} as const;
export type ClusterVulnerabilitySourceStatusEnum = typeof ClusterVulnerabilitySourceStatusEnum[keyof typeof ClusterVulnerabilitySourceStatusEnum];

/**
 * 
 * @export
 * @interface ConfigOverrideInput
 */
export interface ConfigOverrideInput {
    /**
     * 
     * @type {string}
     * @memberof ConfigOverrideInput
     */
    config?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof ConfigOverrideInput
     */
    disabled?: boolean | null;
}
/**
 * 
 * @export
 * @interface CopyStackSettingsInput
 */
export interface CopyStackSettingsInput {
    /**
     * 
     * @type {StackAutoServiceRevisionUpdateSettingsInput}
     * @memberof CopyStackSettingsInput
     */
    autoServiceRevisionUpdate?: StackAutoServiceRevisionUpdateSettingsInput;
    /**
     * 
     * @type {StackAutoOriginUpdateSettingsInput}
     * @memberof CopyStackSettingsInput
     */
    autoOriginStackUpdate?: StackAutoOriginUpdateSettingsInput;
}
/**
 * App service IDs to build.
 * @export
 * @interface CreateBuildRequest
 */
export interface CreateBuildRequest {
    /**
     * 
     * @type {Array<number>}
     * @memberof CreateBuildRequest
     */
    appServiceIds: Array<number>;
}
/**
 * 
 * @export
 * @interface CreateDeploymentRequest
 */
export interface CreateDeploymentRequest {
    /**
     * 
     * @type {Array<AppServiceDeploymentRequest>}
     * @memberof CreateDeploymentRequest
     */
    services: Array<AppServiceDeploymentRequest>;
    /**
     * 
     * @type {boolean}
     * @memberof CreateDeploymentRequest
     */
    skipRollback?: boolean | null;
}
/**
 * 
 * @export
 * @interface CurrentUser
 */
export interface CurrentUser {
    /**
     * 
     * @type {number}
     * @memberof CurrentUser
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof CurrentUser
     */
    email: string;
    /**
     * 
     * @type {string}
     * @memberof CurrentUser
     */
    name: string;
    /**
     * 
     * @type {Array<Org>}
     * @memberof CurrentUser
     */
    orgs?: Array<Org>;
    /**
     * 
     * @type {boolean}
     * @memberof CurrentUser
     */
    twofa: boolean;
    /**
     * 
     * @type {Org}
     * @memberof CurrentUser
     */
    defaultOrg?: Org | null;
    /**
     * 
     * @type {Array<Project>}
     * @memberof CurrentUser
     */
    defaultProjects?: Array<Project>;
    /**
     * 
     * @type {string}
     * @memberof CurrentUser
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof CurrentUser
     */
    updatedAt: string;
}
/**
 * 
 * @export
 * @interface Database
 */
export interface Database {
    /**
     * 
     * @type {number}
     * @memberof Database
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof Database
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof Database
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof Database
     */
    type: string;
    /**
     * 
     * @type {string}
     * @memberof Database
     */
    kind: string;
    /**
     * 
     * @type {string}
     * @memberof Database
     */
    status: string;
    /**
     * 
     * @type {string}
     * @memberof Database
     */
    version: string;
    /**
     * 
     * @type {string}
     * @memberof Database
     */
    region?: string | null;
    /**
     * 
     * @type {string}
     * @memberof Database
     */
    zone?: string | null;
    /**
     * 
     * @type {number}
     * @memberof Database
     */
    replicas?: number;
    /**
     * Storage size in GB. Null when the database does not set one.
     * @type {number}
     * @memberof Database
     */
    storageSize?: number | null;
    /**
     * Provisioned storage IOPS. Null when the database does not set them.
     * @type {number}
     * @memberof Database
     */
    storageIOPS?: number | null;
    /**
     * 
     * @type {string}
     * @memberof Database
     */
    machineType?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof Database
     */
    highAvailability?: boolean;
    /**
     * True for a database that runs outside Wodby, such as a provider-managed database server.
     * @type {boolean}
     * @memberof Database
     */
    external?: boolean;
    /**
     * The database's ID at its provider.
     * @type {string}
     * @memberof Database
     */
    externalId?: string | null;
    /**
     * True when connections to the database use TLS.
     * @type {boolean}
     * @memberof Database
     */
    ssl?: boolean;
    /**
     * Host name for connections from outside the database's network. Null when the database has none.
     * @type {string}
     * @memberof Database
     */
    publicHost?: string | null;
    /**
     * 
     * @type {number}
     * @memberof Database
     */
    publicPort?: number | null;
    /**
     * Host name for connections from inside the database's network.
     * @type {string}
     * @memberof Database
     */
    privateHost?: string | null;
    /**
     * The cluster that runs the database.
     * @type {number}
     * @memberof Database
     */
    clusterId?: number | null;
    /**
     * The cluster whose network a provider-managed database is placed in.
     * @type {number}
     * @memberof Database
     */
    residedClusterId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Database
     */
    integrationId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Database
     */
    appServiceId?: number | null;
    /**
     * org when the organization owns the resource, project when one project owns it.
     * @type {string}
     * @memberof Database
     */
    ownershipScope: DatabaseOwnershipScopeEnum;
    /**
     * 
     * @type {number}
     * @memberof Database
     */
    ownerProjectId?: number | null;
    /**
     * Legacy internal environment entity ID. Use envType.
     * @type {number}
     * @memberof Database
     * @deprecated
     */
    envId: number;
    /**
     * 
     * @type {string}
     * @memberof Database
     */
    envType: DatabaseEnvTypeEnum;
    /**
     * 
     * @type {number}
     * @memberof Database
     */
    orgId: number;
    /**
     * 
     * @type {string}
     * @memberof Database
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof Database
     */
    updatedAt: string;
}


/**
 * @export
 */
export const DatabaseOwnershipScopeEnum = {
    Org: 'org',
    Project: 'project'
} as const;
export type DatabaseOwnershipScopeEnum = typeof DatabaseOwnershipScopeEnum[keyof typeof DatabaseOwnershipScopeEnum];

/**
 * @export
 */
export const DatabaseEnvTypeEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type DatabaseEnvTypeEnum = typeof DatabaseEnvTypeEnum[keyof typeof DatabaseEnvTypeEnum];

/**
 * 
 * @export
 * @interface DatabaseCharset
 */
export interface DatabaseCharset {
    /**
     * 
     * @type {string}
     * @memberof DatabaseCharset
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof DatabaseCharset
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof DatabaseCharset
     */
    defaultCollation: string;
    /**
     * 
     * @type {boolean}
     * @memberof DatabaseCharset
     */
    _default: boolean;
}
/**
 * 
 * @export
 * @interface DatabaseDB
 */
export interface DatabaseDB {
    /**
     * 
     * @type {number}
     * @memberof DatabaseDB
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof DatabaseDB
     */
    databaseId?: number;
    /**
     * 
     * @type {string}
     * @memberof DatabaseDB
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof DatabaseDB
     */
    collation: string;
    /**
     * 
     * @type {string}
     * @memberof DatabaseDB
     */
    charset: string;
    /**
     * 
     * @type {string}
     * @memberof DatabaseDB
     */
    status: string;
    /**
     * 
     * @type {string}
     * @memberof DatabaseDB
     */
    updatedAt: string;
    /**
     * 
     * @type {string}
     * @memberof DatabaseDB
     */
    createdAt: string;
}
/**
 * 
 * @export
 * @interface DatabaseType
 */
export interface DatabaseType {
    /**
     * 
     * @type {string}
     * @memberof DatabaseType
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof DatabaseType
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof DatabaseType
     */
    kind: string;
}
/**
 * 
 * @export
 * @interface DatabaseUser
 */
export interface DatabaseUser {
    /**
     * 
     * @type {number}
     * @memberof DatabaseUser
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof DatabaseUser
     */
    databaseId?: number;
    /**
     * 
     * @type {string}
     * @memberof DatabaseUser
     */
    name: string;
    /**
     * 
     * @type {number}
     * @memberof DatabaseUser
     */
    passwordSecretId: number;
    /**
     * 
     * @type {string}
     * @memberof DatabaseUser
     */
    hostname?: string | null;
    /**
     * 
     * @type {string}
     * @memberof DatabaseUser
     */
    status: string;
    /**
     * 
     * @type {Array<DatabaseDB>}
     * @memberof DatabaseUser
     */
    dbs?: Array<DatabaseDB>;
    /**
     * 
     * @type {string}
     * @memberof DatabaseUser
     */
    updatedAt: string;
    /**
     * 
     * @type {string}
     * @memberof DatabaseUser
     */
    createdAt: string;
}
/**
 * 
 * @export
 * @interface DatabaseVersion
 */
export interface DatabaseVersion {
    /**
     * 
     * @type {string}
     * @memberof DatabaseVersion
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof DatabaseVersion
     */
    title: string;
}
/**
 * 
 * @export
 * @interface DeploymentFromCIInput
 */
export interface DeploymentFromCIInput {
    /**
     * 
     * @type {number}
     * @memberof DeploymentFromCIInput
     */
    appBuildId: number;
    /**
     * 
     * @type {Array<ServiceDeploymentInput>}
     * @memberof DeploymentFromCIInput
     */
    services: Array<ServiceDeploymentInput>;
    /**
     * 
     * @type {boolean}
     * @memberof DeploymentFromCIInput
     */
    skipPostDeployment: boolean;
}
/**
 * 
 * @export
 * @interface DockerRegistryCredentials
 */
export interface DockerRegistryCredentials {
    /**
     * 
     * @type {string}
     * @memberof DockerRegistryCredentials
     */
    username: string;
    /**
     * 
     * @type {string}
     * @memberof DockerRegistryCredentials
     */
    password: string;
}
/**
 * 
 * @export
 * @interface DuplicateStackRequest
 */
export interface DuplicateStackRequest {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof DuplicateStackRequest
     */
    orgId?: number;
    /**
     * 
     * @type {number}
     * @memberof DuplicateStackRequest
     */
    projectId?: number | null;
    /**
     * Lets every project in the organization use the new resource without a project share. Only an organization-owned resource, created without projectId, can be available to all projects.
     * @type {boolean}
     * @memberof DuplicateStackRequest
     */
    availableToAllProjects?: boolean | null;
    /**
     * Optional immutable source stack revision to duplicate. It must belong to the stack in the request path.
     * @type {number}
     * @memberof DuplicateStackRequest
     */
    sourceRevId?: number | null;
    /**
     * 
     * @type {CopyStackSettingsInput}
     * @memberof DuplicateStackRequest
     */
    settings?: CopyStackSettingsInput;
}
/**
 * 
 * @export
 * @interface EffectiveAppRouteSetting
 */
export interface EffectiveAppRouteSetting {
    /**
     * 
     * @type {AppRouteSettingName}
     * @memberof EffectiveAppRouteSetting
     */
    name: AppRouteSettingName;
    /**
     * 
     * @type {string}
     * @memberof EffectiveAppRouteSetting
     */
    value: string;
    /**
     * 
     * @type {AppRouteSettingSource}
     * @memberof EffectiveAppRouteSetting
     */
    source: AppRouteSettingSource;
}


/**
 * 
 * @export
 * @interface FieldInput
 */
export interface FieldInput {
    /**
     * 
     * @type {string}
     * @memberof FieldInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof FieldInput
     */
    value: string;
    /**
     * 
     * @type {string}
     * @memberof FieldInput
     */
    envType?: FieldInputEnvTypeEnum | null;
}


/**
 * @export
 */
export const FieldInputEnvTypeEnum = {
    Dev: 'dev',
    Feature: 'feature',
    Test: 'test',
    Staging: 'staging',
    Prod: 'prod'
} as const;
export type FieldInputEnvTypeEnum = typeof FieldInputEnvTypeEnum[keyof typeof FieldInputEnvTypeEnum];

/**
 * 
 * @export
 * @interface GPUResources
 */
export interface GPUResources {
    /**
     * Qualified device-plugin resource name, such as nvidia.com/gpu or amd.com/gpu. Native and reserved Kubernetes resource names are rejected.
     * @type {string}
     * @memberof GPUResources
     */
    resourceName: string;
    /**
     * Device count per container replica. Kubernetes requests and limits are equal; zero explicitly disables GPUs.
     * @type {number}
     * @memberof GPUResources
     */
    count: number;
}
/**
 * 
 * @export
 * @interface GitAutoUpdateSettings
 */
export interface GitAutoUpdateSettings {
    /**
     * 
     * @type {boolean}
     * @memberof GitAutoUpdateSettings
     */
    enabled: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof GitAutoUpdateSettings
     */
    branches: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof GitAutoUpdateSettings
     */
    semverTags: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof GitAutoUpdateSettings
     */
    allowPatch: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof GitAutoUpdateSettings
     */
    allowMinor: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof GitAutoUpdateSettings
     */
    allowMajor: boolean;
}
/**
 * 
 * @export
 * @interface GitAutoUpdateSettingsInput
 */
export interface GitAutoUpdateSettingsInput {
    /**
     * 
     * @type {boolean}
     * @memberof GitAutoUpdateSettingsInput
     */
    enabled: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof GitAutoUpdateSettingsInput
     */
    branches: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof GitAutoUpdateSettingsInput
     */
    semverTags: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof GitAutoUpdateSettingsInput
     */
    allowPatch: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof GitAutoUpdateSettingsInput
     */
    allowMinor: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof GitAutoUpdateSettingsInput
     */
    allowMajor: boolean;
}
/**
 * 
 * @export
 * @interface GitRepoUsage
 */
export interface GitRepoUsage {
    /**
     * 
     * @type {number}
     * @memberof GitRepoUsage
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof GitRepoUsage
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof GitRepoUsage
     */
    title: string;
}
/**
 * 
 * @export
 * @interface GitRepoUsages
 */
export interface GitRepoUsages {
    /**
     * 
     * @type {Array<GitRepoUsage>}
     * @memberof GitRepoUsages
     */
    services: Array<GitRepoUsage>;
    /**
     * 
     * @type {Array<GitRepoUsage>}
     * @memberof GitRepoUsages
     */
    stacks: Array<GitRepoUsage>;
    /**
     * 
     * @type {Array<GitRepoUsage>}
     * @memberof GitRepoUsages
     */
    providers: Array<GitRepoUsage>;
}
/**
 * 
 * @export
 * @interface HelmChartAnalysis
 */
export interface HelmChartAnalysis {
    /**
     * 
     * @type {HelmChartMetadata}
     * @memberof HelmChartAnalysis
     */
    chart: HelmChartMetadata;
    /**
     * 
     * @type {string}
     * @memberof HelmChartAnalysis
     */
    release: string;
    /**
     * 
     * @type {string}
     * @memberof HelmChartAnalysis
     */
    namespace: string;
    /**
     * 
     * @type {number}
     * @memberof HelmChartAnalysis
     */
    resourceCount: number;
    /**
     * 
     * @type {Array<HelmChartWorkload>}
     * @memberof HelmChartAnalysis
     */
    workloads?: Array<HelmChartWorkload>;
    /**
     * 
     * @type {Array<HelmChartService>}
     * @memberof HelmChartAnalysis
     */
    services?: Array<HelmChartService>;
    /**
     * 
     * @type {Array<HelmChartVolumeClaim>}
     * @memberof HelmChartAnalysis
     */
    volumeClaims?: Array<HelmChartVolumeClaim>;
    /**
     * 
     * @type {Array<HelmChartResource>}
     * @memberof HelmChartAnalysis
     */
    crds?: Array<HelmChartResource>;
    /**
     * 
     * @type {Array<HelmChartResource>}
     * @memberof HelmChartAnalysis
     */
    clusterResources?: Array<HelmChartResource>;
    /**
     * 
     * @type {Array<HelmChartResource>}
     * @memberof HelmChartAnalysis
     */
    hooks?: Array<HelmChartResource>;
    /**
     * 
     * @type {Array<string>}
     * @memberof HelmChartAnalysis
     */
    unsupportedKinds?: Array<string>;
    /**
     * 
     * @type {Array<string>}
     * @memberof HelmChartAnalysis
     */
    warnings?: Array<string>;
}
/**
 * 
 * @export
 * @interface HelmChartContainer
 */
export interface HelmChartContainer {
    /**
     * 
     * @type {string}
     * @memberof HelmChartContainer
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof HelmChartContainer
     */
    image?: string;
    /**
     * 
     * @type {Array<string>}
     * @memberof HelmChartContainer
     */
    command?: Array<string>;
    /**
     * 
     * @type {Array<string>}
     * @memberof HelmChartContainer
     */
    args?: Array<string>;
    /**
     * 
     * @type {Array<HelmChartContainerPort>}
     * @memberof HelmChartContainer
     */
    ports?: Array<HelmChartContainerPort>;
    /**
     * 
     * @type {Array<string>}
     * @memberof HelmChartContainer
     */
    env?: Array<string>;
}
/**
 * 
 * @export
 * @interface HelmChartContainerPort
 */
export interface HelmChartContainerPort {
    /**
     * 
     * @type {string}
     * @memberof HelmChartContainerPort
     */
    name?: string;
    /**
     * 
     * @type {number}
     * @memberof HelmChartContainerPort
     */
    number: number;
    /**
     * 
     * @type {string}
     * @memberof HelmChartContainerPort
     */
    protocol: string;
}
/**
 * 
 * @export
 * @interface HelmChartInput
 */
export interface HelmChartInput {
    /**
     * Optional chart source name to use in generated Wodby manifests.
     * @type {string}
     * @memberof HelmChartInput
     */
    sourceName?: string;
    /**
     * Optional Helm repository or OCI source URL.
     * @type {string}
     * @memberof HelmChartInput
     */
    source?: string;
    /**
     * Helm chart reference, such as bitnami/redis, oci://registry.example.com/chart, a chart archive URL, or a server-local chart path.
     * @type {string}
     * @memberof HelmChartInput
     */
    chart: string;
    /**
     * Optional Helm chart version.
     * @type {string}
     * @memberof HelmChartInput
     */
    version?: string;
    /**
     * Optional Helm release name used for rendering analysis.
     * @type {string}
     * @memberof HelmChartInput
     */
    release?: string;
    /**
     * Optional Kubernetes namespace used for rendering analysis.
     * @type {string}
     * @memberof HelmChartInput
     */
    namespace?: string;
    /**
     * 
     * @type {{ [key: string]: any; }}
     * @memberof HelmChartInput
     */
    values?: { [key: string]: any; };
    /**
     * Optional Helm values YAML. Use either values or valuesYaml, not both.
     * @type {string}
     * @memberof HelmChartInput
     */
    valuesYaml?: string;
}
/**
 * 
 * @export
 * @interface HelmChartMetadata
 */
export interface HelmChartMetadata {
    /**
     * 
     * @type {string}
     * @memberof HelmChartMetadata
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof HelmChartMetadata
     */
    version?: string;
    /**
     * 
     * @type {string}
     * @memberof HelmChartMetadata
     */
    appVersion?: string;
    /**
     * 
     * @type {string}
     * @memberof HelmChartMetadata
     */
    description?: string;
    /**
     * 
     * @type {string}
     * @memberof HelmChartMetadata
     */
    source?: string;
    /**
     * 
     * @type {string}
     * @memberof HelmChartMetadata
     */
    chart: string;
}
/**
 * 
 * @export
 * @interface HelmChartResource
 */
export interface HelmChartResource {
    /**
     * 
     * @type {string}
     * @memberof HelmChartResource
     */
    kind: string;
    /**
     * 
     * @type {string}
     * @memberof HelmChartResource
     */
    apiVersion?: string;
    /**
     * 
     * @type {string}
     * @memberof HelmChartResource
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof HelmChartResource
     */
    namespace?: string;
    /**
     * 
     * @type {{ [key: string]: string; }}
     * @memberof HelmChartResource
     */
    labels?: { [key: string]: string; };
    /**
     * 
     * @type {{ [key: string]: string; }}
     * @memberof HelmChartResource
     */
    annotations?: { [key: string]: string; };
}
/**
 * 
 * @export
 * @interface HelmChartService
 */
export interface HelmChartService {
    /**
     * 
     * @type {string}
     * @memberof HelmChartService
     */
    name: string;
    /**
     * 
     * @type {{ [key: string]: string; }}
     * @memberof HelmChartService
     */
    labels?: { [key: string]: string; };
    /**
     * 
     * @type {{ [key: string]: string; }}
     * @memberof HelmChartService
     */
    selector?: { [key: string]: string; };
    /**
     * 
     * @type {Array<HelmChartServicePort>}
     * @memberof HelmChartService
     */
    ports?: Array<HelmChartServicePort>;
    /**
     * 
     * @type {boolean}
     * @memberof HelmChartService
     */
    headless: boolean;
}
/**
 * 
 * @export
 * @interface HelmChartServicePort
 */
export interface HelmChartServicePort {
    /**
     * 
     * @type {string}
     * @memberof HelmChartServicePort
     */
    name?: string;
    /**
     * 
     * @type {number}
     * @memberof HelmChartServicePort
     */
    number: number;
    /**
     * 
     * @type {HelmChartServicePortTargetPort}
     * @memberof HelmChartServicePort
     */
    targetPort?: HelmChartServicePortTargetPort;
    /**
     * 
     * @type {string}
     * @memberof HelmChartServicePort
     */
    protocol: string;
}
/**
 * @type HelmChartServicePortTargetPort
 * 
 * @export
 */
export type HelmChartServicePortTargetPort = number | string;
/**
 * 
 * @export
 * @interface HelmChartServiceScaffoldInput
 */
export interface HelmChartServiceScaffoldInput {
    /**
     * 
     * @type {HelmChartInput}
     * @memberof HelmChartServiceScaffoldInput
     */
    chart: HelmChartInput;
    /**
     * Optional generated Wodby service name.
     * @type {string}
     * @memberof HelmChartServiceScaffoldInput
     */
    serviceName?: string;
    /**
     * Optional generated Wodby service title.
     * @type {string}
     * @memberof HelmChartServiceScaffoldInput
     */
    serviceTitle?: string;
    /**
     * Optional generated Wodby service type. Defaults to service.
     * @type {string}
     * @memberof HelmChartServiceScaffoldInput
     */
    serviceType?: string;
    /**
     * Optional generated service icon.
     * @type {string}
     * @memberof HelmChartServiceScaffoldInput
     */
    icon?: string;
}
/**
 * 
 * @export
 * @interface HelmChartServiceScaffoldResponse
 */
export interface HelmChartServiceScaffoldResponse {
    /**
     * 
     * @type {HelmChartAnalysis}
     * @memberof HelmChartServiceScaffoldResponse
     */
    analysis: HelmChartAnalysis;
    /**
     * 
     * @type {string}
     * @memberof HelmChartServiceScaffoldResponse
     */
    manifestYaml: string;
    /**
     * 
     * @type {{ [key: string]: any; }}
     * @memberof HelmChartServiceScaffoldResponse
     */
    manifest: { [key: string]: any; };
    /**
     * 
     * @type {Array<string>}
     * @memberof HelmChartServiceScaffoldResponse
     */
    warnings?: Array<string>;
}
/**
 * 
 * @export
 * @interface HelmChartStackScaffoldInput
 */
export interface HelmChartStackScaffoldInput {
    /**
     * 
     * @type {HelmChartInput}
     * @memberof HelmChartStackScaffoldInput
     */
    chart: HelmChartInput;
    /**
     * Optional generated Wodby service name.
     * @type {string}
     * @memberof HelmChartStackScaffoldInput
     */
    serviceName?: string;
    /**
     * Optional generated Wodby service title.
     * @type {string}
     * @memberof HelmChartStackScaffoldInput
     */
    serviceTitle?: string;
    /**
     * Optional generated Wodby service type. Defaults to service.
     * @type {string}
     * @memberof HelmChartStackScaffoldInput
     */
    serviceType?: string;
    /**
     * Optional generated Wodby stack name.
     * @type {string}
     * @memberof HelmChartStackScaffoldInput
     */
    stackName?: string;
    /**
     * Optional generated Wodby stack title.
     * @type {string}
     * @memberof HelmChartStackScaffoldInput
     */
    stackTitle?: string;
    /**
     * Optional generated service and stack icon.
     * @type {string}
     * @memberof HelmChartStackScaffoldInput
     */
    icon?: string;
}
/**
 * 
 * @export
 * @interface HelmChartStackScaffoldResponse
 */
export interface HelmChartStackScaffoldResponse {
    /**
     * 
     * @type {HelmChartAnalysis}
     * @memberof HelmChartStackScaffoldResponse
     */
    analysis: HelmChartAnalysis;
    /**
     * 
     * @type {string}
     * @memberof HelmChartStackScaffoldResponse
     */
    serviceManifestYaml: string;
    /**
     * 
     * @type {{ [key: string]: any; }}
     * @memberof HelmChartStackScaffoldResponse
     */
    serviceManifest: { [key: string]: any; };
    /**
     * 
     * @type {string}
     * @memberof HelmChartStackScaffoldResponse
     */
    stackManifestYaml: string;
    /**
     * 
     * @type {{ [key: string]: any; }}
     * @memberof HelmChartStackScaffoldResponse
     */
    stackManifest: { [key: string]: any; };
    /**
     * 
     * @type {Array<string>}
     * @memberof HelmChartStackScaffoldResponse
     */
    warnings?: Array<string>;
}
/**
 * 
 * @export
 * @interface HelmChartVolumeClaim
 */
export interface HelmChartVolumeClaim {
    /**
     * 
     * @type {string}
     * @memberof HelmChartVolumeClaim
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof HelmChartVolumeClaim
     */
    size?: string;
    /**
     * 
     * @type {string}
     * @memberof HelmChartVolumeClaim
     */
    storageClassName?: string;
    /**
     * 
     * @type {Array<string>}
     * @memberof HelmChartVolumeClaim
     */
    accessModes?: Array<string>;
}
/**
 * 
 * @export
 * @interface HelmChartWorkload
 */
export interface HelmChartWorkload {
    /**
     * 
     * @type {string}
     * @memberof HelmChartWorkload
     */
    kind: string;
    /**
     * 
     * @type {string}
     * @memberof HelmChartWorkload
     */
    name: string;
    /**
     * 
     * @type {{ [key: string]: string; }}
     * @memberof HelmChartWorkload
     */
    labels?: { [key: string]: string; };
    /**
     * 
     * @type {{ [key: string]: string; }}
     * @memberof HelmChartWorkload
     */
    selector?: { [key: string]: string; };
    /**
     * 
     * @type {{ [key: string]: string; }}
     * @memberof HelmChartWorkload
     */
    podLabels?: { [key: string]: string; };
    /**
     * 
     * @type {Array<HelmChartContainer>}
     * @memberof HelmChartWorkload
     */
    containers?: Array<HelmChartContainer>;
    /**
     * 
     * @type {Array<HelmChartContainer>}
     * @memberof HelmChartWorkload
     */
    initContainers?: Array<HelmChartContainer>;
    /**
     * 
     * @type {Array<HelmChartVolumeClaim>}
     * @memberof HelmChartWorkload
     */
    volumes?: Array<HelmChartVolumeClaim>;
}
/**
 * 
 * @export
 * @interface IgnoreStackServiceRevisionInput
 */
export interface IgnoreStackServiceRevisionInput {
    /**
     * Root stack service whose update to skip. Its derivatives skip it too.
     * @type {number}
     * @memberof IgnoreStackServiceRevisionInput
     */
    stackServiceId: number;
    /**
     * Service revision to stop offering.
     * @type {number}
     * @memberof IgnoreStackServiceRevisionInput
     */
    serviceRevId: number;
}
/**
 * 
 * @export
 * @interface Import
 */
export interface Import {
    /**
     * 
     * @type {number}
     * @memberof Import
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof Import
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof Import
     */
    source: string;
    /**
     * 
     * @type {string}
     * @memberof Import
     */
    status: string;
    /**
     * 
     * @type {string}
     * @memberof Import
     */
    filename?: string | null;
    /**
     * 
     * @type {number}
     * @memberof Import
     */
    size?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Import
     */
    appInstanceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Import
     */
    appServiceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Import
     */
    databaseId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Import
     */
    databaseDbId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Import
     */
    appServiceDeploymentId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Import
     */
    taskId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Import
     */
    backupId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof Import
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof Import
     */
    updatedAt: string;
    /**
     * 
     * @type {string}
     * @memberof Import
     */
    startedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof Import
     */
    endedAt?: string | null;
}
/**
 * 
 * @export
 * @interface ImportCatalogFromGitInput
 */
export interface ImportCatalogFromGitInput {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof ImportCatalogFromGitInput
     */
    orgId?: number;
    /**
     * 
     * @type {number}
     * @memberof ImportCatalogFromGitInput
     */
    projectId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof ImportCatalogFromGitInput
     */
    integrationId: number;
    /**
     * 
     * @type {string}
     * @memberof ImportCatalogFromGitInput
     */
    remoteGitRepoId: string;
    /**
     * 
     * @type {string}
     * @memberof ImportCatalogFromGitInput
     */
    gitRef: string;
    /**
     * 
     * @type {string}
     * @memberof ImportCatalogFromGitInput
     */
    gitRefType: string;
    /**
     * 
     * @type {GitAutoUpdateSettingsInput}
     * @memberof ImportCatalogFromGitInput
     */
    autoUpdate?: GitAutoUpdateSettingsInput;
}
/**
 * 
 * @export
 * @interface ImportFromInput
 */
export interface ImportFromInput {
    /**
     * 
     * @type {number}
     * @memberof ImportFromInput
     */
    databaseDbId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof ImportFromInput
     */
    appServiceId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof ImportFromInput
     */
    backupName?: string | null;
}
/**
 * 
 * @export
 * @interface ImportInput
 */
export interface ImportInput {
    /**
     * 
     * @type {string}
     * @memberof ImportInput
     */
    importName?: string | null;
    /**
     * 
     * @type {string}
     * @memberof ImportInput
     */
    source: string;
    /**
     * 
     * @type {string}
     * @memberof ImportInput
     */
    url?: string | null;
    /**
     * 
     * @type {number}
     * @memberof ImportInput
     */
    backupId?: number | null;
    /**
     * 
     * @type {ImportFromInput}
     * @memberof ImportInput
     */
    from?: ImportFromInput;
}
/**
 * 
 * @export
 * @interface ImportServicesFromGitInput
 */
export interface ImportServicesFromGitInput {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof ImportServicesFromGitInput
     */
    orgId?: number;
    /**
     * 
     * @type {number}
     * @memberof ImportServicesFromGitInput
     */
    projectId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof ImportServicesFromGitInput
     */
    integrationId: number;
    /**
     * 
     * @type {string}
     * @memberof ImportServicesFromGitInput
     */
    remoteGitRepoId: string;
    /**
     * 
     * @type {string}
     * @memberof ImportServicesFromGitInput
     */
    gitRef: string;
    /**
     * 
     * @type {string}
     * @memberof ImportServicesFromGitInput
     */
    gitRefType: string;
    /**
     * 
     * @type {GitAutoUpdateSettingsInput}
     * @memberof ImportServicesFromGitInput
     */
    autoUpdate?: GitAutoUpdateSettingsInput;
    /**
     * Optional registry integration used when an imported service image requires authentication.
     * @type {number}
     * @memberof ImportServicesFromGitInput
     */
    registryIntegrationId?: number | null;
    /**
     * Lets every project in the organization use the imported services without a project share. Only organization-owned services, imported without projectId, can be available to all projects.
     * @type {boolean}
     * @memberof ImportServicesFromGitInput
     */
    availableToAllProjects?: boolean | null;
}
/**
 * 
 * @export
 * @interface ImportStacksFromGitInput
 */
export interface ImportStacksFromGitInput {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof ImportStacksFromGitInput
     */
    orgId?: number;
    /**
     * 
     * @type {number}
     * @memberof ImportStacksFromGitInput
     */
    projectId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof ImportStacksFromGitInput
     */
    integrationId: number;
    /**
     * 
     * @type {string}
     * @memberof ImportStacksFromGitInput
     */
    remoteGitRepoId: string;
    /**
     * 
     * @type {string}
     * @memberof ImportStacksFromGitInput
     */
    gitRef: string;
    /**
     * 
     * @type {string}
     * @memberof ImportStacksFromGitInput
     */
    gitRefType: string;
    /**
     * 
     * @type {GitAutoUpdateSettingsInput}
     * @memberof ImportStacksFromGitInput
     */
    autoUpdate?: GitAutoUpdateSettingsInput;
    /**
     * Lets every project in the organization use the imported stacks without a project share. Only organization-owned stacks, imported without projectId, can be available to all projects.
     * @type {boolean}
     * @memberof ImportStacksFromGitInput
     */
    availableToAllProjects?: boolean | null;
}
/**
 * 
 * @export
 * @interface Integration
 */
export interface Integration {
    /**
     * 
     * @type {number}
     * @memberof Integration
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof Integration
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof Integration
     */
    status: string;
    /**
     * 
     * @type {string}
     * @memberof Integration
     */
    scope?: string | null;
    /**
     * 
     * @type {string}
     * @memberof Integration
     */
    auth?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof Integration
     */
    outdated: boolean;
    /**
     * 
     * @type {number}
     * @memberof Integration
     */
    providerRevId: number;
    /**
     * 
     * @type {number}
     * @memberof Integration
     */
    orgId: number;
    /**
     * Legacy internal environment entity ID. Use primaryEnvType.
     * @type {number}
     * @memberof Integration
     * @deprecated
     */
    primaryEnvId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof Integration
     */
    primaryEnvType?: IntegrationPrimaryEnvTypeEnum | null;
    /**
     * 
     * @type {string}
     * @memberof Integration
     */
    envScope: IntegrationEnvScopeEnum;
    /**
     * Legacy internal environment entity IDs. Use allowedEnvTypes.
     * @type {Array<number>}
     * @memberof Integration
     * @deprecated
     */
    allowedEnvIds: Array<number>;
    /**
     * 
     * @type {Array<string>}
     * @memberof Integration
     */
    allowedEnvTypes: Array<IntegrationAllowedEnvTypesEnum>;
    /**
     * org when the organization owns the resource, project when one project owns it.
     * @type {string}
     * @memberof Integration
     */
    ownershipScope: IntegrationOwnershipScopeEnum;
    /**
     * 
     * @type {number}
     * @memberof Integration
     */
    ownerProjectId?: number | null;
    /**
     * True when every project in the organization can use the resource without a project share.
     * @type {boolean}
     * @memberof Integration
     */
    availableToAllProjects: boolean;
    /**
     * 
     * @type {string}
     * @memberof Integration
     */
    icon?: string;
    /**
     * The integration types the credentials are set up for.
     * @type {Array<IntegrationKind>}
     * @memberof Integration
     */
    kinds?: Array<IntegrationKind>;
    /**
     * The provider fields of the integration. A secret field is returned without its value. Returned only by GET /integrations/{id}.
     * @type {Array<IntegrationFieldValue>}
     * @memberof Integration
     */
    fieldValues?: Array<IntegrationFieldValue>;
    /**
     * 
     * @type {string}
     * @memberof Integration
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof Integration
     */
    updatedAt: string;
}


/**
 * @export
 */
export const IntegrationPrimaryEnvTypeEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type IntegrationPrimaryEnvTypeEnum = typeof IntegrationPrimaryEnvTypeEnum[keyof typeof IntegrationPrimaryEnvTypeEnum];

/**
 * @export
 */
export const IntegrationEnvScopeEnum = {
    All: 'all',
    Selected: 'selected'
} as const;
export type IntegrationEnvScopeEnum = typeof IntegrationEnvScopeEnum[keyof typeof IntegrationEnvScopeEnum];

/**
 * @export
 */
export const IntegrationAllowedEnvTypesEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type IntegrationAllowedEnvTypesEnum = typeof IntegrationAllowedEnvTypesEnum[keyof typeof IntegrationAllowedEnvTypesEnum];

/**
 * @export
 */
export const IntegrationOwnershipScopeEnum = {
    Org: 'org',
    Project: 'project'
} as const;
export type IntegrationOwnershipScopeEnum = typeof IntegrationOwnershipScopeEnum[keyof typeof IntegrationOwnershipScopeEnum];

/**
 * 
 * @export
 * @interface IntegrationConfigurationResult
 */
export interface IntegrationConfigurationResult {
    /**
     * 
     * @type {Integration}
     * @memberof IntegrationConfigurationResult
     */
    integration: Integration;
    /**
     * 
     * @type {number}
     * @memberof IntegrationConfigurationResult
     */
    taskId?: number | null;
    /**
     * 
     * @type {Array<string>}
     * @memberof IntegrationConfigurationResult
     */
    warnings: Array<string>;
}
/**
 * Use primaryEnvType and allowedEnvTypes. Legacy ID fields remain accepted but cannot be mixed with their type equivalents.
 * @export
 * @interface IntegrationEnvironmentPolicyInput
 */
export interface IntegrationEnvironmentPolicyInput {
    /**
     * 
     * @type {number}
     * @memberof IntegrationEnvironmentPolicyInput
     * @deprecated
     */
    primaryEnvId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof IntegrationEnvironmentPolicyInput
     */
    primaryEnvType?: IntegrationEnvironmentPolicyInputPrimaryEnvTypeEnum | null;
    /**
     * 
     * @type {string}
     * @memberof IntegrationEnvironmentPolicyInput
     */
    scope: IntegrationEnvironmentPolicyInputScopeEnum;
    /**
     * 
     * @type {Array<number>}
     * @memberof IntegrationEnvironmentPolicyInput
     * @deprecated
     */
    allowedEnvIds?: Array<number>;
    /**
     * 
     * @type {Array<string>}
     * @memberof IntegrationEnvironmentPolicyInput
     */
    allowedEnvTypes?: Array<IntegrationEnvironmentPolicyInputAllowedEnvTypesEnum>;
}


/**
 * @export
 */
export const IntegrationEnvironmentPolicyInputPrimaryEnvTypeEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type IntegrationEnvironmentPolicyInputPrimaryEnvTypeEnum = typeof IntegrationEnvironmentPolicyInputPrimaryEnvTypeEnum[keyof typeof IntegrationEnvironmentPolicyInputPrimaryEnvTypeEnum];

/**
 * @export
 */
export const IntegrationEnvironmentPolicyInputScopeEnum = {
    All: 'all',
    Selected: 'selected'
} as const;
export type IntegrationEnvironmentPolicyInputScopeEnum = typeof IntegrationEnvironmentPolicyInputScopeEnum[keyof typeof IntegrationEnvironmentPolicyInputScopeEnum];

/**
 * @export
 */
export const IntegrationEnvironmentPolicyInputAllowedEnvTypesEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type IntegrationEnvironmentPolicyInputAllowedEnvTypesEnum = typeof IntegrationEnvironmentPolicyInputAllowedEnvTypesEnum[keyof typeof IntegrationEnvironmentPolicyInputAllowedEnvTypesEnum];

/**
 * 
 * @export
 * @interface IntegrationFieldValue
 */
export interface IntegrationFieldValue {
    /**
     * 
     * @type {number}
     * @memberof IntegrationFieldValue
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof IntegrationFieldValue
     */
    field: string;
    /**
     * The field's value. Null for a secret field.
     * @type {string}
     * @memberof IntegrationFieldValue
     */
    value?: string | null;
}
/**
 * 
 * @export
 * @interface IntegrationKind
 */
export interface IntegrationKind {
    /**
     * 
     * @type {number}
     * @memberof IntegrationKind
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof IntegrationKind
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof IntegrationKind
     */
    title: string;
    /**
     * The integration type in lower case, such as kubernetes, git or registry.
     * @type {string}
     * @memberof IntegrationKind
     */
    type: string;
    /**
     * 
     * @type {string}
     * @memberof IntegrationKind
     */
    status: string;
}
/**
 * 
 * @export
 * @interface IntegrationLinkInput
 */
export interface IntegrationLinkInput {
    /**
     * 
     * @type {string}
     * @memberof IntegrationLinkInput
     */
    name: string;
    /**
     * 
     * @type {number}
     * @memberof IntegrationLinkInput
     */
    integrationId: number;
}
/**
 * 
 * @export
 * @interface IntegrationProviderRevisionUpgrade
 */
export interface IntegrationProviderRevisionUpgrade {
    /**
     * 
     * @type {string}
     * @memberof IntegrationProviderRevisionUpgrade
     */
    state: IntegrationProviderRevisionUpgradeStateEnum;
    /**
     * 
     * @type {Array<string>}
     * @memberof IntegrationProviderRevisionUpgrade
     */
    reasons: Array<string>;
    /**
     * 
     * @type {Array<string>}
     * @memberof IntegrationProviderRevisionUpgrade
     */
    removedFields: Array<string>;
    /**
     * 
     * @type {boolean}
     * @memberof IntegrationProviderRevisionUpgrade
     */
    canDropRemovedFields: boolean;
    /**
     * 
     * @type {ProviderRevision}
     * @memberof IntegrationProviderRevisionUpgrade
     */
    currentRevision: ProviderRevision;
    /**
     * 
     * @type {ProviderRevision}
     * @memberof IntegrationProviderRevisionUpgrade
     */
    targetRevision: ProviderRevision;
}


/**
 * @export
 */
export const IntegrationProviderRevisionUpgradeStateEnum = {
    Current: 'current',
    Safe: 'safe',
    Blocked: 'blocked',
    MigrationRequired: 'migration_required',
    Error: 'error'
} as const;
export type IntegrationProviderRevisionUpgradeStateEnum = typeof IntegrationProviderRevisionUpgradeStateEnum[keyof typeof IntegrationProviderRevisionUpgradeStateEnum];

/**
 * 
 * @export
 * @interface IntegrationScope
 */
export interface IntegrationScope {
    /**
     * 
     * @type {string}
     * @memberof IntegrationScope
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof IntegrationScope
     */
    title: string;
}
/**
 * 
 * @export
 * @interface IntegrationUsage
 */
export interface IntegrationUsage {
    /**
     * 
     * @type {string}
     * @memberof IntegrationUsage
     */
    id: string;
    /**
     * current for what uses the integration now, historical for records such as builds and backups, cleanup for pending removal of resources it created.
     * @type {string}
     * @memberof IntegrationUsage
     */
    category: IntegrationUsageCategoryEnum;
    /**
     * 
     * @type {string}
     * @memberof IntegrationUsage
     */
    kind: IntegrationUsageKindEnum;
    /**
     * 
     * @type {string}
     * @memberof IntegrationUsage
     */
    detail?: string | null;
    /**
     * 
     * @type {IntegrationUsageTarget}
     * @memberof IntegrationUsage
     */
    target: IntegrationUsageTarget;
    /**
     * 
     * @type {string}
     * @memberof IntegrationUsage
     */
    createdAt: string;
}


/**
 * @export
 */
export const IntegrationUsageCategoryEnum = {
    Current: 'current',
    Historical: 'historical',
    Cleanup: 'cleanup'
} as const;
export type IntegrationUsageCategoryEnum = typeof IntegrationUsageCategoryEnum[keyof typeof IntegrationUsageCategoryEnum];

/**
 * @export
 */
export const IntegrationUsageKindEnum = {
    ApplicationAccess: 'application_access',
    ApplicationAccessCleanup: 'application_access_cleanup',
    AppServiceIntegration: 'app_service_integration',
    AppServiceCi: 'app_service_ci',
    StackServiceIntegration: 'stack_service_integration',
    StackServiceBuildSource: 'stack_service_build_source',
    ServiceRegistry: 'service_registry',
    OrganizationCi: 'organization_ci',
    OrganizationRegistry: 'organization_registry',
    AppEnvironmentCi: 'app_environment_ci',
    AppEnvironmentRegistry: 'app_environment_registry',
    AppEnvironmentSecretStore: 'app_environment_secret_store',
    BackupStorage: 'backup_storage',
    AppBuildCi: 'app_build_ci',
    AppBuildRegistry: 'app_build_registry',
    GitRepository: 'git_repository',
    ClusterProvider: 'cluster_provider',
    DatabaseProvider: 'database_provider',
    BackupPresetStorage: 'backup_preset_storage'
} as const;
export type IntegrationUsageKindEnum = typeof IntegrationUsageKindEnum[keyof typeof IntegrationUsageKindEnum];

/**
 * 
 * @export
 * @interface IntegrationUsageTarget
 */
export interface IntegrationUsageTarget {
    /**
     * 
     * @type {number}
     * @memberof IntegrationUsageTarget
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof IntegrationUsageTarget
     */
    type: IntegrationUsageTargetTypeEnum;
    /**
     * 
     * @type {string}
     * @memberof IntegrationUsageTarget
     */
    name?: string | null;
    /**
     * 
     * @type {string}
     * @memberof IntegrationUsageTarget
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof IntegrationUsageTarget
     */
    icon?: string | null;
    /**
     * Resource that contains the target, such as the app environment of an app service.
     * @type {IntegrationUsageTarget}
     * @memberof IntegrationUsageTarget
     */
    parent?: IntegrationUsageTarget;
}


/**
 * @export
 */
export const IntegrationUsageTargetTypeEnum = {
    Organization: 'organization',
    App: 'app',
    AppEnvironment: 'app_environment',
    AppService: 'app_service',
    Stack: 'stack',
    StackService: 'stack_service',
    Service: 'service',
    Backup: 'backup',
    AppBuild: 'app_build',
    GitRepository: 'git_repository',
    Cluster: 'cluster',
    Database: 'database',
    BackupPreset: 'backup_preset',
    AccessCleanup: 'access_cleanup'
} as const;
export type IntegrationUsageTargetTypeEnum = typeof IntegrationUsageTargetTypeEnum[keyof typeof IntegrationUsageTargetTypeEnum];

/**
 * 
 * @export
 * @interface IntegrationUsagesResponse
 */
export interface IntegrationUsagesResponse {
    /**
     * 
     * @type {Array<IntegrationUsage>}
     * @memberof IntegrationUsagesResponse
     */
    items: Array<IntegrationUsage>;
    /**
     * 
     * @type {number}
     * @memberof IntegrationUsagesResponse
     */
    totalCount: number;
    /**
     * 
     * @type {number}
     * @memberof IntegrationUsagesResponse
     */
    nextPage?: number | null;
}
/**
 * 
 * @export
 * @interface IntegrationVariableRequirement
 */
export interface IntegrationVariableRequirement {
    /**
     * 
     * @type {string}
     * @memberof IntegrationVariableRequirement
     */
    name: string;
    /**
     * 
     * @type {boolean}
     * @memberof IntegrationVariableRequirement
     */
    secret: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof IntegrationVariableRequirement
     */
    optional: boolean;
}
/**
 * 
 * @export
 * @interface IntegrationVariableRequirementInput
 */
export interface IntegrationVariableRequirementInput {
    /**
     * 
     * @type {string}
     * @memberof IntegrationVariableRequirementInput
     */
    name: string;
    /**
     * 
     * @type {boolean}
     * @memberof IntegrationVariableRequirementInput
     */
    secret?: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof IntegrationVariableRequirementInput
     */
    optional?: boolean;
}
/**
 * 
 * @export
 * @interface InviteOrgMemberInput
 */
export interface InviteOrgMemberInput {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof InviteOrgMemberInput
     */
    orgId?: number;
    /**
     * 
     * @type {string}
     * @memberof InviteOrgMemberInput
     */
    email: string;
    /**
     * 
     * @type {string}
     * @memberof InviteOrgMemberInput
     */
    role: InviteOrgMemberInputRoleEnum;
}


/**
 * @export
 */
export const InviteOrgMemberInputRoleEnum = {
    Member: 'member',
    Admin: 'admin',
    Owner: 'owner'
} as const;
export type InviteOrgMemberInputRoleEnum = typeof InviteOrgMemberInputRoleEnum[keyof typeof InviteOrgMemberInputRoleEnum];

/**
 * 
 * @export
 * @interface K3SClusterNode
 */
export interface K3SClusterNode {
    /**
     * 
     * @type {string}
     * @memberof K3SClusterNode
     */
    name: string;
    /**
     * server runs the K3s control plane; agent is a worker node joined with the join command.
     * @type {string}
     * @memberof K3SClusterNode
     */
    role: K3SClusterNodeRoleEnum;
    /**
     * 
     * @type {boolean}
     * @memberof K3SClusterNode
     */
    ready: boolean;
    /**
     * Whether the node accepts new pods. A node being removed or upgraded doesn't.
     * @type {boolean}
     * @memberof K3SClusterNode
     */
    schedulable: boolean;
    /**
     * The node's K3s release, such as v1.36.6+k3s1.
     * @type {string}
     * @memberof K3SClusterNode
     */
    version: string;
    /**
     * The private address the node uses for cluster traffic.
     * @type {string}
     * @memberof K3SClusterNode
     */
    internalIp?: string;
    /**
     * 
     * @type {string}
     * @memberof K3SClusterNode
     */
    externalIp?: string;
    /**
     * Persistent volumes stored on the node, as namespace/name of their claims. Their data stays on that server, so removing the node loses it.
     * @type {Array<string>}
     * @memberof K3SClusterNode
     */
    localVolumes: Array<string>;
    /**
     * 
     * @type {NodeCapacity}
     * @memberof K3SClusterNode
     */
    capacity: NodeCapacity;
    /**
     * 
     * @type {string}
     * @memberof K3SClusterNode
     */
    createdAt: string;
}


/**
 * @export
 */
export const K3SClusterNodeRoleEnum = {
    Server: 'server',
    Agent: 'agent'
} as const;
export type K3SClusterNodeRoleEnum = typeof K3SClusterNodeRoleEnum[keyof typeof K3SClusterNodeRoleEnum];

/**
 * 
 * @export
 * @interface K3SInstallCommand
 */
export interface K3SInstallCommand {
    /**
     * 
     * @type {string}
     * @memberof K3SInstallCommand
     */
    command: string;
}
/**
 * 
 * @export
 * @interface K3SJoinCommand
 */
export interface K3SJoinCommand {
    /**
     * 
     * @type {string}
     * @memberof K3SJoinCommand
     */
    command: string;
}
/**
 * 
 * @export
 * @interface K3SPrivateAddress
 */
export interface K3SPrivateAddress {
    /**
     * 
     * @type {string}
     * @memberof K3SPrivateAddress
     */
    address: string;
    /**
     * The network interface the address is on, such as enp0s31f6.4000 for a VLAN.
     * @type {string}
     * @memberof K3SPrivateAddress
     */
    networkInterface: string;
    /**
     * The interface's MTU, or 0 when the server doesn't report it.
     * @type {number}
     * @memberof K3SPrivateAddress
     */
    mtu: number;
    /**
     * Whether the server's network configuration brings the address back after a reboot. K3s doesn't start when its address is gone, so switching to an address that isn't persistent needs force.
     * @type {boolean}
     * @memberof K3SPrivateAddress
     */
    persistent: boolean;
    /**
     * What keeps the address after a reboot, such as systemd-networkd or NetworkManager.
     * @type {string}
     * @memberof K3SPrivateAddress
     */
    persistentSource?: string;
}
/**
 * 
 * @export
 * @interface K3SServerNodesInput
 */
export interface K3SServerNodesInput {
    /**
     * Node names from GET /cluster-k3s-nodes/{id}. Empty for the default nodes.
     * @type {Array<string>}
     * @memberof K3SServerNodesInput
     */
    nodes?: Array<string>;
}
/**
 * 
 * @export
 * @interface KubeVersion
 */
export interface KubeVersion {
    /**
     * 
     * @type {string}
     * @memberof KubeVersion
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof KubeVersion
     */
    title: string;
}
/**
 * A Kubernetes event in an app environment, with repeats of the same event merged.
 * @export
 * @interface KubernetesEvent
 */
export interface KubernetesEvent {
    /**
     * Warning or Normal.
     * @type {string}
     * @memberof KubernetesEvent
     */
    type: string;
    /**
     * 
     * @type {string}
     * @memberof KubernetesEvent
     */
    reason: string;
    /**
     * The event's message with known secret values masked.
     * @type {string}
     * @memberof KubernetesEvent
     */
    message: string;
    /**
     * Kind of the object the event is about, such as Pod or PersistentVolumeClaim.
     * @type {string}
     * @memberof KubernetesEvent
     */
    objectKind: string;
    /**
     * 
     * @type {string}
     * @memberof KubernetesEvent
     */
    objectName: string;
    /**
     * The app service the object belongs to. Null for objects no app service defines, or ones Wodby can't attribute.
     * @type {number}
     * @memberof KubernetesEvent
     */
    appServiceId: number | null;
    /**
     * The component that reported the event, such as kubelet or default-scheduler.
     * @type {string}
     * @memberof KubernetesEvent
     */
    source: string | null;
    /**
     * How many times the event occurred.
     * @type {number}
     * @memberof KubernetesEvent
     */
    count: number;
    /**
     * 
     * @type {string}
     * @memberof KubernetesEvent
     */
    firstSeen: string;
    /**
     * 
     * @type {string}
     * @memberof KubernetesEvent
     */
    lastSeen: string;
}
/**
 * 
 * @export
 * @interface KubernetesVersionUpgradePlan
 */
export interface KubernetesVersionUpgradePlan {
    /**
     * 
     * @type {string}
     * @memberof KubernetesVersionUpgradePlan
     */
    currentVersion: string;
    /**
     * 
     * @type {string}
     * @memberof KubernetesVersionUpgradePlan
     */
    providerVersion: string;
    /**
     * 
     * @type {string}
     * @memberof KubernetesVersionUpgradePlan
     */
    provider: string;
    /**
     * 
     * @type {boolean}
     * @memberof KubernetesVersionUpgradePlan
     */
    supported: boolean;
    /**
     * 
     * @type {Array<KubernetesVersionUpgradeTarget>}
     * @memberof KubernetesVersionUpgradePlan
     */
    targets: Array<KubernetesVersionUpgradeTarget>;
    /**
     * 
     * @type {Array<string>}
     * @memberof KubernetesVersionUpgradePlan
     */
    blockers: Array<string>;
    /**
     * 
     * @type {Array<string>}
     * @memberof KubernetesVersionUpgradePlan
     */
    warnings: Array<string>;
    /**
     * 
     * @type {string}
     * @memberof KubernetesVersionUpgradePlan
     */
    observedAt: string;
}
/**
 * 
 * @export
 * @interface KubernetesVersionUpgradeTarget
 */
export interface KubernetesVersionUpgradeTarget {
    /**
     * 
     * @type {string}
     * @memberof KubernetesVersionUpgradeTarget
     */
    version: string;
    /**
     * 
     * @type {string}
     * @memberof KubernetesVersionUpgradeTarget
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof KubernetesVersionUpgradeTarget
     */
    kind: KubernetesVersionUpgradeTargetKindEnum;
    /**
     * 
     * @type {boolean}
     * @memberof KubernetesVersionUpgradeTarget
     */
    preview: boolean;
}


/**
 * @export
 */
export const KubernetesVersionUpgradeTargetKindEnum = {
    Patch: 'patch',
    Minor: 'minor'
} as const;
export type KubernetesVersionUpgradeTargetKindEnum = typeof KubernetesVersionUpgradeTargetKindEnum[keyof typeof KubernetesVersionUpgradeTargetKindEnum];

/**
 * 
 * @export
 * @interface LogLine
 */
export interface LogLine {
    /**
     * 
     * @type {number}
     * @memberof LogLine
     */
    sequenceId: number;
    /**
     * 
     * @type {string}
     * @memberof LogLine
     */
    level: string;
    /**
     * 
     * @type {string}
     * @memberof LogLine
     */
    message: string;
}
/**
 * 
 * @export
 * @interface LogStream
 */
export interface LogStream {
    /**
     * 
     * @type {number}
     * @memberof LogStream
     */
    id: number;
}
/**
 * 
 * @export
 * @interface ManifestFromYAMLInput
 */
export interface ManifestFromYAMLInput {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof ManifestFromYAMLInput
     */
    orgId?: number;
    /**
     * 
     * @type {number}
     * @memberof ManifestFromYAMLInput
     */
    projectId?: number | null;
    /**
     * Lets every project in the organization use the new resource without a project share. Only an organization-owned resource, created without projectId, can be available to all projects.
     * @type {boolean}
     * @memberof ManifestFromYAMLInput
     */
    availableToAllProjects?: boolean | null;
    /**
     * Optional revision version label for the generated non-Git resource.
     * @type {string}
     * @memberof ManifestFromYAMLInput
     */
    version?: string;
    /**
     * Complete Wodby service.yml or stack.yml manifest content.
     * @type {string}
     * @memberof ManifestFromYAMLInput
     */
    manifestYaml: string;
    /**
     * Optional referenced file contents keyed by manifest-relative path, for example Dockerfile or configs/app.conf.
     * @type {{ [key: string]: string; }}
     * @memberof ManifestFromYAMLInput
     */
    files?: { [key: string]: string; };
}
/**
 * 
 * @export
 * @interface ManifestValidationResponse
 */
export interface ManifestValidationResponse {
    /**
     * 
     * @type {boolean}
     * @memberof ManifestValidationResponse
     */
    valid: boolean;
    /**
     * 
     * @type {string}
     * @memberof ManifestValidationResponse
     */
    error?: string;
    /**
     * 
     * @type {{ [key: string]: any; }}
     * @memberof ManifestValidationResponse
     */
    resource?: { [key: string]: any; };
    /**
     * 
     * @type {{ [key: string]: any; }}
     * @memberof ManifestValidationResponse
     */
    manifest?: { [key: string]: any; };
}
/**
 * 
 * @export
 * @interface NamedSecretValueInput
 */
export interface NamedSecretValueInput {
    /**
     * 
     * @type {string}
     * @memberof NamedSecretValueInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NamedSecretValueInput
     */
    value: string;
    /**
     * 
     * @type {boolean}
     * @memberof NamedSecretValueInput
     */
    secret: boolean;
}
/**
 * 
 * @export
 * @interface NewAnnotationInput
 */
export interface NewAnnotationInput {
    /**
     * 
     * @type {string}
     * @memberof NewAnnotationInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewAnnotationInput
     */
    value: string;
}
/**
 * 
 * @export
 * @interface NewAppAccessInput
 */
export interface NewAppAccessInput {
    /**
     * 
     * @type {number}
     * @memberof NewAppAccessInput
     */
    integrationId: number;
    /**
     * 
     * @type {string}
     * @memberof NewAppAccessInput
     */
    mode: NewAppAccessInputModeEnum;
    /**
     * 
     * @type {string}
     * @memberof NewAppAccessInput
     */
    scope: NewAppAccessInputScopeEnum;
    /**
     * 
     * @type {Array<AppAccessSettingInput>}
     * @memberof NewAppAccessInput
     */
    settings?: Array<AppAccessSettingInput>;
    /**
     * 
     * @type {Array<AppAccessEndpointInput>}
     * @memberof NewAppAccessInput
     */
    endpoints: Array<AppAccessEndpointInput>;
}


/**
 * @export
 */
export const NewAppAccessInputModeEnum = {
    Protected: 'PROTECTED',
    PrivateNetwork: 'PRIVATE_NETWORK'
} as const;
export type NewAppAccessInputModeEnum = typeof NewAppAccessInputModeEnum[keyof typeof NewAppAccessInputModeEnum];

/**
 * @export
 */
export const NewAppAccessInputScopeEnum = {
    EntireApp: 'ENTIRE_APP',
    SelectedEndpoints: 'SELECTED_ENDPOINTS'
} as const;
export type NewAppAccessInputScopeEnum = typeof NewAppAccessInputScopeEnum[keyof typeof NewAppAccessInputScopeEnum];

/**
 * 
 * @export
 * @interface NewAppAnnotationInput
 */
export interface NewAppAnnotationInput {
    /**
     * 
     * @type {number}
     * @memberof NewAppAnnotationInput
     */
    appEnvironmentId: number;
    /**
     * Limit the annotation to one service's ingress.
     * @type {number}
     * @memberof NewAppAnnotationInput
     */
    appServiceId?: number | null;
    /**
     * Limit the annotation to one route's ingress.
     * @type {number}
     * @memberof NewAppAnnotationInput
     */
    appRouteId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof NewAppAnnotationInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewAppAnnotationInput
     */
    value: string;
    /**
     * 
     * @type {string}
     * @memberof NewAppAnnotationInput
     */
    type: NewAppAnnotationInputTypeEnum;
}


/**
 * @export
 */
export const NewAppAnnotationInputTypeEnum = {
    Ingress: 'ingress'
} as const;
export type NewAppAnnotationInputTypeEnum = typeof NewAppAnnotationInputTypeEnum[keyof typeof NewAppAnnotationInputTypeEnum];

/**
 * 
 * @export
 * @interface NewAppAuthInput
 */
export interface NewAppAuthInput {
    /**
     * 
     * @type {number}
     * @memberof NewAppAuthInput
     */
    appInstanceId: number;
    /**
     * App services to protect. Omit or pass an empty list to protect the whole app environment.
     * @type {Array<number>}
     * @memberof NewAppAuthInput
     */
    appServiceIds?: Array<number> | null;
    /**
     * Single-service scope. Ignored when appServiceIds is supplied.
     * @type {number}
     * @memberof NewAppAuthInput
     * @deprecated
     */
    appServiceId?: number | null;
    /**
     * Route scope. The owning app service is derived from the route.
     * @type {number}
     * @memberof NewAppAuthInput
     */
    appRouteId?: number | null;
    /**
     * Defaults to wodby. Ignored for exemptions.
     * @type {string}
     * @memberof NewAppAuthInput
     */
    login?: string;
    /**
     * Omit to let Wodby generate a password, which you reveal in the dashboard. Ignored for exemptions.
     * @type {string}
     * @memberof NewAppAuthInput
     */
    password?: string;
    /**
     * 
     * @type {string}
     * @memberof NewAppAuthInput
     */
    realm?: string;
    /**
     * Switch basic auth off for the given app services or route even when a wider entry covers them. Requires appServiceIds or appRouteId.
     * @type {boolean}
     * @memberof NewAppAuthInput
     */
    exempt?: boolean;
}
/**
 * 
 * @export
 * @interface NewAppEnvironmentAccessEndpointInput
 */
export interface NewAppEnvironmentAccessEndpointInput {
    /**
     * Machine name of an enabled app service from the selected stack revision.
     * @type {string}
     * @memberof NewAppEnvironmentAccessEndpointInput
     */
    appServiceName: string;
    /**
     * Machine name of a public HTTP port from that service manifest.
     * @type {string}
     * @memberof NewAppEnvironmentAccessEndpointInput
     */
    appPortName: string;
    /**
     * 
     * @type {boolean}
     * @memberof NewAppEnvironmentAccessEndpointInput
     */
    primary: boolean;
}
/**
 * 
 * @export
 * @interface NewAppEnvironmentAccessInput
 */
export interface NewAppEnvironmentAccessInput {
    /**
     * 
     * @type {number}
     * @memberof NewAppEnvironmentAccessInput
     */
    integrationId: number;
    /**
     * 
     * @type {string}
     * @memberof NewAppEnvironmentAccessInput
     */
    mode: NewAppEnvironmentAccessInputModeEnum;
    /**
     * 
     * @type {string}
     * @memberof NewAppEnvironmentAccessInput
     */
    scope: NewAppEnvironmentAccessInputScopeEnum;
    /**
     * 
     * @type {Array<AppAccessSettingInput>}
     * @memberof NewAppEnvironmentAccessInput
     */
    settings?: Array<AppAccessSettingInput>;
    /**
     * Required only when the selected provider uses a customer-assigned hostname.
     * @type {string}
     * @memberof NewAppEnvironmentAccessInput
     */
    host?: string | null;
    /**
     * HTTP endpoints selected during creation. Used only with SELECTED_ENDPOINTS scope; older clients may omit it to select the main endpoint.
     * @type {Array<NewAppEnvironmentAccessEndpointInput>}
     * @memberof NewAppEnvironmentAccessInput
     */
    endpoints?: Array<NewAppEnvironmentAccessEndpointInput>;
}


/**
 * @export
 */
export const NewAppEnvironmentAccessInputModeEnum = {
    Protected: 'PROTECTED',
    PrivateNetwork: 'PRIVATE_NETWORK'
} as const;
export type NewAppEnvironmentAccessInputModeEnum = typeof NewAppEnvironmentAccessInputModeEnum[keyof typeof NewAppEnvironmentAccessInputModeEnum];

/**
 * @export
 */
export const NewAppEnvironmentAccessInputScopeEnum = {
    EntireApp: 'ENTIRE_APP',
    SelectedEndpoints: 'SELECTED_ENDPOINTS'
} as const;
export type NewAppEnvironmentAccessInputScopeEnum = typeof NewAppEnvironmentAccessInputScopeEnum[keyof typeof NewAppEnvironmentAccessInputScopeEnum];

/**
 * 
 * @export
 * @interface NewAppEnvironmentInput
 */
export interface NewAppEnvironmentInput {
    /**
     * 
     * @type {string}
     * @memberof NewAppEnvironmentInput
     */
    executionMode?: NewAppEnvironmentInputExecutionModeEnum;
    /**
     * 
     * @type {NewWorkspaceInput}
     * @memberof NewAppEnvironmentInput
     */
    workspace?: NewWorkspaceInput;
    /**
     * 
     * @type {number}
     * @memberof NewAppEnvironmentInput
     */
    appId: number;
    /**
     * 
     * @type {string}
     * @memberof NewAppEnvironmentInput
     */
    environmentName: string;
    /**
     * Defaults to environmentName when omitted.
     * @type {string}
     * @memberof NewAppEnvironmentInput
     */
    environmentTitle?: string;
    /**
     * 
     * @type {string}
     * @memberof NewAppEnvironmentInput
     */
    environmentType: NewAppEnvironmentInputEnvironmentTypeEnum;
    /**
     * Defaults to environmentName.appName.orgDomain when omitted.
     * @type {string}
     * @memberof NewAppEnvironmentInput
     */
    domain?: string;
    /**
     * 
     * @type {number}
     * @memberof NewAppEnvironmentInput
     */
    stackRevId: number;
    /**
     * Defaults to the stack revision's service defaults when omitted.
     * @type {Array<NewAppServiceInput>}
     * @memberof NewAppEnvironmentInput
     */
    services?: Array<NewAppServiceInput>;
    /**
     * Changes to the stack revision's service defaults. Use it instead of services to set only what differs, such as the repository of a workspace. Not allowed with services.
     * @type {Array<NewAppServiceOverrideInput>}
     * @memberof NewAppEnvironmentInput
     */
    serviceOverrides?: Array<NewAppServiceOverrideInput>;
    /**
     * 
     * @type {number}
     * @memberof NewAppEnvironmentInput
     */
    clusterId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof NewAppEnvironmentInput
     */
    ciIntegrationId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof NewAppEnvironmentInput
     */
    registryIntegrationId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof NewAppEnvironmentInput
     */
    secretStoreIntegrationId?: number | null;
    /**
     * 
     * @type {boolean}
     * @memberof NewAppEnvironmentInput
     */
    deferInitialDeployment?: boolean;
    /**
     * 
     * @type {AppEnvironmentSettingsInput}
     * @memberof NewAppEnvironmentInput
     */
    settings?: AppEnvironmentSettingsInput;
    /**
     * 
     * @type {NewAppEnvironmentAccessInput}
     * @memberof NewAppEnvironmentInput
     */
    access?: NewAppEnvironmentAccessInput;
    /**
     * Protect the whole new environment with basic auth, by default with the username wodby and a generated password revealed in Wodby. Cannot be combined with access (Private App Access).
     * @type {boolean}
     * @memberof NewAppEnvironmentInput
     */
    basicAuth?: boolean;
    /**
     * Username of the environment's basic auth. Requires basicAuth. Defaults to wodby.
     * @type {string}
     * @memberof NewAppEnvironmentInput
     */
    basicAuthUsername?: string;
    /**
     * Password of the environment's basic auth. Requires basicAuth. Omit to let Wodby generate one.
     * @type {string}
     * @memberof NewAppEnvironmentInput
     */
    basicAuthPassword?: string;
}


/**
 * @export
 */
export const NewAppEnvironmentInputExecutionModeEnum = {
    Standard: 'standard',
    Workspace: 'workspace'
} as const;
export type NewAppEnvironmentInputExecutionModeEnum = typeof NewAppEnvironmentInputExecutionModeEnum[keyof typeof NewAppEnvironmentInputExecutionModeEnum];

/**
 * @export
 */
export const NewAppEnvironmentInputEnvironmentTypeEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type NewAppEnvironmentInputEnvironmentTypeEnum = typeof NewAppEnvironmentInputEnvironmentTypeEnum[keyof typeof NewAppEnvironmentInputEnvironmentTypeEnum];

/**
 * 
 * @export
 * @interface NewAppInput
 */
export interface NewAppInput {
    /**
     * 
     * @type {string}
     * @memberof NewAppInput
     */
    executionMode?: NewAppInputExecutionModeEnum;
    /**
     * 
     * @type {NewWorkspaceInput}
     * @memberof NewAppInput
     */
    workspace?: NewWorkspaceInput;
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof NewAppInput
     */
    orgId?: number;
    /**
     * 
     * @type {string}
     * @memberof NewAppInput
     */
    name: string;
    /**
     * Defaults to name when omitted.
     * @type {string}
     * @memberof NewAppInput
     */
    title?: string;
    /**
     * Required for the canonical app environment contract.
     * @type {string}
     * @memberof NewAppInput
     */
    environmentName: string;
    /**
     * Defaults to environmentName when omitted.
     * @type {string}
     * @memberof NewAppInput
     */
    environmentTitle?: string;
    /**
     * Required for the canonical app environment contract.
     * @type {string}
     * @memberof NewAppInput
     */
    environmentType: NewAppInputEnvironmentTypeEnum;
    /**
     * Defaults to environmentName.name.orgDomain.
     * @type {string}
     * @memberof NewAppInput
     */
    domain?: string;
    /**
     * 
     * @type {number}
     * @memberof NewAppInput
     */
    projectId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof NewAppInput
     */
    stackRevId: number;
    /**
     * Defaults to the stack revision's service defaults when omitted.
     * @type {Array<NewAppServiceInput>}
     * @memberof NewAppInput
     */
    services?: Array<NewAppServiceInput>;
    /**
     * Changes to the stack revision's service defaults. Use it instead of services to set only what differs, such as the repository of a workspace. Not allowed with services.
     * @type {Array<NewAppServiceOverrideInput>}
     * @memberof NewAppInput
     */
    serviceOverrides?: Array<NewAppServiceOverrideInput>;
    /**
     * 
     * @type {number}
     * @memberof NewAppInput
     */
    clusterId?: number | null;
    /**
     * Omit or use null to inherit the organization default, use 0 for the built-in CI service, or use an accessible CI integration ID. A project-owned integration must be shared with the app's project.
     * @type {number}
     * @memberof NewAppInput
     */
    ciIntegrationId?: number | null;
    /**
     * Omit or use null to inherit the organization default, use 0 for the built-in registry, or use an accessible registry integration ID. A project-owned integration must be shared with the app's project.
     * @type {number}
     * @memberof NewAppInput
     */
    registryIntegrationId?: number | null;
    /**
     * Omit, use null or 0 to keep all secrets in Wodby, or use an accessible secret store integration ID. A project-owned integration must be shared with the app's project.
     * @type {number}
     * @memberof NewAppInput
     */
    secretStoreIntegrationId?: number | null;
    /**
     * Defers the automatic initial build and deployment while preserving app environment initialization. Intended for automation that configures the environment before explicitly starting its first build.
     * @type {boolean}
     * @memberof NewAppInput
     */
    deferInitialDeployment?: boolean;
    /**
     * 
     * @type {AppEnvironmentSettingsInput}
     * @memberof NewAppInput
     */
    settings?: AppEnvironmentSettingsInput;
    /**
     * 
     * @type {NewAppEnvironmentAccessInput}
     * @memberof NewAppInput
     */
    access?: NewAppEnvironmentAccessInput;
    /**
     * Protect the whole new environment with basic auth, by default with the username wodby and a generated password revealed in Wodby. Cannot be combined with access (Private App Access).
     * @type {boolean}
     * @memberof NewAppInput
     */
    basicAuth?: boolean;
    /**
     * Username of the environment's basic auth. Requires basicAuth. Defaults to wodby.
     * @type {string}
     * @memberof NewAppInput
     */
    basicAuthUsername?: string;
    /**
     * Password of the environment's basic auth. Requires basicAuth. Omit to let Wodby generate one.
     * @type {string}
     * @memberof NewAppInput
     */
    basicAuthPassword?: string;
}


/**
 * @export
 */
export const NewAppInputExecutionModeEnum = {
    Standard: 'standard',
    Workspace: 'workspace'
} as const;
export type NewAppInputExecutionModeEnum = typeof NewAppInputExecutionModeEnum[keyof typeof NewAppInputExecutionModeEnum];

/**
 * @export
 */
export const NewAppInputEnvironmentTypeEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type NewAppInputEnvironmentTypeEnum = typeof NewAppInputEnvironmentTypeEnum[keyof typeof NewAppInputEnvironmentTypeEnum];

/**
 * 
 * @export
 * @interface NewAppPreviewEnvironmentRequest
 */
export interface NewAppPreviewEnvironmentRequest {
    /**
     * Pull request number.
     * @type {number}
     * @memberof NewAppPreviewEnvironmentRequest
     */
    number: number;
    /**
     * Remote repository of the pull request. Required when the base environment tracks several repositories.
     * @type {string}
     * @memberof NewAppPreviewEnvironmentRequest
     */
    remoteGitRepoId?: string | null;
}
/**
 * 
 * @export
 * @interface NewAppRouteInput
 */
export interface NewAppRouteInput {
    /**
     * 
     * @type {number}
     * @memberof NewAppRouteInput
     */
    appServiceId: number;
    /**
     * Creates the custom domain disabled. Disabled domains do not require custom-domain feature access until enabled.
     * @type {boolean}
     * @memberof NewAppRouteInput
     */
    disabled?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof NewAppRouteInput
     */
    main: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof NewAppRouteInput
     */
    primary: boolean;
    /**
     * 
     * @type {number}
     * @memberof NewAppRouteInput
     */
    port: number;
    /**
     * 
     * @type {string}
     * @memberof NewAppRouteInput
     */
    host: string;
    /**
     * 
     * @type {string}
     * @memberof NewAppRouteInput
     */
    path?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewAppRouteInput
     */
    pathType?: NewAppRouteInputPathTypeEnum | null;
    /**
     * SERVE sends requests to the selected app service. BACKEND is accepted for backwards compatibility.
     * @type {string}
     * @memberof NewAppRouteInput
     */
    action?: NewAppRouteInputActionEnum | null;
    /**
     * 
     * @type {string}
     * @memberof NewAppRouteInput
     */
    redirectScheme?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewAppRouteInput
     */
    redirectHost?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewAppRouteInput
     */
    redirectPath?: string | null;
    /**
     * 
     * @type {number}
     * @memberof NewAppRouteInput
     */
    redirectStatusCode?: number | null;
    /**
     * Enables HTTP Strict Transport Security for a serve route when TLS is active.
     * @type {boolean}
     * @memberof NewAppRouteInput
     */
    hsts?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof NewAppRouteInput
     */
    letsencrypt?: boolean | null;
    /**
     * 
     * @type {AppRouteTLSInput}
     * @memberof NewAppRouteInput
     */
    tls?: AppRouteTLSInput;
}


/**
 * @export
 */
export const NewAppRouteInputPathTypeEnum = {
    Prefix: 'PREFIX',
    Exact: 'EXACT'
} as const;
export type NewAppRouteInputPathTypeEnum = typeof NewAppRouteInputPathTypeEnum[keyof typeof NewAppRouteInputPathTypeEnum];

/**
 * @export
 */
export const NewAppRouteInputActionEnum = {
    Serve: 'SERVE',
    Backend: 'BACKEND',
    Redirect: 'REDIRECT'
} as const;
export type NewAppRouteInputActionEnum = typeof NewAppRouteInputActionEnum[keyof typeof NewAppRouteInputActionEnum];

/**
 * 
 * @export
 * @interface NewAppServiceCronScheduleInput
 */
export interface NewAppServiceCronScheduleInput {
    /**
     * Stable cron schedule identity. When omitted or blank, the server generates a unique name.
     * @type {string}
     * @memberof NewAppServiceCronScheduleInput
     */
    name?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewAppServiceCronScheduleInput
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof NewAppServiceCronScheduleInput
     */
    crontab: string;
    /**
     * 
     * @type {string}
     * @memberof NewAppServiceCronScheduleInput
     */
    command: string;
    /**
     * 
     * @type {string}
     * @memberof NewAppServiceCronScheduleInput
     */
    workload?: string | null;
    /**
     * Creates the schedule disabled. Disabled schedules do not require cron feature access.
     * @type {boolean}
     * @memberof NewAppServiceCronScheduleInput
     */
    disabled?: boolean | null;
}
/**
 * Pass either value or secretStoreRef.
 * @export
 * @interface NewAppServiceEnvVarInput
 */
export interface NewAppServiceEnvVarInput {
    /**
     * 
     * @type {string}
     * @memberof NewAppServiceEnvVarInput
     */
    workload?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewAppServiceEnvVarInput
     */
    container?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewAppServiceEnvVarInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewAppServiceEnvVarInput
     */
    value?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof NewAppServiceEnvVarInput
     */
    secret: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof NewAppServiceEnvVarInput
     */
    runtime?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof NewAppServiceEnvVarInput
     */
    build?: boolean | null;
    /**
     * 
     * @type {SecretStoreRefInput}
     * @memberof NewAppServiceEnvVarInput
     */
    secretStoreRef?: SecretStoreRefInput | null;
}
/**
 * 
 * @export
 * @interface NewAppServiceInput
 */
export interface NewAppServiceInput {
    /**
     * 
     * @type {number}
     * @memberof NewAppServiceInput
     */
    id: number;
    /**
     * 
     * @type {boolean}
     * @memberof NewAppServiceInput
     */
    disabled: boolean;
    /**
     * 
     * @type {string}
     * @memberof NewAppServiceInput
     */
    version?: string | null;
    /**
     * 
     * @type {BuildSourceInput}
     * @memberof NewAppServiceInput
     */
    buildSource?: BuildSourceInput;
    /**
     * 
     * @type {Array<ImportInput>}
     * @memberof NewAppServiceInput
     */
    imports?: Array<ImportInput>;
    /**
     * 
     * @type {Array<VolumeSizeInput>}
     * @memberof NewAppServiceInput
     */
    volumes?: Array<VolumeSizeInput>;
    /**
     * 
     * @type {Array<AppServiceIntegrationInput>}
     * @memberof NewAppServiceInput
     */
    integrations?: Array<AppServiceIntegrationInput>;
    /**
     * 
     * @type {Array<AppServiceSettingInput>}
     * @memberof NewAppServiceInput
     */
    settings?: Array<AppServiceSettingInput>;
    /**
     * 
     * @type {AppServiceDatabaseInput}
     * @memberof NewAppServiceInput
     */
    database?: AppServiceDatabaseInput;
    /**
     * 
     * @type {ResourcesInput}
     * @memberof NewAppServiceInput
     */
    resources?: ResourcesInput;
    /**
     * 
     * @type {ScalabilityInput}
     * @memberof NewAppServiceInput
     */
    scalability?: ScalabilityInput;
    /**
     * Protect the service's public HTTP endpoints with their own basic auth and a generated password, or not. Omit to follow the stack service's basicAuthDefault.
     * @type {boolean}
     * @memberof NewAppServiceInput
     */
    basicAuth?: boolean;
}
/**
 * 
 * @export
 * @interface NewAppServiceLogStreamInput
 */
export interface NewAppServiceLogStreamInput {
    /**
     * 
     * @type {string}
     * @memberof NewAppServiceLogStreamInput
     */
    workload?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewAppServiceLogStreamInput
     */
    container?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewAppServiceLogStreamInput
     */
    pod?: string | null;
}
/**
 * 
 * @export
 * @interface NewAppServiceOverrideInput
 */
export interface NewAppServiceOverrideInput {
    /**
     * Stack service ID in the selected stack revision.
     * @type {number}
     * @memberof NewAppServiceOverrideInput
     */
    id: number;
    /**
     * 
     * @type {boolean}
     * @memberof NewAppServiceOverrideInput
     */
    disabled?: boolean;
    /**
     * 
     * @type {string}
     * @memberof NewAppServiceOverrideInput
     */
    version?: string;
    /**
     * 
     * @type {BuildSourceInput}
     * @memberof NewAppServiceOverrideInput
     */
    buildSource?: BuildSourceInput;
    /**
     * Service settings to set. A setting that is not named keeps its default. Use it to supply a required setting that has no default.
     * @type {Array<AppServiceSettingInput>}
     * @memberof NewAppServiceOverrideInput
     */
    settings?: Array<AppServiceSettingInput>;
    /**
     * The database server, and optionally the database, of a database service. Required to enable an external database service, such as a managed PostgreSQL server.
     * @type {AppServiceDatabaseInput}
     * @memberof NewAppServiceOverrideInput
     */
    database?: AppServiceDatabaseInput;
    /**
     * Protect the service's public HTTP endpoints with their own basic auth and a generated password, or not. Omit to follow the stack service's basicAuthDefault.
     * @type {boolean}
     * @memberof NewAppServiceOverrideInput
     */
    basicAuth?: boolean;
}
/**
 * 
 * @export
 * @interface NewBackupInput
 */
export interface NewBackupInput {
    /**
     * 
     * @type {number}
     * @memberof NewBackupInput
     */
    appServiceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof NewBackupInput
     */
    databaseDbId?: number | null;
    /**
     * Associates a one-off backup with the preset used to populate its destination and options.
     * @type {number}
     * @memberof NewBackupInput
     */
    backupPresetId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof NewBackupInput
     */
    backupName?: string | null;
    /**
     * Use 0 for Wodby Blob Storage.
     * @type {number}
     * @memberof NewBackupInput
     */
    integrationId: number;
    /**
     * Must be empty for Wodby Blob Storage.
     * @type {string}
     * @memberof NewBackupInput
     */
    bucket: string;
    /**
     * 
     * @type {string}
     * @memberof NewBackupInput
     */
    storageClass?: string | null;
    /**
     * Wodby Blob Storage region. Omit to use Europe; must be omitted for third-party storage.
     * @type {string}
     * @memberof NewBackupInput
     */
    blobStorageRegion?: NewBackupInputBlobStorageRegionEnum | null;
    /**
     * 
     * @type {Array<BackupOption>}
     * @memberof NewBackupInput
     */
    options?: Array<BackupOption> | null;
}


/**
 * @export
 */
export const NewBackupInputBlobStorageRegionEnum = {
    Eu: 'eu',
    Us: 'us'
} as const;
export type NewBackupInputBlobStorageRegionEnum = typeof NewBackupInputBlobStorageRegionEnum[keyof typeof NewBackupInputBlobStorageRegionEnum];

/**
 * 
 * @export
 * @interface NewBackupPresetInput
 */
export interface NewBackupPresetInput {
    /**
     * 
     * @type {number}
     * @memberof NewBackupPresetInput
     */
    appInstanceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof NewBackupPresetInput
     */
    appServiceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof NewBackupPresetInput
     */
    databaseId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof NewBackupPresetInput
     */
    databaseDbId?: number | null;
    /**
     * Optional for API-key requests; defaults to the API key's organization when no more specific target is provided.
     * @type {number}
     * @memberof NewBackupPresetInput
     */
    orgId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof NewBackupPresetInput
     */
    envId?: number | null;
    /**
     * 
     * @type {Array<string>}
     * @memberof NewBackupPresetInput
     */
    envTypes?: Array<NewBackupPresetInputEnvTypesEnum> | null;
    /**
     * 
     * @type {string}
     * @memberof NewBackupPresetInput
     */
    backupCategory?: NewBackupPresetInputBackupCategoryEnum | null;
    /**
     * Organization-wide presets only. Limits the preset to apps and databases in these projects of the organization; omit or leave empty for every project.
     * @type {Array<number>}
     * @memberof NewBackupPresetInput
     */
    projectIds?: Array<number> | null;
    /**
     * 
     * @type {string}
     * @memberof NewBackupPresetInput
     */
    backupName?: string | null;
    /**
     * Use 0 for Wodby Blob Storage. Free subscriptions may create only an automatic preset that is disabled.
     * @type {number}
     * @memberof NewBackupPresetInput
     */
    integrationId: number;
    /**
     * Must be empty for Wodby Blob Storage.
     * @type {string}
     * @memberof NewBackupPresetInput
     */
    bucket: string;
    /**
     * 
     * @type {string}
     * @memberof NewBackupPresetInput
     */
    storageClass?: string | null;
    /**
     * Wodby Blob Storage region. Omit to use Europe; must be omitted for third-party storage.
     * @type {string}
     * @memberof NewBackupPresetInput
     */
    blobStorageRegion?: NewBackupPresetInputBlobStorageRegionEnum | null;
    /**
     * 
     * @type {Array<BackupOption>}
     * @memberof NewBackupPresetInput
     */
    options?: Array<BackupOption> | null;
    /**
     * 
     * @type {boolean}
     * @memberof NewBackupPresetInput
     */
    disabled: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof NewBackupPresetInput
     */
    override: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof NewBackupPresetInput
     */
    auto?: boolean | null;
    /**
     * 
     * @type {string}
     * @memberof NewBackupPresetInput
     */
    crontab?: string | null;
    /**
     * 
     * @type {AutomationTimeWindowInput}
     * @memberof NewBackupPresetInput
     */
    timeWindow?: AutomationTimeWindowInput;
    /**
     * 
     * @type {number}
     * @memberof NewBackupPresetInput
     */
    duration?: number | null;
}


/**
 * @export
 */
export const NewBackupPresetInputEnvTypesEnum = {
    Dev: 'dev',
    Feature: 'feature',
    Test: 'test',
    Staging: 'staging',
    Prod: 'prod'
} as const;
export type NewBackupPresetInputEnvTypesEnum = typeof NewBackupPresetInputEnvTypesEnum[keyof typeof NewBackupPresetInputEnvTypesEnum];

/**
 * @export
 */
export const NewBackupPresetInputBackupCategoryEnum = {
    Any: 'any',
    Files: 'files',
    Database: 'database'
} as const;
export type NewBackupPresetInputBackupCategoryEnum = typeof NewBackupPresetInputBackupCategoryEnum[keyof typeof NewBackupPresetInputBackupCategoryEnum];

/**
 * @export
 */
export const NewBackupPresetInputBlobStorageRegionEnum = {
    Eu: 'eu',
    Us: 'us'
} as const;
export type NewBackupPresetInputBlobStorageRegionEnum = typeof NewBackupPresetInputBlobStorageRegionEnum[keyof typeof NewBackupPresetInputBlobStorageRegionEnum];

/**
 * 
 * @export
 * @interface NewBuildFromCIInput
 */
export interface NewBuildFromCIInput {
    /**
     * 
     * @type {number}
     * @memberof NewBuildFromCIInput
     */
    appServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof NewBuildFromCIInput
     */
    gitCommitSHA: string;
    /**
     * 
     * @type {string}
     * @memberof NewBuildFromCIInput
     */
    gitRef: string;
    /**
     * 
     * @type {string}
     * @memberof NewBuildFromCIInput
     */
    gitRefType: string;
    /**
     * 
     * @type {number}
     * @memberof NewBuildFromCIInput
     */
    buildNum: number;
    /**
     * 
     * @type {string}
     * @memberof NewBuildFromCIInput
     */
    buildId: string;
    /**
     * 
     * @type {string}
     * @memberof NewBuildFromCIInput
     */
    workflow?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewBuildFromCIInput
     */
    gitCommitAuthorName?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewBuildFromCIInput
     */
    gitCommitAuthorEmail?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewBuildFromCIInput
     */
    gitCommitMessage?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewBuildFromCIInput
     */
    provider: string;
    /**
     * 
     * @type {string}
     * @memberof NewBuildFromCIInput
     */
    postDeployment?: string | null;
    /**
     * Content of the repository's .wodby/pre-deployment.yml. A deployment of this build runs these scripts with the new version before rolling the app service out.
     * @type {string}
     * @memberof NewBuildFromCIInput
     */
    preDeployment?: string | null;
}
/**
 * 
 * @export
 * @interface NewClusterInput
 */
export interface NewClusterInput {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof NewClusterInput
     */
    orgId?: number;
    /**
     * 
     * @type {number}
     * @memberof NewClusterInput
     */
    projectId?: number | null;
    /**
     * Lets every project in the organization use the new resource without a project share. Only an organization-owned resource, created without projectId, can be available to all projects.
     * @type {boolean}
     * @memberof NewClusterInput
     */
    availableToAllProjects?: boolean | null;
    /**
     * 
     * @type {number}
     * @memberof NewClusterInput
     */
    integrationId: number;
    /**
     * 
     * @type {string}
     * @memberof NewClusterInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewClusterInput
     */
    title: string;
    /**
     * 
     * @type {boolean}
     * @memberof NewClusterInput
     */
    serverless: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof NewClusterInput
     */
    singleNode?: boolean | null;
    /**
     * 
     * @type {string}
     * @memberof NewClusterInput
     */
    version?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewClusterInput
     */
    machineType?: string | null;
    /**
     * 
     * @type {number}
     * @memberof NewClusterInput
     */
    minNodeCount?: number | null;
    /**
     * 
     * @type {number}
     * @memberof NewClusterInput
     */
    maxNodeCount?: number | null;
    /**
     * 
     * @type {number}
     * @memberof NewClusterInput
     */
    nodeDiskSize?: number | null;
    /**
     * 
     * @type {ClusterNodePoolInput}
     * @memberof NewClusterInput
     */
    gpuNodePool?: ClusterNodePoolInput | null;
    /**
     * 
     * @type {string}
     * @memberof NewClusterInput
     */
    zone?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewClusterInput
     */
    region?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewClusterInput
     */
    billingOption?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof NewClusterInput
     */
    disableMonitoring: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof NewClusterInput
     */
    autoInfrastructureUpgrade?: boolean | null;
    /**
     * Turns automatic Kubernetes version and component upgrades on or off. Off by default, because each Kubernetes upgrade of a managed cluster replaces its nodes and restarts every pod. Serverless clusters are always off.
     * @type {boolean}
     * @memberof NewClusterInput
     */
    autoKubernetesUpgrade?: boolean | null;
    /**
     * 
     * @type {ClusterEnvironmentPolicyInput}
     * @memberof NewClusterInput
     */
    environmentPolicy?: ClusterEnvironmentPolicyInput;
}
/**
 * 
 * @export
 * @interface NewDatabaseDBInput
 */
export interface NewDatabaseDBInput {
    /**
     * 
     * @type {number}
     * @memberof NewDatabaseDBInput
     */
    databaseId: number;
    /**
     * 
     * @type {string}
     * @memberof NewDatabaseDBInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewDatabaseDBInput
     */
    charset?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewDatabaseDBInput
     */
    collation?: string | null;
}
/**
 * envType is required for the canonical contract. The legacy envId alternative remains accepted, but the two fields cannot be combined.
 * @export
 * @interface NewDatabaseInput
 */
export interface NewDatabaseInput {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof NewDatabaseInput
     */
    orgId?: number;
    /**
     * 
     * @type {number}
     * @memberof NewDatabaseInput
     */
    projectId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof NewDatabaseInput
     * @deprecated
     */
    envId?: number;
    /**
     * 
     * @type {string}
     * @memberof NewDatabaseInput
     */
    envType?: NewDatabaseInputEnvTypeEnum;
    /**
     * 
     * @type {string}
     * @memberof NewDatabaseInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewDatabaseInput
     */
    title: string;
    /**
     * 
     * @type {number}
     * @memberof NewDatabaseInput
     */
    integrationKindId: number;
    /**
     * 
     * @type {string}
     * @memberof NewDatabaseInput
     */
    type: string;
    /**
     * 
     * @type {string}
     * @memberof NewDatabaseInput
     */
    version: string;
    /**
     * 
     * @type {string}
     * @memberof NewDatabaseInput
     */
    machineType: string;
    /**
     * 
     * @type {number}
     * @memberof NewDatabaseInput
     */
    storageSize?: number | null;
    /**
     * 
     * @type {string}
     * @memberof NewDatabaseInput
     */
    password?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof NewDatabaseInput
     */
    storageAutoscaling?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof NewDatabaseInput
     */
    highAvailability?: boolean | null;
    /**
     * 
     * @type {string}
     * @memberof NewDatabaseInput
     */
    region?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewDatabaseInput
     */
    zone?: string | null;
    /**
     * 
     * @type {number}
     * @memberof NewDatabaseInput
     */
    residedClusterId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof NewDatabaseInput
     */
    iops?: number | null;
}


/**
 * @export
 */
export const NewDatabaseInputEnvTypeEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type NewDatabaseInputEnvTypeEnum = typeof NewDatabaseInputEnvTypeEnum[keyof typeof NewDatabaseInputEnvTypeEnum];

/**
 * 
 * @export
 * @interface NewDatabaseUserInput
 */
export interface NewDatabaseUserInput {
    /**
     * 
     * @type {number}
     * @memberof NewDatabaseUserInput
     */
    databaseId: number;
    /**
     * 
     * @type {string}
     * @memberof NewDatabaseUserInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewDatabaseUserInput
     */
    password: string;
    /**
     * 
     * @type {string}
     * @memberof NewDatabaseUserInput
     */
    hostname?: string | null;
    /**
     * 
     * @type {Array<number>}
     * @memberof NewDatabaseUserInput
     */
    databaseDbIds?: Array<number>;
}
/**
 * 
 * @export
 * @interface NewImportInput
 */
export interface NewImportInput {
    /**
     * 
     * @type {number}
     * @memberof NewImportInput
     */
    appServiceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof NewImportInput
     */
    databaseDbId?: number | null;
    /**
     * 
     * @type {ImportInput}
     * @memberof NewImportInput
     */
    _import: ImportInput;
}
/**
 * 
 * @export
 * @interface NewIntegrationInput
 */
export interface NewIntegrationInput {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof NewIntegrationInput
     */
    orgId?: number;
    /**
     * 
     * @type {number}
     * @memberof NewIntegrationInput
     */
    providerId: number;
    /**
     * 
     * @type {string}
     * @memberof NewIntegrationInput
     */
    title: string;
    /**
     * 
     * @type {Array<string>}
     * @memberof NewIntegrationInput
     */
    kinds: Array<string>;
    /**
     * 
     * @type {string}
     * @memberof NewIntegrationInput
     */
    auth?: string | null;
    /**
     * 
     * @type {number}
     * @memberof NewIntegrationInput
     */
    projectId?: number | null;
    /**
     * Lets every project in the organization use the new resource without a project share. Only an organization-owned resource, created without projectId, can be available to all projects.
     * @type {boolean}
     * @memberof NewIntegrationInput
     */
    availableToAllProjects?: boolean | null;
    /**
     * 
     * @type {Array<FieldInput>}
     * @memberof NewIntegrationInput
     */
    fieldsInput?: Array<FieldInput>;
    /**
     * 
     * @type {string}
     * @memberof NewIntegrationInput
     */
    scope?: string | null;
    /**
     * 
     * @type {IntegrationEnvironmentPolicyInput}
     * @memberof NewIntegrationInput
     */
    environmentPolicy?: IntegrationEnvironmentPolicyInput;
}
/**
 * 
 * @export
 * @interface NewK3SClusterInput
 */
export interface NewK3SClusterInput {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof NewK3SClusterInput
     */
    orgId?: number;
    /**
     * 
     * @type {number}
     * @memberof NewK3SClusterInput
     */
    projectId?: number | null;
    /**
     * Lets every project in the organization use the new resource without a project share. Only an organization-owned resource, created without projectId, can be available to all projects.
     * @type {boolean}
     * @memberof NewK3SClusterInput
     */
    availableToAllProjects?: boolean | null;
    /**
     * 
     * @type {string}
     * @memberof NewK3SClusterInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewK3SClusterInput
     */
    title: string;
    /**
     * 
     * @type {boolean}
     * @memberof NewK3SClusterInput
     */
    disableMonitoring: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof NewK3SClusterInput
     */
    autoInfrastructureUpgrade?: boolean | null;
    /**
     * Turns automatic Kubernetes version and component upgrades on or off. On by default.
     * @type {boolean}
     * @memberof NewK3SClusterInput
     */
    autoKubernetesUpgrade?: boolean | null;
    /**
     * 
     * @type {ClusterEnvironmentPolicyInput}
     * @memberof NewK3SClusterInput
     */
    environmentPolicy?: ClusterEnvironmentPolicyInput;
}
/**
 * 
 * @export
 * @interface NewProjectInput
 */
export interface NewProjectInput {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof NewProjectInput
     */
    orgId?: number;
    /**
     * 
     * @type {string}
     * @memberof NewProjectInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewProjectInput
     */
    title: string;
    /**
     * 
     * @type {Array<number>}
     * @memberof NewProjectInput
     */
    teamIds?: Array<number>;
    /**
     * 
     * @type {Array<number>}
     * @memberof NewProjectInput
     */
    orgMembershipIds?: Array<number>;
    /**
     * 
     * @type {string}
     * @memberof NewProjectInput
     */
    role?: string;
}
/**
 * 
 * @export
 * @interface NewProjectMembershipsInput
 */
export interface NewProjectMembershipsInput {
    /**
     * 
     * @type {number}
     * @memberof NewProjectMembershipsInput
     */
    projectId: number;
    /**
     * 
     * @type {Array<number>}
     * @memberof NewProjectMembershipsInput
     */
    orgMembershipIds?: Array<number>;
    /**
     * 
     * @type {Array<number>}
     * @memberof NewProjectMembershipsInput
     */
    teamIds?: Array<number>;
    /**
     * 
     * @type {string}
     * @memberof NewProjectMembershipsInput
     */
    role: NewProjectMembershipsInputRoleEnum;
    /**
     * Required when role is custom; a custom role of the project's organization.
     * @type {number}
     * @memberof NewProjectMembershipsInput
     */
    customRoleId?: number;
}


/**
 * @export
 */
export const NewProjectMembershipsInputRoleEnum = {
    Read: 'read',
    Write: 'write',
    Admin: 'admin',
    Developer: 'developer',
    DeveloperNonProduction: 'developer_non_production',
    Custom: 'custom'
} as const;
export type NewProjectMembershipsInputRoleEnum = typeof NewProjectMembershipsInputRoleEnum[keyof typeof NewProjectMembershipsInputRoleEnum];

/**
 * 
 * @export
 * @interface NewStackAnnotationInput
 */
export interface NewStackAnnotationInput {
    /**
     * 
     * @type {string}
     * @memberof NewStackAnnotationInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewStackAnnotationInput
     */
    value: string;
    /**
     * Limit the value to app environments of this type.
     * @type {string}
     * @memberof NewStackAnnotationInput
     */
    envType?: NewStackAnnotationInputEnvTypeEnum | null;
}


/**
 * @export
 */
export const NewStackAnnotationInputEnvTypeEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type NewStackAnnotationInputEnvTypeEnum = typeof NewStackAnnotationInputEnvTypeEnum[keyof typeof NewStackAnnotationInputEnvTypeEnum];

/**
 * 
 * @export
 * @interface NewStackEnvVarInput
 */
export interface NewStackEnvVarInput {
    /**
     * 
     * @type {string}
     * @memberof NewStackEnvVarInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewStackEnvVarInput
     */
    value: string;
    /**
     * 
     * @type {boolean}
     * @memberof NewStackEnvVarInput
     */
    secret: boolean;
    /**
     * 
     * @type {string}
     * @memberof NewStackEnvVarInput
     */
    envType?: string | null;
}
/**
 * 
 * @export
 * @interface NewStackHelmValueInput
 */
export interface NewStackHelmValueInput {
    /**
     * 
     * @type {string}
     * @memberof NewStackHelmValueInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewStackHelmValueInput
     */
    value: string;
    /**
     * 
     * @type {boolean}
     * @memberof NewStackHelmValueInput
     */
    secret: boolean;
    /**
     * Limit the value to app environments of this type.
     * @type {string}
     * @memberof NewStackHelmValueInput
     */
    envType?: NewStackHelmValueInputEnvTypeEnum | null;
}


/**
 * @export
 */
export const NewStackHelmValueInputEnvTypeEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type NewStackHelmValueInputEnvTypeEnum = typeof NewStackHelmValueInputEnvTypeEnum[keyof typeof NewStackHelmValueInputEnvTypeEnum];

/**
 * 
 * @export
 * @interface NewStackInput
 */
export interface NewStackInput {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof NewStackInput
     */
    orgId?: number;
    /**
     * 
     * @type {number}
     * @memberof NewStackInput
     */
    projectId?: number | null;
    /**
     * Lets every project in the organization use the new resource without a project share. Only an organization-owned resource, created without projectId, can be available to all projects.
     * @type {boolean}
     * @memberof NewStackInput
     */
    availableToAllProjects?: boolean | null;
    /**
     * 
     * @type {string}
     * @memberof NewStackInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewStackInput
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof NewStackInput
     */
    icon?: string | null;
    /**
     * 
     * @type {Array<NewStackServiceDefinitionInput>}
     * @memberof NewStackInput
     */
    services: Array<NewStackServiceDefinitionInput>;
}
/**
 * 
 * @export
 * @interface NewStackServiceAnnotationInput
 */
export interface NewStackServiceAnnotationInput {
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceAnnotationInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceAnnotationInput
     */
    value: string;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceAnnotationInput
     */
    envType?: string | null;
}
/**
 * 
 * @export
 * @interface NewStackServiceCronScheduleInput
 */
export interface NewStackServiceCronScheduleInput {
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceCronScheduleInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceCronScheduleInput
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceCronScheduleInput
     */
    crontab: string;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceCronScheduleInput
     */
    command: string;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceCronScheduleInput
     */
    workload?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof NewStackServiceCronScheduleInput
     */
    disabled?: boolean | null;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceCronScheduleInput
     */
    envType?: string | null;
}
/**
 * 
 * @export
 * @interface NewStackServiceDefinitionInput
 */
export interface NewStackServiceDefinitionInput {
    /**
     * 
     * @type {number}
     * @memberof NewStackServiceDefinitionInput
     */
    serviceId: number;
    /**
     * Stack-local service name.
     * @type {string}
     * @memberof NewStackServiceDefinitionInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceDefinitionInput
     */
    title: string;
    /**
     * 
     * @type {boolean}
     * @memberof NewStackServiceDefinitionInput
     */
    required?: boolean | null;
    /**
     * 
     * @type {number}
     * @memberof NewStackServiceDefinitionInput
     */
    replicas: number;
    /**
     * 
     * @type {boolean}
     * @memberof NewStackServiceDefinitionInput
     */
    main?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof NewStackServiceDefinitionInput
     */
    serviceRevPinned?: boolean | null;
}
/**
 * 
 * @export
 * @interface NewStackServiceEnvVarInput
 */
export interface NewStackServiceEnvVarInput {
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceEnvVarInput
     */
    workload?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceEnvVarInput
     */
    container?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceEnvVarInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceEnvVarInput
     */
    value: string;
    /**
     * 
     * @type {boolean}
     * @memberof NewStackServiceEnvVarInput
     */
    secret: boolean;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceEnvVarInput
     */
    envType?: string | null;
}
/**
 * 
 * @export
 * @interface NewStackServiceInput
 */
export interface NewStackServiceInput {
    /**
     * 
     * @type {number}
     * @memberof NewStackServiceInput
     */
    stackId: number;
    /**
     * 
     * @type {number}
     * @memberof NewStackServiceInput
     */
    serviceId: number;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceInput
     */
    title: string;
    /**
     * 
     * @type {boolean}
     * @memberof NewStackServiceInput
     */
    required: boolean;
    /**
     * 
     * @type {number}
     * @memberof NewStackServiceInput
     */
    replicas: number;
    /**
     * 
     * @type {boolean}
     * @memberof NewStackServiceInput
     */
    serviceRevPinned?: boolean | null;
}
/**
 * 
 * @export
 * @interface NewStackServiceScopedValueInput
 */
export interface NewStackServiceScopedValueInput {
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceScopedValueInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceScopedValueInput
     */
    value: string;
    /**
     * 
     * @type {boolean}
     * @memberof NewStackServiceScopedValueInput
     */
    secret: boolean;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceScopedValueInput
     */
    envType?: string | null;
}
/**
 * 
 * @export
 * @interface NewStackServiceTokenInput
 */
export interface NewStackServiceTokenInput {
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceTokenInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceTokenInput
     */
    value?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof NewStackServiceTokenInput
     */
    secret: boolean;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceTokenInput
     */
    regex?: string | null;
    /**
     * 
     * @type {string}
     * @memberof NewStackServiceTokenInput
     */
    envType?: string | null;
}
/**
 * 
 * @export
 * @interface NewStackTokenInput
 */
export interface NewStackTokenInput {
    /**
     * 
     * @type {string}
     * @memberof NewStackTokenInput
     */
    name: string;
    /**
     * Leave it out to generate a value from regex.
     * @type {string}
     * @memberof NewStackTokenInput
     */
    value?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof NewStackTokenInput
     */
    secret: boolean;
    /**
     * Pattern used to generate the value for each app environment.
     * @type {string}
     * @memberof NewStackTokenInput
     */
    regex?: string | null;
    /**
     * Limit the value to app environments of this type.
     * @type {string}
     * @memberof NewStackTokenInput
     */
    envType?: NewStackTokenInputEnvTypeEnum | null;
}


/**
 * @export
 */
export const NewStackTokenInputEnvTypeEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type NewStackTokenInputEnvTypeEnum = typeof NewStackTokenInputEnvTypeEnum[keyof typeof NewStackTokenInputEnvTypeEnum];

/**
 * 
 * @export
 * @interface NewVariableProviderFieldInput
 */
export interface NewVariableProviderFieldInput {
    /**
     * 
     * @type {string}
     * @memberof NewVariableProviderFieldInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewVariableProviderFieldInput
     */
    label: string;
    /**
     * 
     * @type {string}
     * @memberof NewVariableProviderFieldInput
     */
    variable: string;
    /**
     * 
     * @type {boolean}
     * @memberof NewVariableProviderFieldInput
     */
    required: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof NewVariableProviderFieldInput
     */
    secret: boolean;
}
/**
 * 
 * @export
 * @interface NewVariableProviderInput
 */
export interface NewVariableProviderInput {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof NewVariableProviderInput
     */
    orgId?: number;
    /**
     * 
     * @type {number}
     * @memberof NewVariableProviderInput
     */
    projectId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof NewVariableProviderInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof NewVariableProviderInput
     */
    title: string;
    /**
     * 
     * @type {Array<NewVariableProviderFieldInput>}
     * @memberof NewVariableProviderInput
     */
    fields: Array<NewVariableProviderFieldInput>;
}
/**
 * 
 * @export
 * @interface NewWodbyCloudClusterInput
 */
export interface NewWodbyCloudClusterInput {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof NewWodbyCloudClusterInput
     */
    orgId?: number;
    /**
     * 
     * @type {number}
     * @memberof NewWodbyCloudClusterInput
     */
    projectId?: number | null;
    /**
     * Lets every project in the organization use the new resource without a project share. Only an organization-owned resource, created without projectId, can be available to all projects.
     * @type {boolean}
     * @memberof NewWodbyCloudClusterInput
     */
    availableToAllProjects?: boolean | null;
    /**
     * Create a free demo cluster with limited resources.
     * @type {boolean}
     * @memberof NewWodbyCloudClusterInput
     */
    demo: boolean;
    /**
     * Persistent Wodby Cloud clusters can't be single-node; true is refused unless demo is true. Set minNodeCount and maxNodeCount instead. Demo clusters always run on one node.
     * @type {boolean}
     * @memberof NewWodbyCloudClusterInput
     * @deprecated
     */
    singleNode?: boolean | null;
    /**
     * 
     * @type {string}
     * @memberof NewWodbyCloudClusterInput
     */
    region?: string | null;
    /**
     * Machine type name from GET /wodby-cloud/machine-types.
     * @type {string}
     * @memberof NewWodbyCloudClusterInput
     */
    machineType?: string | null;
    /**
     * Minimum node count of a persistent cluster, at least 1. Required unless demo is true.
     * @type {number}
     * @memberof NewWodbyCloudClusterInput
     */
    minNodeCount?: number | null;
    /**
     * Maximum node count of a persistent cluster. Required unless demo is true.
     * @type {number}
     * @memberof NewWodbyCloudClusterInput
     */
    maxNodeCount?: number | null;
    /**
     * 
     * @type {ClusterEnvironmentPolicyInput}
     * @memberof NewWodbyCloudClusterInput
     */
    environmentPolicy?: ClusterEnvironmentPolicyInput;
}
/**
 * 
 * @export
 * @interface NewWorkspaceInput
 */
export interface NewWorkspaceInput {
    /**
     * 
     * @type {string}
     * @memberof NewWorkspaceInput
     */
    branch: string;
    /**
     * Storage class for the workspace code and home volumes. Every Pod that mounts the code then runs on one node. Omit both storage fields to use the cluster's default storage class. Not allowed with storageServiceName.
     * @type {string}
     * @memberof NewWorkspaceInput
     */
    storageClassName?: string;
    /**
     * Enabled storage service in the selected stack that shares the workspace files across nodes. Not allowed with storageClassName.
     * @type {string}
     * @memberof NewWorkspaceInput
     */
    storageServiceName?: string;
    /**
     * 
     * @type {number}
     * @memberof NewWorkspaceInput
     */
    codeSize?: number;
    /**
     * 
     * @type {number}
     * @memberof NewWorkspaceInput
     */
    homeSize?: number;
}
/**
 * What a node's machine provides, as the node reports it.
 * @export
 * @interface NodeCapacity
 */
export interface NodeCapacity {
    /**
     * CPU cores.
     * @type {number}
     * @memberof NodeCapacity
     */
    cpu: number;
    /**
     * Memory in bytes.
     * @type {number}
     * @memberof NodeCapacity
     */
    memory: number;
    /**
     * The size of the node's root disk in bytes, when the node reports it.
     * @type {number}
     * @memberof NodeCapacity
     */
    disk?: number;
    /**
     * GPUs the node offers to pods. 0 without GPUs, and until the node's GPU driver reports them.
     * @type {number}
     * @memberof NodeCapacity
     */
    gpus: number;
}
/**
 * 
 * @export
 * @interface OperationResult
 */
export interface OperationResult {
    /**
     * 
     * @type {boolean}
     * @memberof OperationResult
     */
    success: boolean;
    /**
     * 
     * @type {number}
     * @memberof OperationResult
     */
    taskId?: number | null;
}
/**
 * 
 * @export
 * @interface Org
 */
export interface Org {
    /**
     * 
     * @type {number}
     * @memberof Org
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof Org
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof Org
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof Org
     */
    domain: string;
    /**
     * 
     * @type {string}
     * @memberof Org
     */
    defaultTimeZone: string;
    /**
     * Effective default CI integration ID. Zero selects the built-in Wodby CI service.
     * @type {number}
     * @memberof Org
     */
    ciIntegrationId: number;
    /**
     * Effective default registry integration ID. Zero selects the built-in Wodby registry service.
     * @type {number}
     * @memberof Org
     */
    registryIntegrationId: number;
    /**
     * 
     * @type {OrgSettings}
     * @memberof Org
     */
    settings?: OrgSettings;
    /**
     * 
     * @type {OrgCapabilities}
     * @memberof Org
     */
    capabilities?: OrgCapabilities;
    /**
     * Billing summary. Omitted when the caller does not have billing-view access.
     * @type {OrgSubscription}
     * @memberof Org
     */
    subscription?: OrgSubscription;
    /**
     * 
     * @type {string}
     * @memberof Org
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof Org
     */
    updatedAt: string;
}
/**
 * 
 * @export
 * @interface OrgCapabilities
 */
export interface OrgCapabilities {
    /**
     * 
     * @type {boolean}
     * @memberof OrgCapabilities
     */
    customDomains: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof OrgCapabilities
     */
    autoBackups: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof OrgCapabilities
     */
    users: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof OrgCapabilities
     */
    projects: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof OrgCapabilities
     */
    cronSchedules: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof OrgCapabilities
     */
    autoscale: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof OrgCapabilities
     */
    appInstancePause: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof OrgCapabilities
     */
    webShell: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof OrgCapabilities
     */
    appAccess: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof OrgCapabilities
     */
    orgSSO: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof OrgCapabilities
     */
    wodbyCloud: boolean;
    /**
     * Whether the organization's plan includes vulnerability scanning of deployed builds.
     * @type {boolean}
     * @memberof OrgCapabilities
     */
    vulnerabilityScanning: boolean;
    /**
     * Whether the organization's plan includes pull request preview environments.
     * @type {boolean}
     * @memberof OrgCapabilities
     */
    previewEnvironments: boolean;
    /**
     * Whether the organization's plan includes uptime checks of custom domains.
     * @type {boolean}
     * @memberof OrgCapabilities
     */
    uptimeChecks: boolean;
}
/**
 * 
 * @export
 * @interface OrgMembership
 */
export interface OrgMembership {
    /**
     * 
     * @type {number}
     * @memberof OrgMembership
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof OrgMembership
     */
    userId?: number | null;
    /**
     * 
     * @type {User}
     * @memberof OrgMembership
     */
    user?: User | null;
    /**
     * 
     * @type {string}
     * @memberof OrgMembership
     */
    email?: string | null;
    /**
     * 
     * @type {number}
     * @memberof OrgMembership
     */
    orgId: number;
    /**
     * 
     * @type {string}
     * @memberof OrgMembership
     */
    role: string;
    /**
     * 
     * @type {string}
     * @memberof OrgMembership
     */
    status: string;
    /**
     * 
     * @type {string}
     * @memberof OrgMembership
     */
    joinedAt?: string | null;
    /**
     * The member's project access: their direct project memberships, then the memberships of every team they belong to (those have teamId set). Returned for a single membership to organization owners, admins and support members; omitted otherwise.
     * @type {Array<ProjectMembership>}
     * @memberof OrgMembership
     */
    projectMemberships?: Array<ProjectMembership>;
    /**
     * The teams the member belongs to. Returned for a single membership to organization owners, admins and support members; omitted otherwise.
     * @type {Array<OrgMembershipTeamMembership>}
     * @memberof OrgMembership
     */
    teamMemberships?: Array<OrgMembershipTeamMembership>;
    /**
     * 
     * @type {string}
     * @memberof OrgMembership
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof OrgMembership
     */
    updatedAt: string;
}
/**
 * 
 * @export
 * @interface OrgMembershipRoleInput
 */
export interface OrgMembershipRoleInput {
    /**
     * 
     * @type {string}
     * @memberof OrgMembershipRoleInput
     */
    role: OrgMembershipRoleInputRoleEnum;
}


/**
 * @export
 */
export const OrgMembershipRoleInputRoleEnum = {
    Member: 'member',
    Admin: 'admin',
    Owner: 'owner'
} as const;
export type OrgMembershipRoleInputRoleEnum = typeof OrgMembershipRoleInputRoleEnum[keyof typeof OrgMembershipRoleInputRoleEnum];

/**
 * 
 * @export
 * @interface OrgMembershipTeamMembership
 */
export interface OrgMembershipTeamMembership {
    /**
     * 
     * @type {number}
     * @memberof OrgMembershipTeamMembership
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof OrgMembershipTeamMembership
     */
    teamId: number;
    /**
     * 
     * @type {string}
     * @memberof OrgMembershipTeamMembership
     */
    role: OrgMembershipTeamMembershipRoleEnum;
}


/**
 * @export
 */
export const OrgMembershipTeamMembershipRoleEnum = {
    Member: 'member',
    Leader: 'leader'
} as const;
export type OrgMembershipTeamMembershipRoleEnum = typeof OrgMembershipTeamMembershipRoleEnum[keyof typeof OrgMembershipTeamMembershipRoleEnum];

/**
 * 
 * @export
 * @interface OrgMembershipTeamsInput
 */
export interface OrgMembershipTeamsInput {
    /**
     * The complete team list of the member.
     * @type {Array<OrgMembershipTeamsInputTeamsInner>}
     * @memberof OrgMembershipTeamsInput
     */
    teams: Array<OrgMembershipTeamsInputTeamsInner>;
}
/**
 * 
 * @export
 * @interface OrgMembershipTeamsInputTeamsInner
 */
export interface OrgMembershipTeamsInputTeamsInner {
    /**
     * 
     * @type {number}
     * @memberof OrgMembershipTeamsInputTeamsInner
     */
    teamId: number;
    /**
     * 
     * @type {string}
     * @memberof OrgMembershipTeamsInputTeamsInner
     */
    role: OrgMembershipTeamsInputTeamsInnerRoleEnum;
}


/**
 * @export
 */
export const OrgMembershipTeamsInputTeamsInnerRoleEnum = {
    Member: 'member',
    Leader: 'leader'
} as const;
export type OrgMembershipTeamsInputTeamsInnerRoleEnum = typeof OrgMembershipTeamsInputTeamsInnerRoleEnum[keyof typeof OrgMembershipTeamsInputTeamsInnerRoleEnum];

/**
 * 
 * @export
 * @interface OrgSSODomain
 */
export interface OrgSSODomain {
    /**
     * 
     * @type {number}
     * @memberof OrgSSODomain
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof OrgSSODomain
     */
    domain: string;
    /**
     * 
     * @type {boolean}
     * @memberof OrgSSODomain
     */
    verified: boolean;
    /**
     * DNS record name to create for verification.
     * @type {string}
     * @memberof OrgSSODomain
     */
    verificationRecordName: string;
    /**
     * 
     * @type {string}
     * @memberof OrgSSODomain
     */
    verificationRecordType: string;
    /**
     * 
     * @type {string}
     * @memberof OrgSSODomain
     */
    verificationRecordValue: string;
    /**
     * 
     * @type {string}
     * @memberof OrgSSODomain
     */
    verifiedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof OrgSSODomain
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof OrgSSODomain
     */
    updatedAt: string;
}
/**
 * 
 * @export
 * @interface OrgSSOProvider
 */
export interface OrgSSOProvider {
    /**
     * 
     * @type {number}
     * @memberof OrgSSOProvider
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof OrgSSOProvider
     */
    orgId: number;
    /**
     * 
     * @type {string}
     * @memberof OrgSSOProvider
     */
    name: string;
    /**
     * Provider kind, such as oidc, github or saml.
     * @type {string}
     * @memberof OrgSSOProvider
     */
    kind: string;
    /**
     * 
     * @type {string}
     * @memberof OrgSSOProvider
     */
    issuerUrl: string;
    /**
     * 
     * @type {string}
     * @memberof OrgSSOProvider
     */
    clientId: string;
    /**
     * 
     * @type {string}
     * @memberof OrgSSOProvider
     */
    githubOrg?: string | null;
    /**
     * 
     * @type {string}
     * @memberof OrgSSOProvider
     */
    samlIdpMetadataUrl?: string | null;
    /**
     * Entity ID to configure in the SAML identity provider.
     * @type {string}
     * @memberof OrgSSOProvider
     */
    samlSpEntityId?: string | null;
    /**
     * 
     * @type {string}
     * @memberof OrgSSOProvider
     */
    samlSpMetadataUrl?: string | null;
    /**
     * Assertion consumer service URL to configure in the SAML identity provider.
     * @type {string}
     * @memberof OrgSSOProvider
     */
    samlAcsUrl?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof OrgSSOProvider
     */
    enabled: boolean;
    /**
     * Create a membership on first sign-in for people from a verified domain.
     * @type {boolean}
     * @memberof OrgSSOProvider
     */
    jitEnabled: boolean;
    /**
     * 
     * @type {Array<OrgSSODomain>}
     * @memberof OrgSSOProvider
     */
    domains: Array<OrgSSODomain>;
    /**
     * 
     * @type {string}
     * @memberof OrgSSOProvider
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof OrgSSOProvider
     */
    updatedAt: string;
}
/**
 * 
 * @export
 * @interface OrgSettings
 */
export interface OrgSettings {
    /**
     * Default build image retention for the organization's app environments.
     * @type {BuildImageCleanupSettings}
     * @memberof OrgSettings
     */
    buildImageCleanup?: BuildImageCleanupSettings;
}
/**
 * 
 * @export
 * @interface OrgSettingsInput
 */
export interface OrgSettingsInput {
    /**
     * 
     * @type {BuildImageCleanupSettingsInput}
     * @memberof OrgSettingsInput
     */
    buildImageCleanup: BuildImageCleanupSettingsInput;
}
/**
 * 
 * @export
 * @interface OrgSubscription
 */
export interface OrgSubscription {
    /**
     * 
     * @type {BillingSubscriptionStatus}
     * @memberof OrgSubscription
     */
    status: BillingSubscriptionStatus;
    /**
     * 
     * @type {OrgSubscriptionPlan}
     * @memberof OrgSubscription
     */
    plan?: OrgSubscriptionPlan;
}


/**
 * 
 * @export
 * @interface OrgSubscriptionDetails
 */
export interface OrgSubscriptionDetails {
    /**
     * 
     * @type {BillingSubscriptionStatus}
     * @memberof OrgSubscriptionDetails
     */
    status: BillingSubscriptionStatus;
    /**
     * 
     * @type {OrgSubscriptionPlanDetails}
     * @memberof OrgSubscriptionDetails
     */
    plan: OrgSubscriptionPlanDetails;
}


/**
 * 
 * @export
 * @interface OrgSubscriptionPlan
 */
export interface OrgSubscriptionPlan {
    /**
     * 
     * @type {string}
     * @memberof OrgSubscriptionPlan
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof OrgSubscriptionPlan
     */
    title: string;
}
/**
 * 
 * @export
 * @interface OrgSubscriptionPlanDetails
 */
export interface OrgSubscriptionPlanDetails {
    /**
     * 
     * @type {string}
     * @memberof OrgSubscriptionPlanDetails
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof OrgSubscriptionPlanDetails
     */
    title: string;
    /**
     * 
     * @type {number}
     * @memberof OrgSubscriptionPlanDetails
     */
    usage: number;
    /**
     * 
     * @type {number}
     * @memberof OrgSubscriptionPlanDetails
     */
    usageIncluded: number;
    /**
     * 
     * @type {number}
     * @memberof OrgSubscriptionPlanDetails
     */
    spendingLimit: number;
    /**
     * 
     * @type {number}
     * @memberof OrgSubscriptionPlanDetails
     */
    pricePerUnit: number;
    /**
     * 
     * @type {string}
     * @memberof OrgSubscriptionPlanDetails
     */
    unit: string;
}
/**
 * 
 * @export
 * @interface OrgUsageItem
 */
export interface OrgUsageItem {
    /**
     * 
     * @type {string}
     * @memberof OrgUsageItem
     */
    item: OrgUsageItemItemEnum;
    /**
     * 
     * @type {string}
     * @memberof OrgUsageItem
     */
    title: string;
    /**
     * Usage in unit over the period.
     * @type {number}
     * @memberof OrgUsageItem
     */
    quantity: number;
    /**
     * service-hour, minute, GB-hour, or USD for Wodby Cloud usage.
     * @type {string}
     * @memberof OrgUsageItem
     */
    unit: string;
    /**
     * Quantity at the public list price in USD, before included usage and discounts.
     * @type {number}
     * @memberof OrgUsageItem
     */
    amount: number;
    /**
     * This entry's share of what the invoices charged for the item's usage in the period, in USD before tax: the invoiced amount after included usage, discounts, and prorations, split between projects in proportion to amount. An item invoiced without recorded usage is shared to the organization row. Null while the invoiced amount is unknown.
     * @type {number}
     * @memberof OrgUsageItem
     */
    invoiceShare: number | null;
}


/**
 * @export
 */
export const OrgUsageItemItemEnum = {
    AppServices: 'app_services',
    CiMinutes: 'ci_minutes',
    RegistryStorage: 'registry_storage',
    BlobStorage: 'blob_storage',
    WodbyCloud: 'wodby_cloud',
    Other: 'other'
} as const;
export type OrgUsageItemItemEnum = typeof OrgUsageItemItemEnum[keyof typeof OrgUsageItemItemEnum];

/**
 * 
 * @export
 * @interface OrgUsagePeriod
 */
export interface OrgUsagePeriod {
    /**
     * 
     * @type {string}
     * @memberof OrgUsagePeriod
     */
    start: string;
    /**
     * Where the period ends. A past period ends where the next one starts; a plan change starts a new period early.
     * @type {string}
     * @memberof OrgUsagePeriod
     */
    end: string;
    /**
     * The subscription's current period, whose usage is still growing.
     * @type {boolean}
     * @memberof OrgUsagePeriod
     */
    current: boolean;
}
/**
 * 
 * @export
 * @interface OrgUsageProject
 */
export interface OrgUsageProject {
    /**
     * Null for usage of organization-owned resources and usage without a project.
     * @type {number}
     * @memberof OrgUsageProject
     */
    projectId: number | null;
    /**
     * The project name, empty for the organization row and deleted projects.
     * @type {string}
     * @memberof OrgUsageProject
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof OrgUsageProject
     */
    title: string;
    /**
     * The project no longer exists. Its recorded usage stays in the report.
     * @type {boolean}
     * @memberof OrgUsageProject
     */
    deleted: boolean;
    /**
     * Total of the items at the public list price in USD.
     * @type {number}
     * @memberof OrgUsageProject
     */
    amount: number;
    /**
     * Total of the items' invoice shares in USD before tax, null while the invoiced amount is unknown.
     * @type {number}
     * @memberof OrgUsageProject
     */
    invoiceShare: number | null;
    /**
     * 
     * @type {Array<OrgUsageItem>}
     * @memberof OrgUsageProject
     */
    items: Array<OrgUsageItem>;
}
/**
 * 
 * @export
 * @interface OrgUsageReport
 */
export interface OrgUsageReport {
    /**
     * 
     * @type {OrgUsagePeriod}
     * @memberof OrgUsageReport
     */
    period: OrgUsagePeriod;
    /**
     * Total of all projects at the public list price in USD.
     * @type {number}
     * @memberof OrgUsageReport
     */
    amount: number;
    /**
     * What the invoices charged for the report's items in the period, in USD before tax. Null while it is unknown: for the current period, a period that was not invoiced, or while an invoice is a draft.
     * @type {number}
     * @memberof OrgUsageReport
     */
    invoiceAmount: number | null;
    /**
     * Projects ordered by title, with the organization row last.
     * @type {Array<OrgUsageProject>}
     * @memberof OrgUsageReport
     */
    projects: Array<OrgUsageProject>;
}
/**
 * 
 * @export
 * @interface ProblemDetails
 */
export interface ProblemDetails {
    /**
     * 
     * @type {string}
     * @memberof ProblemDetails
     */
    type: string;
    /**
     * 
     * @type {string}
     * @memberof ProblemDetails
     */
    title: string;
    /**
     * 
     * @type {number}
     * @memberof ProblemDetails
     */
    status: number;
    /**
     * 
     * @type {string}
     * @memberof ProblemDetails
     */
    detail: string;
    /**
     * 
     * @type {string}
     * @memberof ProblemDetails
     */
    instance?: string;
    /**
     * 
     * @type {string}
     * @memberof ProblemDetails
     */
    code: string;
    /**
     * 
     * @type {string}
     * @memberof ProblemDetails
     */
    message: string;
    /**
     * 
     * @type {Array<ProblemFieldError>}
     * @memberof ProblemDetails
     */
    errors?: Array<ProblemFieldError>;
}
/**
 * 
 * @export
 * @interface ProblemFieldError
 */
export interface ProblemFieldError {
    /**
     * 
     * @type {string}
     * @memberof ProblemFieldError
     */
    field?: string;
    /**
     * 
     * @type {string}
     * @memberof ProblemFieldError
     */
    code?: string;
    /**
     * 
     * @type {string}
     * @memberof ProblemFieldError
     */
    detail: string;
}
/**
 * 
 * @export
 * @interface Project
 */
export interface Project {
    /**
     * 
     * @type {number}
     * @memberof Project
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof Project
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof Project
     */
    title: string;
    /**
     * 
     * @type {number}
     * @memberof Project
     */
    orgId: number;
    /**
     * 
     * @type {string}
     * @memberof Project
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof Project
     */
    updatedAt: string;
}
/**
 * 
 * @export
 * @interface ProjectMembership
 */
export interface ProjectMembership {
    /**
     * 
     * @type {number}
     * @memberof ProjectMembership
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof ProjectMembership
     */
    projectId: number;
    /**
     * 
     * @type {number}
     * @memberof ProjectMembership
     */
    orgMembershipId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof ProjectMembership
     */
    teamId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof ProjectMembership
     */
    role: ProjectMembershipRoleEnum;
    /**
     * The custom role when role is custom.
     * @type {number}
     * @memberof ProjectMembership
     */
    customRoleId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof ProjectMembership
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof ProjectMembership
     */
    updatedAt: string;
}


/**
 * @export
 */
export const ProjectMembershipRoleEnum = {
    Read: 'read',
    Write: 'write',
    Admin: 'admin',
    Developer: 'developer',
    DeveloperNonProduction: 'developer_non_production',
    Custom: 'custom'
} as const;
export type ProjectMembershipRoleEnum = typeof ProjectMembershipRoleEnum[keyof typeof ProjectMembershipRoleEnum];

/**
 * 
 * @export
 * @interface ProjectMembershipRoleInput
 */
export interface ProjectMembershipRoleInput {
    /**
     * 
     * @type {string}
     * @memberof ProjectMembershipRoleInput
     */
    role: ProjectMembershipRoleInputRoleEnum;
    /**
     * Required when role is custom; a custom role of the project's organization.
     * @type {number}
     * @memberof ProjectMembershipRoleInput
     */
    customRoleId?: number;
}


/**
 * @export
 */
export const ProjectMembershipRoleInputRoleEnum = {
    Read: 'read',
    Write: 'write',
    Admin: 'admin',
    Developer: 'developer',
    DeveloperNonProduction: 'developer_non_production',
    Custom: 'custom'
} as const;
export type ProjectMembershipRoleInputRoleEnum = typeof ProjectMembershipRoleInputRoleEnum[keyof typeof ProjectMembershipRoleInputRoleEnum];

/**
 * 
 * @export
 * @interface ProjectPermission
 */
export interface ProjectPermission {
    /**
     * 
     * @type {string}
     * @memberof ProjectPermission
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ProjectPermission
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof ProjectPermission
     */
    description: string;
    /**
     * 
     * @type {string}
     * @memberof ProjectPermission
     */
    scope: ProjectPermissionScopeEnum;
    /**
     * Every project role grants it, so it cannot be removed from a custom role.
     * @type {boolean}
     * @memberof ProjectPermission
     */
    alwaysGranted: boolean;
}


/**
 * @export
 */
export const ProjectPermissionScopeEnum = {
    Project: 'project',
    Environment: 'environment'
} as const;
export type ProjectPermissionScopeEnum = typeof ProjectPermissionScopeEnum[keyof typeof ProjectPermissionScopeEnum];

/**
 * 
 * @export
 * @interface ProjectRole
 */
export interface ProjectRole {
    /**
     * Custom role ID; absent for system roles.
     * @type {number}
     * @memberof ProjectRole
     */
    id?: number | null;
    /**
     * The system role, or custom.
     * @type {string}
     * @memberof ProjectRole
     */
    role: ProjectRoleRoleEnum;
    /**
     * 
     * @type {boolean}
     * @memberof ProjectRole
     */
    system: boolean;
    /**
     * 
     * @type {string}
     * @memberof ProjectRole
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ProjectRole
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof ProjectRole
     */
    description: string;
    /**
     * 
     * @type {Array<string>}
     * @memberof ProjectRole
     */
    projectPermissions: Array<string>;
    /**
     * Environment permissions by environment type (prod, staging, test, dev, feature).
     * @type {{ [key: string]: Array<string>; }}
     * @memberof ProjectRole
     */
    envPermissions: { [key: string]: Array<string>; };
    /**
     * 
     * @type {boolean}
     * @memberof ProjectRole
     */
    assignableToTeams: boolean;
    /**
     * Whether memberships with this system role can turn on runtime secret reveal.
     * @type {boolean}
     * @memberof ProjectRole
     */
    supportsRuntimeSecretReveal: boolean;
    /**
     * Project memberships holding a custom role. Visible to organization owners, admins and support.
     * @type {number}
     * @memberof ProjectRole
     */
    membershipCount: number;
    /**
     * 
     * @type {string}
     * @memberof ProjectRole
     */
    createdAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof ProjectRole
     */
    updatedAt?: string | null;
}


/**
 * @export
 */
export const ProjectRoleRoleEnum = {
    Read: 'read',
    Write: 'write',
    Admin: 'admin',
    Developer: 'developer',
    DeveloperNonProduction: 'developer_non_production',
    Custom: 'custom'
} as const;
export type ProjectRoleRoleEnum = typeof ProjectRoleRoleEnum[keyof typeof ProjectRoleRoleEnum];

/**
 * 
 * @export
 * @interface ProjectRoleInput
 */
export interface ProjectRoleInput {
    /**
     * Used when creating a role. Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof ProjectRoleInput
     */
    orgId?: number;
    /**
     * Lowercase letters, digits, dashes or underscores; unique in the organization.
     * @type {string}
     * @memberof ProjectRoleInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ProjectRoleInput
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof ProjectRoleInput
     */
    description?: string;
    /**
     * 
     * @type {Array<string>}
     * @memberof ProjectRoleInput
     */
    projectPermissions: Array<string>;
    /**
     * Environment permissions by environment type (prod, staging, test, dev, feature).
     * @type {{ [key: string]: Array<string>; }}
     * @memberof ProjectRoleInput
     */
    envPermissions: { [key: string]: Array<string>; };
}
/**
 * 
 * @export
 * @interface ProjectShareInput
 */
export interface ProjectShareInput {
    /**
     * 
     * @type {number}
     * @memberof ProjectShareInput
     */
    projectId: number;
    /**
     * 
     * @type {string}
     * @memberof ProjectShareInput
     */
    access: ProjectShareInputAccessEnum;
}


/**
 * @export
 */
export const ProjectShareInputAccessEnum = {
    Read: 'read',
    Write: 'write'
} as const;
export type ProjectShareInputAccessEnum = typeof ProjectShareInputAccessEnum[keyof typeof ProjectShareInputAccessEnum];

/**
 * 
 * @export
 * @interface Provider
 */
export interface Provider {
    /**
     * 
     * @type {number}
     * @memberof Provider
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof Provider
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof Provider
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof Provider
     */
    status: string;
    /**
     * 
     * @type {boolean}
     * @memberof Provider
     */
    _public: boolean;
    /**
     * 
     * @type {number}
     * @memberof Provider
     */
    revId: number;
    /**
     * 
     * @type {number}
     * @memberof Provider
     */
    orgId: number;
    /**
     * org when the organization owns the resource, project when one project owns it.
     * @type {string}
     * @memberof Provider
     */
    ownershipScope: ProviderOwnershipScopeEnum;
    /**
     * 
     * @type {number}
     * @memberof Provider
     */
    ownerProjectId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof Provider
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof Provider
     */
    updatedAt: string;
}


/**
 * @export
 */
export const ProviderOwnershipScopeEnum = {
    Org: 'org',
    Project: 'project'
} as const;
export type ProviderOwnershipScopeEnum = typeof ProviderOwnershipScopeEnum[keyof typeof ProviderOwnershipScopeEnum];

/**
 * 
 * @export
 * @interface ProviderManifestInput
 */
export interface ProviderManifestInput {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof ProviderManifestInput
     */
    orgId?: number;
    /**
     * 
     * @type {number}
     * @memberof ProviderManifestInput
     */
    projectId?: number | null;
    /**
     * Complete variable provider manifest YAML.
     * @type {string}
     * @memberof ProviderManifestInput
     */
    manifestYaml: string;
}
/**
 * 
 * @export
 * @interface ProviderManifestUpdateInput
 */
export interface ProviderManifestUpdateInput {
    /**
     * Complete versioned variable provider manifest YAML.
     * @type {string}
     * @memberof ProviderManifestUpdateInput
     */
    manifestYaml: string;
}
/**
 * 
 * @export
 * @interface ProviderRevision
 */
export interface ProviderRevision {
    /**
     * 
     * @type {number}
     * @memberof ProviderRevision
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof ProviderRevision
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ProviderRevision
     */
    icon: string;
    /**
     * 
     * @type {string}
     * @memberof ProviderRevision
     */
    title: string;
    /**
     * 
     * @type {number}
     * @memberof ProviderRevision
     */
    number: number;
    /**
     * 
     * @type {string}
     * @memberof ProviderRevision
     */
    version: string;
    /**
     * 
     * @type {number}
     * @memberof ProviderRevision
     */
    providerId: number;
    /**
     * 
     * @type {{ [key: string]: any; }}
     * @memberof ProviderRevision
     */
    manifest?: { [key: string]: any; };
    /**
     * 
     * @type {boolean}
     * @memberof ProviderRevision
     */
    permissionAudit: boolean;
    /**
     * 
     * @type {string}
     * @memberof ProviderRevision
     */
    createdAt: string;
}
/**
 * 
 * @export
 * @interface ProviderSettingsInput
 */
export interface ProviderSettingsInput {
    /**
     * 
     * @type {GitAutoUpdateSettingsInput}
     * @memberof ProviderSettingsInput
     */
    gitAutoUpdate: GitAutoUpdateSettingsInput;
}
/**
 * 
 * @export
 * @interface ProvidersResponse
 */
export interface ProvidersResponse {
    /**
     * 
     * @type {Array<Provider>}
     * @memberof ProvidersResponse
     */
    items: Array<Provider>;
    /**
     * 
     * @type {number}
     * @memberof ProvidersResponse
     */
    totalCount: number;
    /**
     * 
     * @type {number}
     * @memberof ProvidersResponse
     */
    nextPage?: number | null;
}
/**
 * 
 * @export
 * @interface RemoteGitRepo
 */
export interface RemoteGitRepo {
    /**
     * 
     * @type {string}
     * @memberof RemoteGitRepo
     */
    id: string;
    /**
     * 
     * @type {string}
     * @memberof RemoteGitRepo
     */
    name: string;
}
/**
 * 
 * @export
 * @interface RemoteGitRepoFilePresence
 */
export interface RemoteGitRepoFilePresence {
    /**
     * 
     * @type {boolean}
     * @memberof RemoteGitRepoFilePresence
     */
    _exists: boolean;
}
/**
 * 
 * @export
 * @interface RemoveK3SClusterNodeInput
 */
export interface RemoveK3SClusterNodeInput {
    /**
     * 
     * @type {string}
     * @memberof RemoveK3SClusterNodeInput
     */
    nodeName: string;
    /**
     * Remove the node even though it stores persistent volumes, which loses their data.
     * @type {boolean}
     * @memberof RemoveK3SClusterNodeInput
     */
    force?: boolean;
}
/**
 * 
 * @export
 * @interface RepeatTaskRequest
 */
export interface RepeatTaskRequest {
    /**
     * 
     * @type {boolean}
     * @memberof RepeatTaskRequest
     */
    force: boolean;
}
/**
 * 
 * @export
 * @interface ResolveIntegrationResult
 */
export interface ResolveIntegrationResult {
    /**
     * 
     * @type {Integration}
     * @memberof ResolveIntegrationResult
     */
    integration: Integration;
    /**
     * 
     * @type {boolean}
     * @memberof ResolveIntegrationResult
     */
    created: boolean;
}
/**
 * 
 * @export
 * @interface ResolvedServiceConfig
 */
export interface ResolvedServiceConfig {
    /**
     * 
     * @type {string}
     * @memberof ResolvedServiceConfig
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ResolvedServiceConfig
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof ResolvedServiceConfig
     */
    filepath: string;
    /**
     * 
     * @type {string}
     * @memberof ResolvedServiceConfig
     */
    manifestVersion?: string | null;
    /**
     * Whether the default content comes from the service image or its repository.
     * @type {string}
     * @memberof ResolvedServiceConfig
     */
    defaultSource: ResolvedServiceConfigDefaultSourceEnum;
    /**
     * 
     * @type {string}
     * @memberof ResolvedServiceConfig
     */
    defaultConfig?: string | null;
    /**
     * 
     * @type {string}
     * @memberof ResolvedServiceConfig
     */
    status: ResolvedServiceConfigStatusEnum;
    /**
     * 
     * @type {boolean}
     * @memberof ResolvedServiceConfig
     */
    legacyFallback: boolean;
    /**
     * 
     * @type {string}
     * @memberof ResolvedServiceConfig
     */
    image?: string | null;
    /**
     * 
     * @type {string}
     * @memberof ResolvedServiceConfig
     */
    imageDigest?: string | null;
    /**
     * 
     * @type {string}
     * @memberof ResolvedServiceConfig
     */
    sourcePath?: string | null;
    /**
     * 
     * @type {string}
     * @memberof ResolvedServiceConfig
     */
    platform: string;
    /**
     * 
     * @type {string}
     * @memberof ResolvedServiceConfig
     */
    error?: string | null;
    /**
     * 
     * @type {string}
     * @memberof ResolvedServiceConfig
     */
    fetchedAt?: string | null;
}


/**
 * @export
 */
export const ResolvedServiceConfigDefaultSourceEnum = {
    Image: 'image',
    Repository: 'repository'
} as const;
export type ResolvedServiceConfigDefaultSourceEnum = typeof ResolvedServiceConfigDefaultSourceEnum[keyof typeof ResolvedServiceConfigDefaultSourceEnum];

/**
 * @export
 */
export const ResolvedServiceConfigStatusEnum = {
    Pending: 'pending',
    Ready: 'ready',
    Failed: 'failed',
    DigestDrift: 'digest_drift'
} as const;
export type ResolvedServiceConfigStatusEnum = typeof ResolvedServiceConfigStatusEnum[keyof typeof ResolvedServiceConfigStatusEnum];

/**
 * 
 * @export
 * @interface ResourcePreset
 */
export interface ResourcePreset {
    /**
     * Set only for an organization's custom presets.
     * @type {number}
     * @memberof ResourcePreset
     */
    id?: number;
    /**
     * 
     * @type {string}
     * @memberof ResourcePreset
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ResourcePreset
     */
    title: string;
    /**
     * Requested CPU in millicores.
     * @type {number}
     * @memberof ResourcePreset
     */
    requestCPU?: number | null;
    /**
     * Requested memory in MiB.
     * @type {number}
     * @memberof ResourcePreset
     */
    requestMem?: number | null;
    /**
     * CPU limit in millicores.
     * @type {number}
     * @memberof ResourcePreset
     */
    limitCPU?: number | null;
    /**
     * Memory limit in MiB.
     * @type {number}
     * @memberof ResourcePreset
     */
    limitMem?: number | null;
    /**
     * Wodby's own presets, whose values never change.
     * @type {boolean}
     * @memberof ResourcePreset
     */
    system: boolean;
}
/**
 * Set at least one value. CPU is in millicores (multiples of 10), memory in MiB (multiples of 16).
 * @export
 * @interface ResourcePresetInput
 */
export interface ResourcePresetInput {
    /**
     * Used when creating a preset. Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof ResourcePresetInput
     */
    orgId?: number;
    /**
     * Lowercase letters, digits and dashes; unique in the organization and not the name of a Wodby preset.
     * @type {string}
     * @memberof ResourcePresetInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ResourcePresetInput
     */
    title: string;
    /**
     * 
     * @type {number}
     * @memberof ResourcePresetInput
     */
    requestCPU?: number | null;
    /**
     * 
     * @type {number}
     * @memberof ResourcePresetInput
     */
    requestMem?: number | null;
    /**
     * 
     * @type {number}
     * @memberof ResourcePresetInput
     */
    limitCPU?: number | null;
    /**
     * 
     * @type {number}
     * @memberof ResourcePresetInput
     */
    limitMem?: number | null;
}
/**
 * 
 * @export
 * @interface ResourceProjectShare
 */
export interface ResourceProjectShare {
    /**
     * 
     * @type {number}
     * @memberof ResourceProjectShare
     */
    projectId: number;
    /**
     * 
     * @type {string}
     * @memberof ResourceProjectShare
     */
    role: ResourceProjectShareRoleEnum;
}


/**
 * @export
 */
export const ResourceProjectShareRoleEnum = {
    Owner: 'owner',
    Write: 'write',
    Read: 'read'
} as const;
export type ResourceProjectShareRoleEnum = typeof ResourceProjectShareRoleEnum[keyof typeof ResourceProjectShareRoleEnum];

/**
 * Who owns a resource and which projects can use it.
 * @export
 * @interface ResourceSharing
 */
export interface ResourceSharing {
    /**
     * org when the organization owns the resource, project when one project owns it.
     * @type {string}
     * @memberof ResourceSharing
     */
    ownershipScope: ResourceSharingOwnershipScopeEnum;
    /**
     * Project that owns the resource when ownershipScope is project.
     * @type {number}
     * @memberof ResourceSharing
     */
    ownerProjectId?: number | null;
    /**
     * True when every project in the organization can use the resource without a project share. Only organization-owned clusters, integrations, services and stacks can be available to all projects; it is always false for other resources.
     * @type {boolean}
     * @memberof ResourceSharing
     */
    availableToAllProjects: boolean;
    /**
     * Projects the resource is shared with that you can see. The owning project has the owner role.
     * @type {Array<ResourceProjectShare>}
     * @memberof ResourceSharing
     */
    sharedProjects: Array<ResourceProjectShare>;
}


/**
 * @export
 */
export const ResourceSharingOwnershipScopeEnum = {
    Org: 'org',
    Project: 'project'
} as const;
export type ResourceSharingOwnershipScopeEnum = typeof ResourceSharingOwnershipScopeEnum[keyof typeof ResourceSharingOwnershipScopeEnum];

/**
 * 
 * @export
 * @interface ResourceSharingInput
 */
export interface ResourceSharingInput {
    /**
     * org to make the organization the owner, project to make one project the owner.
     * @type {string}
     * @memberof ResourceSharingInput
     */
    ownershipScope: ResourceSharingInputOwnershipScopeEnum;
    /**
     * Project that becomes the owner. Required when ownershipScope is project.
     * @type {number}
     * @memberof ResourceSharingInput
     */
    ownerProjectId?: number | null;
    /**
     * The complete list of project shares. A project left out loses its share. The owning project always keeps write access. You need Admin access to every project whose share you add or remove.
     * @type {Array<ProjectShareInput>}
     * @memberof ResourceSharingInput
     */
    sharedProjects: Array<ProjectShareInput>;
    /**
     * Lets every project in the organization use the resource without a project share. Only organization-owned clusters, integrations, services and stacks can be available to all projects. Omit it to keep the current setting.
     * @type {boolean}
     * @memberof ResourceSharingInput
     */
    availableToAllProjects?: boolean | null;
}


/**
 * @export
 */
export const ResourceSharingInputOwnershipScopeEnum = {
    Org: 'org',
    Project: 'project'
} as const;
export type ResourceSharingInputOwnershipScopeEnum = typeof ResourceSharingInputOwnershipScopeEnum[keyof typeof ResourceSharingInputOwnershipScopeEnum];

/**
 * 
 * @export
 * @interface ResourcesInput
 */
export interface ResourcesInput {
    /**
     * Omitted or null preserves an existing GPU override. Count zero disables GPUs.
     * @type {GPUResources}
     * @memberof ResourcesInput
     */
    gpu?: GPUResources | null;
    /**
     * 
     * @type {string}
     * @memberof ResourcesInput
     */
    workload?: string | null;
    /**
     * 
     * @type {string}
     * @memberof ResourcesInput
     */
    container?: string | null;
    /**
     * Name of a Wodby preset or of a custom preset of the organization, from listResourcePresets. Its values fill the CPU and memory fields this input leaves out; the values are stored, not the preset.
     * @type {string}
     * @memberof ResourcesInput
     */
    preset?: string | null;
    /**
     * 
     * @type {number}
     * @memberof ResourcesInput
     */
    requestCPU?: number | null;
    /**
     * 
     * @type {number}
     * @memberof ResourcesInput
     */
    requestMem?: number | null;
    /**
     * 
     * @type {number}
     * @memberof ResourcesInput
     */
    limitCPU?: number | null;
    /**
     * 
     * @type {number}
     * @memberof ResourcesInput
     */
    limitMem?: number | null;
}
/**
 * 
 * @export
 * @interface ScalabilityInput
 */
export interface ScalabilityInput {
    /**
     * 
     * @type {number}
     * @memberof ScalabilityInput
     */
    averageCPU: number;
    /**
     * 
     * @type {number}
     * @memberof ScalabilityInput
     */
    minReplicas: number;
    /**
     * 
     * @type {number}
     * @memberof ScalabilityInput
     */
    maxReplicas: number;
}
/**
 * 
 * @export
 * @interface ScaleClusterInput
 */
export interface ScaleClusterInput {
    /**
     * 
     * @type {number}
     * @memberof ScaleClusterInput
     */
    minNodeCount: number;
    /**
     * 
     * @type {number}
     * @memberof ScaleClusterInput
     */
    maxNodeCount: number;
}
/**
 * 
 * @export
 * @interface SearchIntegrationsInput
 */
export interface SearchIntegrationsInput {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof SearchIntegrationsInput
     */
    orgId?: number;
    /**
     * 
     * @type {Array<number>}
     * @memberof SearchIntegrationsInput
     */
    projectIds?: Array<number>;
    /**
     * 
     * @type {Array<string>}
     * @memberof SearchIntegrationsInput
     */
    types?: Array<SearchIntegrationsInputTypesEnum>;
    /**
     * 
     * @type {Array<string>}
     * @memberof SearchIntegrationsInput
     */
    statuses?: Array<SearchIntegrationsInputStatusesEnum>;
    /**
     * 
     * @type {Array<string>}
     * @memberof SearchIntegrationsInput
     */
    labels?: Array<string>;
    /**
     * 
     * @type {Array<IntegrationVariableRequirementInput>}
     * @memberof SearchIntegrationsInput
     */
    variables?: Array<IntegrationVariableRequirementInput>;
    /**
     * 
     * @type {number}
     * @memberof SearchIntegrationsInput
     * @deprecated
     */
    envId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof SearchIntegrationsInput
     */
    envType?: SearchIntegrationsInputEnvTypeEnum | null;
}


/**
 * @export
 */
export const SearchIntegrationsInputTypesEnum = {
    Git: 'GIT',
    Storage: 'STORAGE',
    Kubernetes: 'KUBERNETES',
    Db: 'DB',
    Variable: 'VARIABLE',
    Registry: 'REGISTRY',
    Nfs: 'NFS',
    Ci: 'CI',
    Smtp: 'SMTP',
    ApplicationAccess: 'APPLICATION_ACCESS',
    Vpn: 'VPN',
    SecretStore: 'SECRET_STORE'
} as const;
export type SearchIntegrationsInputTypesEnum = typeof SearchIntegrationsInputTypesEnum[keyof typeof SearchIntegrationsInputTypesEnum];

/**
 * @export
 */
export const SearchIntegrationsInputStatusesEnum = {
    Ok: 'OK',
    Creating: 'CREATING',
    Deleting: 'DELETING',
    Deleted: 'DELETED',
    Disabled: 'DISABLED',
    Deprecated: 'DEPRECATED',
    Eol: 'EOL',
    Abandoned: 'ABANDONED',
    Errored: 'ERRORED',
    Updating: 'UPDATING',
    Expired: 'EXPIRED'
} as const;
export type SearchIntegrationsInputStatusesEnum = typeof SearchIntegrationsInputStatusesEnum[keyof typeof SearchIntegrationsInputStatusesEnum];

/**
 * @export
 */
export const SearchIntegrationsInputEnvTypeEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type SearchIntegrationsInputEnvTypeEnum = typeof SearchIntegrationsInputEnvTypeEnum[keyof typeof SearchIntegrationsInputEnvTypeEnum];

/**
 * The key in the app environment's secret store an environment variable reads its value from.
 * @export
 * @interface SecretStoreRef
 */
export interface SecretStoreRef {
    /**
     * 
     * @type {string}
     * @memberof SecretStoreRef
     */
    kind: string;
    /**
     * 
     * @type {string}
     * @memberof SecretStoreRef
     */
    key: string;
    /**
     * 
     * @type {string}
     * @memberof SecretStoreRef
     */
    property?: string | null;
}
/**
 * A key in the app environment's secret store for an environment variable to read its value from. The variable is available at runtime only.
 * @export
 * @interface SecretStoreRefInput
 */
export interface SecretStoreRefInput {
    /**
     * Which secret store of the environment's integration to read, such as secrets-manager or parameter-store. Required when the integration has more than one.
     * @type {string}
     * @memberof SecretStoreRefInput
     */
    kind?: string | null;
    /**
     * The secret, parameter or 1Password item to read.
     * @type {string}
     * @memberof SecretStoreRefInput
     */
    key: string;
    /**
     * One property of a structured value, such as a JSON field or a 1Password item field.
     * @type {string}
     * @memberof SecretStoreRefInput
     */
    property?: string | null;
}
/**
 * 
 * @export
 * @interface Service
 */
export interface Service {
    /**
     * 
     * @type {number}
     * @memberof Service
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof Service
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof Service
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof Service
     */
    type: string;
    /**
     * 
     * @type {string}
     * @memberof Service
     */
    status: string;
    /**
     * 
     * @type {boolean}
     * @memberof Service
     */
    external: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof Service
     */
    _public: boolean;
    /**
     * 
     * @type {number}
     * @memberof Service
     */
    revId: number;
    /**
     * 
     * @type {number}
     * @memberof Service
     */
    latestRevNumber: number;
    /**
     * 
     * @type {number}
     * @memberof Service
     */
    orgId: number;
    /**
     * org when the organization owns the resource, project when one project owns it.
     * @type {string}
     * @memberof Service
     */
    ownershipScope: ServiceOwnershipScopeEnum;
    /**
     * 
     * @type {number}
     * @memberof Service
     */
    ownerProjectId?: number | null;
    /**
     * True when every project in the organization can use the resource without a project share.
     * @type {boolean}
     * @memberof Service
     */
    availableToAllProjects: boolean;
    /**
     * 
     * @type {ServiceSettings}
     * @memberof Service
     */
    settings?: ServiceSettings;
    /**
     * 
     * @type {ServiceVulnerabilityHealth}
     * @memberof Service
     */
    vulnerabilities?: ServiceVulnerabilityHealth;
    /**
     * When the service was archived. Absent while the service is in use.
     * @type {string}
     * @memberof Service
     */
    archivedAt?: string;
    /**
     * Why the service is archived: manual when someone archived it, removed_from_git when a Git update no longer found it in its repository. A removed_from_git service is unarchived and updated when it returns to the repository. Absent while the service is in use.
     * @type {string}
     * @memberof Service
     */
    archiveReason?: ServiceArchiveReasonEnum;
    /**
     * 
     * @type {string}
     * @memberof Service
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof Service
     */
    updatedAt: string;
}


/**
 * @export
 */
export const ServiceOwnershipScopeEnum = {
    Org: 'org',
    Project: 'project'
} as const;
export type ServiceOwnershipScopeEnum = typeof ServiceOwnershipScopeEnum[keyof typeof ServiceOwnershipScopeEnum];

/**
 * @export
 */
export const ServiceArchiveReasonEnum = {
    Manual: 'manual',
    RemovedFromGit: 'removed_from_git'
} as const;
export type ServiceArchiveReasonEnum = typeof ServiceArchiveReasonEnum[keyof typeof ServiceArchiveReasonEnum];

/**
 * 
 * @export
 * @interface ServiceAutoBaseRevisionUpdateSettings
 */
export interface ServiceAutoBaseRevisionUpdateSettings {
    /**
     * 
     * @type {boolean}
     * @memberof ServiceAutoBaseRevisionUpdateSettings
     */
    enabled: boolean;
}
/**
 * 
 * @export
 * @interface ServiceAutoBaseRevisionUpdateSettingsInput
 */
export interface ServiceAutoBaseRevisionUpdateSettingsInput {
    /**
     * 
     * @type {boolean}
     * @memberof ServiceAutoBaseRevisionUpdateSettingsInput
     */
    enabled: boolean;
}
/**
 * 
 * @export
 * @interface ServiceDeploymentConfiguration
 */
export interface ServiceDeploymentConfiguration {
    /**
     * 
     * @type {ServiceDeploymentPolicy}
     * @memberof ServiceDeploymentConfiguration
     */
    override: ServiceDeploymentPolicy;
    /**
     * 
     * @type {ServiceDeploymentPolicy}
     * @memberof ServiceDeploymentConfiguration
     */
    effective: ServiceDeploymentPolicy;
    /**
     * 
     * @type {Array<ServiceWorkloadDeploymentConfiguration>}
     * @memberof ServiceDeploymentConfiguration
     */
    workloads: Array<ServiceWorkloadDeploymentConfiguration>;
}
/**
 * Replaces the complete service-level deployment override. An empty object clears it.
 * @export
 * @interface ServiceDeploymentConfigurationInput
 */
export interface ServiceDeploymentConfigurationInput {
    /**
     * 
     * @type {ServiceDeploymentStrategy}
     * @memberof ServiceDeploymentConfigurationInput
     */
    strategy?: ServiceDeploymentStrategy;
    /**
     * Absolute number or percentage, such as `0` or `25%`.
     * @type {string}
     * @memberof ServiceDeploymentConfigurationInput
     */
    maxUnavailable?: string;
    /**
     * Absolute number or percentage, such as `1` or `25%`.
     * @type {string}
     * @memberof ServiceDeploymentConfigurationInput
     */
    maxSurge?: string;
    /**
     * Go duration, such as `10s`.
     * @type {string}
     * @memberof ServiceDeploymentConfigurationInput
     */
    minReady?: string;
    /**
     * Go duration, such as `15m`.
     * @type {string}
     * @memberof ServiceDeploymentConfigurationInput
     */
    progressDeadline?: string;
    /**
     * Go duration, such as `11m`.
     * @type {string}
     * @memberof ServiceDeploymentConfigurationInput
     */
    shutdownGracePeriod?: string;
    /**
     * 
     * @type {Array<ServiceWorkloadDeploymentInput>}
     * @memberof ServiceDeploymentConfigurationInput
     */
    workloads?: Array<ServiceWorkloadDeploymentInput>;
}


/**
 * 
 * @export
 * @interface ServiceDeploymentInput
 */
export interface ServiceDeploymentInput {
    /**
     * 
     * @type {string}
     * @memberof ServiceDeploymentInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ServiceDeploymentInput
     */
    image: string;
    /**
     * Set by the CI build when the image was produced from a Dockerfile that does not derive from the service image.
     * @type {boolean}
     * @memberof ServiceDeploymentInput
     */
    unmanagedImage?: boolean | null;
    /**
     * Repository path of an author-provided Dockerfile, reported by the CI build.
     * @type {string}
     * @memberof ServiceDeploymentInput
     */
    dockerfilePath?: string | null;
    /**
     * SHA-256 of the Dockerfile that produced the image, reported by the CI build.
     * @type {string}
     * @memberof ServiceDeploymentInput
     */
    dockerfileHash?: string | null;
}
/**
 * 
 * @export
 * @interface ServiceDeploymentPolicy
 */
export interface ServiceDeploymentPolicy {
    /**
     * 
     * @type {ServiceDeploymentStrategy}
     * @memberof ServiceDeploymentPolicy
     */
    strategy?: ServiceDeploymentStrategy;
    /**
     * Absolute number or percentage, such as `0` or `25%`.
     * @type {string}
     * @memberof ServiceDeploymentPolicy
     */
    maxUnavailable?: string;
    /**
     * Absolute number or percentage, such as `1` or `25%`.
     * @type {string}
     * @memberof ServiceDeploymentPolicy
     */
    maxSurge?: string;
    /**
     * Go duration, such as `10s`.
     * @type {string}
     * @memberof ServiceDeploymentPolicy
     */
    minReady?: string;
    /**
     * Go duration, such as `15m`.
     * @type {string}
     * @memberof ServiceDeploymentPolicy
     */
    progressDeadline?: string;
    /**
     * Go duration, such as `11m`.
     * @type {string}
     * @memberof ServiceDeploymentPolicy
     */
    shutdownGracePeriod?: string;
}



/**
 * 
 * @export
 */
export const ServiceDeploymentStrategy = {
    Rolling: 'ROLLING',
    Recreate: 'RECREATE',
    OnDelete: 'ON_DELETE'
} as const;
export type ServiceDeploymentStrategy = typeof ServiceDeploymentStrategy[keyof typeof ServiceDeploymentStrategy];

/**
 * Set for an inherited service revision whose base service has a newer version than its fromVersionConstraint, or its exact fromVersion, allows. Raising the constraint in the inherited service's manifest lets it use that version.
 * @export
 * @interface ServiceExcludedBaseVersion
 */
export interface ServiceExcludedBaseVersion {
    /**
     * 
     * @type {number}
     * @memberof ServiceExcludedBaseVersion
     */
    baseServiceRevisionId: number;
    /**
     * 
     * @type {string}
     * @memberof ServiceExcludedBaseVersion
     */
    baseServiceName: string;
    /**
     * The base service's newest version, which the inherited revision does not allow.
     * @type {string}
     * @memberof ServiceExcludedBaseVersion
     */
    baseServiceVersion: string;
    /**
     * 
     * @type {number}
     * @memberof ServiceExcludedBaseVersion
     */
    baseServiceRevNumber: number;
    /**
     * The base service version this revision was built from.
     * @type {string}
     * @memberof ServiceExcludedBaseVersion
     */
    currentVersion: string;
    /**
     * The inherited manifest's fromVersionConstraint. Absent when the manifest pins an exact fromVersion.
     * @type {string}
     * @memberof ServiceExcludedBaseVersion
     */
    fromVersionConstraint?: string | null;
}
/**
 * 
 * @export
 * @interface ServiceIntegrationRequirement
 */
export interface ServiceIntegrationRequirement {
    /**
     * 
     * @type {string}
     * @memberof ServiceIntegrationRequirement
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ServiceIntegrationRequirement
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof ServiceIntegrationRequirement
     */
    type: ServiceIntegrationRequirementTypeEnum;
    /**
     * 
     * @type {Array<string>}
     * @memberof ServiceIntegrationRequirement
     */
    labels?: Array<string>;
    /**
     * 
     * @type {Array<IntegrationVariableRequirement>}
     * @memberof ServiceIntegrationRequirement
     */
    variables: Array<IntegrationVariableRequirement>;
    /**
     * 
     * @type {Array<ServiceManifestEnvVar>}
     * @memberof ServiceIntegrationRequirement
     */
    env: Array<ServiceManifestEnvVar>;
    /**
     * 
     * @type {boolean}
     * @memberof ServiceIntegrationRequirement
     */
    required: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof ServiceIntegrationRequirement
     */
    multiple: boolean;
}


/**
 * @export
 */
export const ServiceIntegrationRequirementTypeEnum = {
    Git: 'GIT',
    Storage: 'STORAGE',
    Kubernetes: 'KUBERNETES',
    Db: 'DB',
    Variable: 'VARIABLE',
    Registry: 'REGISTRY',
    Nfs: 'NFS',
    Ci: 'CI',
    Smtp: 'SMTP',
    ApplicationAccess: 'APPLICATION_ACCESS',
    Vpn: 'VPN',
    SecretStore: 'SECRET_STORE'
} as const;
export type ServiceIntegrationRequirementTypeEnum = typeof ServiceIntegrationRequirementTypeEnum[keyof typeof ServiceIntegrationRequirementTypeEnum];

/**
 * Typed fields of a service revision's manifest. raw holds the complete manifest as JSON, including the sections that have no typed field here.
 * @export
 * @interface ServiceManifest
 */
export interface ServiceManifest {
    [key: string]: any | any;
    /**
     * 
     * @type {string}
     * @memberof ServiceManifest
     */
    raw: string;
    /**
     * 
     * @type {boolean}
     * @memberof ServiceManifest
     */
    scalable: boolean;
    /**
     * Whether the service asks for its public HTTP endpoints to be protected with basic auth by default.
     * @type {boolean}
     * @memberof ServiceManifest
     */
    basicAuth: boolean;
    /**
     * 
     * @type {Array<string>}
     * @memberof ServiceManifest
     */
    labels?: Array<string>;
    /**
     * Whether links of services in other app environments, of the same app or another one, may point at this service.
     * @type {boolean}
     * @memberof ServiceManifest
     */
    crossApp: boolean;
    /**
     * Values the services linking to this one read as {{link.exports.<name>}}.
     * @type {Array<ServiceManifestExport>}
     * @memberof ServiceManifest
     */
    exports: Array<ServiceManifestExport>;
    /**
     * 
     * @type {Array<ServiceIntegrationRequirement>}
     * @memberof ServiceManifest
     */
    integrations?: Array<ServiceIntegrationRequirement>;
    /**
     * 
     * @type {Array<ServiceManifestLink>}
     * @memberof ServiceManifest
     */
    links?: Array<ServiceManifestLink>;
    /**
     * Links that are alternatives to one another. An enabled app service needs at least min of them configured.
     * @type {Array<ServiceManifestLinkGroup>}
     * @memberof ServiceManifest
     */
    linkGroups?: Array<ServiceManifestLinkGroup>;
}
/**
 * 
 * @export
 * @interface ServiceManifestEnvVar
 */
export interface ServiceManifestEnvVar {
    /**
     * 
     * @type {string}
     * @memberof ServiceManifestEnvVar
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ServiceManifestEnvVar
     */
    value: string;
    /**
     * 
     * @type {boolean}
     * @memberof ServiceManifestEnvVar
     */
    secret: boolean;
    /**
     * 
     * @type {string}
     * @memberof ServiceManifestEnvVar
     */
    env?: string;
    /**
     * 
     * @type {boolean}
     * @memberof ServiceManifestEnvVar
     */
    runtime: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof ServiceManifestEnvVar
     */
    build: boolean;
}
/**
 * 
 * @export
 * @interface ServiceManifestExport
 */
export interface ServiceManifestExport {
    /**
     * 
     * @type {string}
     * @memberof ServiceManifestExport
     */
    name: string;
    /**
     * 
     * @type {boolean}
     * @memberof ServiceManifestExport
     */
    secret: boolean;
}
/**
 * 
 * @export
 * @interface ServiceManifestLink
 */
export interface ServiceManifestLink {
    /**
     * 
     * @type {string}
     * @memberof ServiceManifestLink
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ServiceManifestLink
     */
    title: string;
    /**
     * 
     * @type {boolean}
     * @memberof ServiceManifestLink
     */
    required: boolean;
    /**
     * The services the link may point at. A target must match one selector.
     * @type {Array<ServiceManifestLinkSelector>}
     * @memberof ServiceManifestLink
     */
    selectors?: Array<ServiceManifestLinkSelector>;
    /**
     * Whether the link accepts a custom target, whose values a user enters instead of choosing a target service.
     * @type {boolean}
     * @memberof ServiceManifestLink
     */
    custom: boolean;
    /**
     * Whether the link may point at a service of another app environment that accepts it. Across environments the link reads only the target's exports.
     * @type {boolean}
     * @memberof ServiceManifestLink
     */
    crossApp: boolean;
    /**
     * The values the link hands to the service, whatever it points at.
     * @type {Array<ServiceManifestLinkValue>}
     * @memberof ServiceManifestLink
     */
    values: Array<ServiceManifestLinkValue>;
}
/**
 * 
 * @export
 * @interface ServiceManifestLinkGroup
 */
export interface ServiceManifestLinkGroup {
    /**
     * 
     * @type {string}
     * @memberof ServiceManifestLinkGroup
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ServiceManifestLinkGroup
     */
    title?: string | null;
    /**
     * Names of the links in the group.
     * @type {Array<string>}
     * @memberof ServiceManifestLinkGroup
     */
    links: Array<string>;
    /**
     * 
     * @type {number}
     * @memberof ServiceManifestLinkGroup
     */
    min: number;
}
/**
 * 
 * @export
 * @interface ServiceManifestLinkSelector
 */
export interface ServiceManifestLinkSelector {
    /**
     * The service type a target must have, in upper case, such as DB or DATASTORE.
     * @type {string}
     * @memberof ServiceManifestLinkSelector
     */
    type: string;
    /**
     * The service version a target must run, when the selector asks for one.
     * @type {string}
     * @memberof ServiceManifestLinkSelector
     */
    option?: string;
    /**
     * Labels a target service must all have.
     * @type {Array<string>}
     * @memberof ServiceManifestLinkSelector
     */
    labels?: Array<string>;
}
/**
 * A value a service link hands to the service. A custom target of the link needs it unless it is optional.
 * @export
 * @interface ServiceManifestLinkValue
 */
export interface ServiceManifestLinkValue {
    /**
     * 
     * @type {string}
     * @memberof ServiceManifestLinkValue
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ServiceManifestLinkValue
     */
    title?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof ServiceManifestLinkValue
     */
    secret: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof ServiceManifestLinkValue
     */
    optional: boolean;
}
/**
 * 
 * @export
 * @interface ServiceManifestUpdateInput
 */
export interface ServiceManifestUpdateInput {
    /**
     * Optional service revision version; defaults to the current service version.
     * @type {string}
     * @memberof ServiceManifestUpdateInput
     */
    version?: string;
    /**
     * Complete Wodby service.yml manifest content.
     * @type {string}
     * @memberof ServiceManifestUpdateInput
     */
    manifestYaml: string;
    /**
     * Optional referenced file contents keyed by manifest-relative path, for example Dockerfile or configs/app.conf.
     * @type {{ [key: string]: string; }}
     * @memberof ServiceManifestUpdateInput
     */
    files?: { [key: string]: string; };
}
/**
 * 
 * @export
 * @interface ServiceRevision
 */
export interface ServiceRevision {
    /**
     * 
     * @type {number}
     * @memberof ServiceRevision
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof ServiceRevision
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ServiceRevision
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof ServiceRevision
     */
    type: string;
    /**
     * 
     * @type {boolean}
     * @memberof ServiceRevision
     */
    external: boolean;
    /**
     * 
     * @type {number}
     * @memberof ServiceRevision
     */
    number: number;
    /**
     * 
     * @type {string}
     * @memberof ServiceRevision
     */
    version: string;
    /**
     * 
     * @type {number}
     * @memberof ServiceRevision
     */
    serviceId: number;
    /**
     * 
     * @type {ServiceManifest}
     * @memberof ServiceRevision
     */
    manifest?: ServiceManifest;
    /**
     * 
     * @type {string}
     * @memberof ServiceRevision
     */
    createdAt: string;
    /**
     * 
     * @type {ServiceExcludedBaseVersion}
     * @memberof ServiceRevision
     */
    excludedBaseVersion?: ServiceExcludedBaseVersion;
}
/**
 * 
 * @export
 * @interface ServiceRevisionChange
 */
export interface ServiceRevisionChange {
    /**
     * 
     * @type {string}
     * @memberof ServiceRevisionChange
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ServiceRevisionChange
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof ServiceRevisionChange
     */
    icon: string;
    /**
     * 
     * @type {string}
     * @memberof ServiceRevisionChange
     */
    kind: string;
    /**
     * 
     * @type {string}
     * @memberof ServiceRevisionChange
     */
    previousVersion?: string | null;
    /**
     * 
     * @type {string}
     * @memberof ServiceRevisionChange
     */
    version?: string | null;
    /**
     * 
     * @type {number}
     * @memberof ServiceRevisionChange
     */
    previousRevNumber?: number | null;
    /**
     * 
     * @type {number}
     * @memberof ServiceRevisionChange
     */
    revNumber?: number | null;
    /**
     * 
     * @type {Array<StackServiceUpdateChangelogEntry>}
     * @memberof ServiceRevisionChange
     */
    entries: Array<StackServiceUpdateChangelogEntry>;
}
/**
 * 
 * @export
 * @interface ServiceSettings
 */
export interface ServiceSettings {
    /**
     * 
     * @type {GitAutoUpdateSettings}
     * @memberof ServiceSettings
     */
    gitAutoUpdate?: GitAutoUpdateSettings;
    /**
     * 
     * @type {ServiceAutoBaseRevisionUpdateSettings}
     * @memberof ServiceSettings
     */
    autoBaseRevisionUpdate?: ServiceAutoBaseRevisionUpdateSettings;
}
/**
 * 
 * @export
 * @interface ServiceSettingsInput
 */
export interface ServiceSettingsInput {
    /**
     * 
     * @type {GitAutoUpdateSettingsInput}
     * @memberof ServiceSettingsInput
     */
    gitAutoUpdate?: GitAutoUpdateSettingsInput;
    /**
     * 
     * @type {ServiceAutoBaseRevisionUpdateSettingsInput}
     * @memberof ServiceSettingsInput
     */
    autoBaseRevisionUpdate?: ServiceAutoBaseRevisionUpdateSettingsInput;
}
/**
 * Vulnerabilities in the images the latest revision of your organization's own service deploys, summed over its distinct images from their last successful scans. Absent for catalog and external services, and without vulnerability scanning.
 * @export
 * @interface ServiceVulnerabilityHealth
 */
export interface ServiceVulnerabilityHealth {
    /**
     * 
     * @type {number}
     * @memberof ServiceVulnerabilityHealth
     */
    critical: number;
    /**
     * 
     * @type {number}
     * @memberof ServiceVulnerabilityHealth
     */
    high: number;
    /**
     * Findings known or likely to be exploited, or tracked by Wodby, whatever their severity.
     * @type {number}
     * @memberof ServiceVulnerabilityHealth
     */
    urgent: number;
}
/**
 * 
 * @export
 * @interface ServiceWorkloadDeploymentConfiguration
 */
export interface ServiceWorkloadDeploymentConfiguration {
    /**
     * 
     * @type {string}
     * @memberof ServiceWorkloadDeploymentConfiguration
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof ServiceWorkloadDeploymentConfiguration
     */
    kind: ServiceWorkloadDeploymentConfigurationKindEnum;
    /**
     * 
     * @type {ServiceDeploymentPolicy}
     * @memberof ServiceWorkloadDeploymentConfiguration
     */
    override: ServiceDeploymentPolicy;
    /**
     * 
     * @type {ServiceDeploymentPolicy}
     * @memberof ServiceWorkloadDeploymentConfiguration
     */
    effective: ServiceDeploymentPolicy;
}


/**
 * @export
 */
export const ServiceWorkloadDeploymentConfigurationKindEnum = {
    Deployment: 'deployment',
    Statefulset: 'statefulset',
    Daemonset: 'daemonset'
} as const;
export type ServiceWorkloadDeploymentConfigurationKindEnum = typeof ServiceWorkloadDeploymentConfigurationKindEnum[keyof typeof ServiceWorkloadDeploymentConfigurationKindEnum];

/**
 * 
 * @export
 * @interface ServiceWorkloadDeploymentInput
 */
export interface ServiceWorkloadDeploymentInput {
    /**
     * 
     * @type {ServiceDeploymentStrategy}
     * @memberof ServiceWorkloadDeploymentInput
     */
    strategy?: ServiceDeploymentStrategy;
    /**
     * Absolute number or percentage, such as `0` or `25%`.
     * @type {string}
     * @memberof ServiceWorkloadDeploymentInput
     */
    maxUnavailable?: string;
    /**
     * Absolute number or percentage, such as `1` or `25%`.
     * @type {string}
     * @memberof ServiceWorkloadDeploymentInput
     */
    maxSurge?: string;
    /**
     * Go duration, such as `10s`.
     * @type {string}
     * @memberof ServiceWorkloadDeploymentInput
     */
    minReady?: string;
    /**
     * Go duration, such as `15m`.
     * @type {string}
     * @memberof ServiceWorkloadDeploymentInput
     */
    progressDeadline?: string;
    /**
     * Go duration, such as `11m`.
     * @type {string}
     * @memberof ServiceWorkloadDeploymentInput
     */
    shutdownGracePeriod?: string;
    /**
     * 
     * @type {string}
     * @memberof ServiceWorkloadDeploymentInput
     */
    name: string;
}


/**
 * 
 * @export
 * @interface ServicesResponse
 */
export interface ServicesResponse {
    /**
     * 
     * @type {Array<Service>}
     * @memberof ServicesResponse
     */
    items: Array<Service>;
    /**
     * 
     * @type {number}
     * @memberof ServicesResponse
     */
    totalCount: number;
    /**
     * 
     * @type {number}
     * @memberof ServicesResponse
     */
    nextPage?: number | null;
}
/**
 * 
 * @export
 * @interface SetNullableStringValueInput
 */
export interface SetNullableStringValueInput {
    /**
     * 
     * @type {string}
     * @memberof SetNullableStringValueInput
     */
    value?: string | null;
}
/**
 * 
 * @export
 * @interface SetStringValueInput
 */
export interface SetStringValueInput {
    /**
     * 
     * @type {string}
     * @memberof SetStringValueInput
     */
    value: string;
}
/**
 * 
 * @export
 * @interface Stack
 */
export interface Stack {
    /**
     * 
     * @type {number}
     * @memberof Stack
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof Stack
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof Stack
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof Stack
     */
    icon: string;
    /**
     * 
     * @type {string}
     * @memberof Stack
     */
    status: string;
    /**
     * 
     * @type {boolean}
     * @memberof Stack
     */
    outdated: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof Stack
     */
    _public: boolean;
    /**
     * 
     * @type {number}
     * @memberof Stack
     */
    revId: number;
    /**
     * 
     * @type {number}
     * @memberof Stack
     */
    draftRevId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Stack
     */
    latestRevNumber: number;
    /**
     * 
     * @type {number}
     * @memberof Stack
     */
    gitRepoId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof Stack
     */
    gitRepoRemoteId?: string | null;
    /**
     * 
     * @type {string}
     * @memberof Stack
     */
    gitRepoRef?: string | null;
    /**
     * 
     * @type {string}
     * @memberof Stack
     */
    gitRepoRefType?: string | null;
    /**
     * 
     * @type {number}
     * @memberof Stack
     */
    originStackRevId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Stack
     */
    originStackRevStackId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof Stack
     */
    originStackRevName?: string | null;
    /**
     * 
     * @type {number}
     * @memberof Stack
     */
    originStackRevNumber?: number | null;
    /**
     * 
     * @type {string}
     * @memberof Stack
     */
    originStackRevVersion?: string | null;
    /**
     * 
     * @type {string}
     * @memberof Stack
     */
    originStackRevCreatedAt?: string | null;
    /**
     * Main stack this stack is a variant of, such as Drupal for a high-availability Drupal stack. Absent when the stack is not a variant, or the main stack does not exist or is not visible to you.
     * @type {number}
     * @memberof Stack
     */
    variantOfStackId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof Stack
     */
    variantOfStackName?: string | null;
    /**
     * Short label that tells this variant apart, such as High availability.
     * @type {string}
     * @memberof Stack
     */
    variantTitle?: string | null;
    /**
     * When to choose this stack over the other stacks of its variant family, such as building the app from your own repository to customize it. A main stack can have one too.
     * @type {string}
     * @memberof Stack
     */
    variantDescription?: string | null;
    /**
     * Variants of this stack that you can see, ordered by title. Empty for a stack that is a variant itself.
     * @type {Array<number>}
     * @memberof Stack
     */
    variantStackIds: Array<number>;
    /**
     * Catalog category of the stack, such as cms for WordPress. Absent when the stack's template names none.
     * @type {string}
     * @memberof Stack
     */
    category?: StackCategoryEnum | null;
    /**
     * How many of the stack's services have an update that fixes a vulnerability known or likely to be exploited, or one Wodby tracks. Each such service lists the vulnerabilities in securityFixes. Absent without vulnerability scanning.
     * @type {number}
     * @memberof Stack
     */
    securityUpdates?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Stack
     */
    orgId: number;
    /**
     * org when the organization owns the resource, project when one project owns it.
     * @type {string}
     * @memberof Stack
     */
    ownershipScope: StackOwnershipScopeEnum;
    /**
     * 
     * @type {number}
     * @memberof Stack
     */
    ownerProjectId?: number | null;
    /**
     * True when every project in the organization can use the resource without a project share.
     * @type {boolean}
     * @memberof Stack
     */
    availableToAllProjects: boolean;
    /**
     * 
     * @type {StackSettings}
     * @memberof Stack
     */
    settings?: StackSettings;
    /**
     * 
     * @type {string}
     * @memberof Stack
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof Stack
     */
    updatedAt: string;
}


/**
 * @export
 */
export const StackCategoryEnum = {
    Javascript: 'javascript',
    Frameworks: 'frameworks',
    Runtimes: 'runtimes',
    Cms: 'cms',
    Databases: 'databases',
    Datastores: 'datastores',
    Search: 'search',
    Observability: 'observability',
    Data: 'data',
    Ai: 'ai',
    Devtools: 'devtools',
    Collaboration: 'collaboration',
    Networking: 'networking',
    Platform: 'platform'
} as const;
export type StackCategoryEnum = typeof StackCategoryEnum[keyof typeof StackCategoryEnum];

/**
 * @export
 */
export const StackOwnershipScopeEnum = {
    Org: 'org',
    Project: 'project'
} as const;
export type StackOwnershipScopeEnum = typeof StackOwnershipScopeEnum[keyof typeof StackOwnershipScopeEnum];

/**
 * 
 * @export
 * @interface StackAnnotation
 */
export interface StackAnnotation {
    /**
     * 
     * @type {number}
     * @memberof StackAnnotation
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof StackAnnotation
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof StackAnnotation
     */
    value?: string | null;
    /**
     * Limit the value to app environments of this type.
     * @type {string}
     * @memberof StackAnnotation
     */
    envType?: StackAnnotationEnvTypeEnum | null;
    /**
     * 
     * @type {string}
     * @memberof StackAnnotation
     */
    createdAt: string;
}


/**
 * @export
 */
export const StackAnnotationEnvTypeEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type StackAnnotationEnvTypeEnum = typeof StackAnnotationEnvTypeEnum[keyof typeof StackAnnotationEnvTypeEnum];

/**
 * 
 * @export
 * @interface StackAutoOriginUpdateSettings
 */
export interface StackAutoOriginUpdateSettings {
    /**
     * 
     * @type {boolean}
     * @memberof StackAutoOriginUpdateSettings
     */
    enabled: boolean;
    /**
     * 
     * @type {StackAutoOriginUpdateVersionPolicy}
     * @memberof StackAutoOriginUpdateSettings
     */
    versionPolicy?: StackAutoOriginUpdateVersionPolicy;
    /**
     * 
     * @type {StackSyncOptions}
     * @memberof StackAutoOriginUpdateSettings
     */
    syncOptions?: StackSyncOptions;
}
/**
 * 
 * @export
 * @interface StackAutoOriginUpdateSettingsInput
 */
export interface StackAutoOriginUpdateSettingsInput {
    /**
     * 
     * @type {boolean}
     * @memberof StackAutoOriginUpdateSettingsInput
     */
    enabled: boolean;
    /**
     * 
     * @type {StackAutoOriginUpdateVersionPolicyInput}
     * @memberof StackAutoOriginUpdateSettingsInput
     */
    versionPolicy?: StackAutoOriginUpdateVersionPolicyInput;
    /**
     * 
     * @type {StackSyncOptionsInput}
     * @memberof StackAutoOriginUpdateSettingsInput
     */
    syncOptions?: StackSyncOptionsInput;
}
/**
 * 
 * @export
 * @interface StackAutoOriginUpdateVersionPolicy
 */
export interface StackAutoOriginUpdateVersionPolicy {
    /**
     * 
     * @type {string}
     * @memberof StackAutoOriginUpdateVersionPolicy
     */
    mode: string;
    /**
     * 
     * @type {boolean}
     * @memberof StackAutoOriginUpdateVersionPolicy
     */
    allowPatch: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof StackAutoOriginUpdateVersionPolicy
     */
    allowMinor: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof StackAutoOriginUpdateVersionPolicy
     */
    allowMajor: boolean;
}
/**
 * 
 * @export
 * @interface StackAutoOriginUpdateVersionPolicyInput
 */
export interface StackAutoOriginUpdateVersionPolicyInput {
    /**
     * 
     * @type {string}
     * @memberof StackAutoOriginUpdateVersionPolicyInput
     */
    mode?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof StackAutoOriginUpdateVersionPolicyInput
     */
    allowPatch?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof StackAutoOriginUpdateVersionPolicyInput
     */
    allowMinor?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof StackAutoOriginUpdateVersionPolicyInput
     */
    allowMajor?: boolean | null;
}
/**
 * 
 * @export
 * @interface StackAutoServiceRevisionUpdateSettings
 */
export interface StackAutoServiceRevisionUpdateSettings {
    /**
     * 
     * @type {boolean}
     * @memberof StackAutoServiceRevisionUpdateSettings
     */
    enabled: boolean;
    /**
     * 
     * @type {StackAutoUpdatePolicy}
     * @memberof StackAutoServiceRevisionUpdateSettings
     */
    policy?: StackAutoUpdatePolicy;
}
/**
 * 
 * @export
 * @interface StackAutoServiceRevisionUpdateSettingsInput
 */
export interface StackAutoServiceRevisionUpdateSettingsInput {
    /**
     * 
     * @type {boolean}
     * @memberof StackAutoServiceRevisionUpdateSettingsInput
     */
    enabled: boolean;
    /**
     * 
     * @type {StackAutoUpdatePolicyInput}
     * @memberof StackAutoServiceRevisionUpdateSettingsInput
     */
    policy?: StackAutoUpdatePolicyInput;
}
/**
 * 
 * @export
 * @interface StackAutoUpdatePolicy
 */
export interface StackAutoUpdatePolicy {
    /**
     * 
     * @type {string}
     * @memberof StackAutoUpdatePolicy
     */
    scope: string;
    /**
     * 
     * @type {StackAutoUpdateVersionPolicy}
     * @memberof StackAutoUpdatePolicy
     */
    versionPolicy?: StackAutoUpdateVersionPolicy;
}
/**
 * 
 * @export
 * @interface StackAutoUpdatePolicyInput
 */
export interface StackAutoUpdatePolicyInput {
    /**
     * 
     * @type {string}
     * @memberof StackAutoUpdatePolicyInput
     */
    scope?: string | null;
    /**
     * 
     * @type {StackAutoUpdateVersionPolicyInput}
     * @memberof StackAutoUpdatePolicyInput
     */
    versionPolicy?: StackAutoUpdateVersionPolicyInput;
}
/**
 * 
 * @export
 * @interface StackAutoUpdateVersionPolicy
 */
export interface StackAutoUpdateVersionPolicy {
    /**
     * 
     * @type {string}
     * @memberof StackAutoUpdateVersionPolicy
     */
    mode: string;
    /**
     * 
     * @type {boolean}
     * @memberof StackAutoUpdateVersionPolicy
     */
    allowPatch: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof StackAutoUpdateVersionPolicy
     */
    allowMinor: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof StackAutoUpdateVersionPolicy
     */
    allowMajor: boolean;
}
/**
 * 
 * @export
 * @interface StackAutoUpdateVersionPolicyInput
 */
export interface StackAutoUpdateVersionPolicyInput {
    /**
     * 
     * @type {string}
     * @memberof StackAutoUpdateVersionPolicyInput
     */
    mode?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof StackAutoUpdateVersionPolicyInput
     */
    allowPatch?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof StackAutoUpdateVersionPolicyInput
     */
    allowMinor?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof StackAutoUpdateVersionPolicyInput
     */
    allowMajor?: boolean | null;
}
/**
 * 
 * @export
 * @interface StackEnvVar
 */
export interface StackEnvVar {
    /**
     * 
     * @type {number}
     * @memberof StackEnvVar
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof StackEnvVar
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof StackEnvVar
     */
    value?: string | null;
    /**
     * 
     * @type {number}
     * @memberof StackEnvVar
     */
    valueSecretId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof StackEnvVar
     */
    envType?: string | null;
    /**
     * 
     * @type {string}
     * @memberof StackEnvVar
     */
    createdAt: string;
}
/**
 * 
 * @export
 * @interface StackHelmValue
 */
export interface StackHelmValue {
    /**
     * 
     * @type {number}
     * @memberof StackHelmValue
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof StackHelmValue
     */
    name: string;
    /**
     * Omitted for secret values.
     * @type {string}
     * @memberof StackHelmValue
     */
    value?: string | null;
    /**
     * 
     * @type {number}
     * @memberof StackHelmValue
     */
    valueSecretId?: number | null;
    /**
     * Limit the value to app environments of this type.
     * @type {string}
     * @memberof StackHelmValue
     */
    envType?: StackHelmValueEnvTypeEnum | null;
    /**
     * 
     * @type {string}
     * @memberof StackHelmValue
     */
    createdAt: string;
}


/**
 * @export
 */
export const StackHelmValueEnvTypeEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type StackHelmValueEnvTypeEnum = typeof StackHelmValueEnvTypeEnum[keyof typeof StackHelmValueEnvTypeEnum];

/**
 * 
 * @export
 * @interface StackOriginSyncChangelog
 */
export interface StackOriginSyncChangelog {
    /**
     * 
     * @type {string}
     * @memberof StackOriginSyncChangelog
     */
    previousVersion: string;
    /**
     * 
     * @type {string}
     * @memberof StackOriginSyncChangelog
     */
    version: string;
    /**
     * 
     * @type {Array<StackServiceUpdateChangelogEntry>}
     * @memberof StackOriginSyncChangelog
     */
    entries: Array<StackServiceUpdateChangelogEntry>;
}
/**
 * 
 * @export
 * @interface StackOriginSyncPreview
 */
export interface StackOriginSyncPreview {
    /**
     * 
     * @type {string}
     * @memberof StackOriginSyncPreview
     */
    previousVersion: string;
    /**
     * 
     * @type {string}
     * @memberof StackOriginSyncPreview
     */
    version: string;
    /**
     * Stack services the sync has to update to the service version the origin uses. The sync needs updateStackServices to update them.
     * @type {Array<StackOriginSyncServiceUpdate>}
     * @memberof StackOriginSyncPreview
     */
    serviceUpdates: Array<StackOriginSyncServiceUpdate>;
    /**
     * Why the sync would fail. Null when it would go through once the listed stack services may be updated.
     * @type {string}
     * @memberof StackOriginSyncPreview
     */
    error: string | null;
    /**
     * What the sync would change, as its task log will list it. Empty when it would fail.
     * @type {Array<LogLine>}
     * @memberof StackOriginSyncPreview
     */
    changes: Array<LogLine>;
}
/**
 * 
 * @export
 * @interface StackOriginSyncServiceUpdate
 */
export interface StackOriginSyncServiceUpdate {
    /**
     * 
     * @type {number}
     * @memberof StackOriginSyncServiceUpdate
     */
    stackServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof StackOriginSyncServiceUpdate
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof StackOriginSyncServiceUpdate
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof StackOriginSyncServiceUpdate
     */
    serviceTitle: string;
    /**
     * 
     * @type {string}
     * @memberof StackOriginSyncServiceUpdate
     */
    previousVersion: string;
    /**
     * 
     * @type {string}
     * @memberof StackOriginSyncServiceUpdate
     */
    version: string;
    /**
     * The origin's configuration that needs the newer version, such as option 3.
     * @type {string}
     * @memberof StackOriginSyncServiceUpdate
     */
    reason: string;
    /**
     * Why the sync can't update this stack service, such as a pin. Null when it can.
     * @type {string}
     * @memberof StackOriginSyncServiceUpdate
     */
    refusal: string | null;
}
/**
 * 
 * @export
 * @interface StackRevision
 */
export interface StackRevision {
    /**
     * 
     * @type {number}
     * @memberof StackRevision
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof StackRevision
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof StackRevision
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof StackRevision
     */
    icon: string;
    /**
     * 
     * @type {number}
     * @memberof StackRevision
     */
    number: number;
    /**
     * 
     * @type {boolean}
     * @memberof StackRevision
     */
    draft: boolean;
    /**
     * 
     * @type {string}
     * @memberof StackRevision
     */
    version: string;
    /**
     * 
     * @type {number}
     * @memberof StackRevision
     */
    stackId: number;
    /**
     * 
     * @type {string}
     * @memberof StackRevision
     */
    manifest: string;
    /**
     * 
     * @type {Array<StackRevisionLinkIssue>}
     * @memberof StackRevision
     */
    linkIssues: Array<StackRevisionLinkIssue>;
    /**
     * 
     * @type {string}
     * @memberof StackRevision
     */
    createdAt: string;
}
/**
 * 
 * @export
 * @interface StackRevisionLinkIssue
 */
export interface StackRevisionLinkIssue {
    /**
     * 
     * @type {string}
     * @memberof StackRevisionLinkIssue
     */
    code: string;
    /**
     * 
     * @type {number}
     * @memberof StackRevisionLinkIssue
     */
    stackServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof StackRevisionLinkIssue
     */
    stackServiceName: string;
    /**
     * 
     * @type {string}
     * @memberof StackRevisionLinkIssue
     */
    stackServiceTitle: string;
    /**
     * 
     * @type {string}
     * @memberof StackRevisionLinkIssue
     */
    linkName?: string | null;
    /**
     * 
     * @type {number}
     * @memberof StackRevisionLinkIssue
     */
    targetStackServiceId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof StackRevisionLinkIssue
     */
    targetStackServiceName?: string | null;
    /**
     * 
     * @type {string}
     * @memberof StackRevisionLinkIssue
     */
    targetStackServiceTitle?: string | null;
    /**
     * 
     * @type {string}
     * @memberof StackRevisionLinkIssue
     */
    message: string;
}
/**
 * 
 * @export
 * @interface StackService
 */
export interface StackService {
    /**
     * 
     * @type {number}
     * @memberof StackService
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof StackService
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof StackService
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof StackService
     */
    type: string;
    /**
     * 
     * @type {boolean}
     * @memberof StackService
     */
    main: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof StackService
     */
    disabled: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof StackService
     */
    required: boolean;
    /**
     * Whether the stack overrides the service's basic auth default.
     * @type {string}
     * @memberof StackService
     */
    basicAuthOverride: StackServiceBasicAuthOverrideEnum;
    /**
     * Whether new app services of this stack service get their own basic auth entry by default. Always false without a public HTTP endpoint.
     * @type {boolean}
     * @memberof StackService
     */
    basicAuthDefault: boolean;
    /**
     * 
     * @type {number}
     * @memberof StackService
     */
    replicas: number;
    /**
     * 
     * @type {boolean}
     * @memberof StackService
     */
    serviceRevPinned: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof StackService
     */
    outdated: boolean;
    /**
     * 
     * @type {string}
     * @memberof StackService
     */
    icon?: string;
    /**
     * True when the version of the stack service's default option has reached its end of life.
     * @type {boolean}
     * @memberof StackService
     */
    eol?: boolean;
    /**
     * Vulnerabilities known or likely to be exploited, or tracked by Wodby, that an image this stack service deploys has and the image of the service's latest version doesn't, so updating the stack service fixes them. Images are compared for each option version the stack service offers. Empty when the update fixes none of them or the stack service has no update: it is up to date, pinned or a derivative, or its service pulls from a private registry. Absent without vulnerability scanning.
     * @type {Array<StackServiceSecurityFix>}
     * @memberof StackService
     */
    securityFixes?: Array<StackServiceSecurityFix> | null;
    /**
     * The service derivative the stack service runs. Null for the service itself.
     * @type {string}
     * @memberof StackService
     */
    derivative?: string | null;
    /**
     * The stack service this derivative stack service belongs to. Null for the service itself.
     * @type {number}
     * @memberof StackService
     */
    parentStackServiceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof StackService
     */
    serviceRevId: number;
    /**
     * 
     * @type {string}
     * @memberof StackService
     */
    serviceRevName: string;
    /**
     * 
     * @type {string}
     * @memberof StackService
     */
    serviceRevTitle: string;
    /**
     * 
     * @type {string}
     * @memberof StackService
     */
    serviceRevVersion: string;
    /**
     * 
     * @type {number}
     * @memberof StackService
     */
    buildSourceIntegrationId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof StackService
     */
    buildSourceRemoteRepoId?: string | null;
    /**
     * 
     * @type {Array<StackServiceOption>}
     * @memberof StackService
     */
    options?: Array<StackServiceOption>;
    /**
     * 
     * @type {Array<StackServiceSetting>}
     * @memberof StackService
     */
    settings?: Array<StackServiceSetting>;
    /**
     * 
     * @type {Array<StackServiceContainer>}
     * @memberof StackService
     */
    containers?: Array<StackServiceContainer>;
    /**
     * 
     * @type {ServiceDeploymentConfiguration}
     * @memberof StackService
     */
    deploymentConfiguration: ServiceDeploymentConfiguration;
    /**
     * 
     * @type {string}
     * @memberof StackService
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof StackService
     */
    updatedAt: string;
}


/**
 * @export
 */
export const StackServiceBasicAuthOverrideEnum = {
    Inherit: 'inherit',
    Enabled: 'enabled',
    Disabled: 'disabled'
} as const;
export type StackServiceBasicAuthOverrideEnum = typeof StackServiceBasicAuthOverrideEnum[keyof typeof StackServiceBasicAuthOverrideEnum];

/**
 * 
 * @export
 * @interface StackServiceAnnotation
 */
export interface StackServiceAnnotation {
    /**
     * 
     * @type {number}
     * @memberof StackServiceAnnotation
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof StackServiceAnnotation
     */
    stackServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof StackServiceAnnotation
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceAnnotation
     */
    value?: string | null;
    /**
     * 
     * @type {string}
     * @memberof StackServiceAnnotation
     */
    envType?: string | null;
    /**
     * 
     * @type {string}
     * @memberof StackServiceAnnotation
     */
    createdAt: string;
}
/**
 * 
 * @export
 * @interface StackServiceConfig
 */
export interface StackServiceConfig {
    /**
     * 
     * @type {number}
     * @memberof StackServiceConfig
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof StackServiceConfig
     */
    stackServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof StackServiceConfig
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceConfig
     */
    config: string;
    /**
     * 
     * @type {boolean}
     * @memberof StackServiceConfig
     */
    disabled: boolean;
}
/**
 * 
 * @export
 * @interface StackServiceConfigInput
 */
export interface StackServiceConfigInput {
    /**
     * 
     * @type {string}
     * @memberof StackServiceConfigInput
     */
    config: string;
}
/**
 * 
 * @export
 * @interface StackServiceContainer
 */
export interface StackServiceContainer {
    /**
     * 
     * @type {GPUResources}
     * @memberof StackServiceContainer
     */
    gpu?: GPUResources | null;
    /**
     * 
     * @type {number}
     * @memberof StackServiceContainer
     */
    id?: number | null;
    /**
     * 
     * @type {number}
     * @memberof StackServiceContainer
     */
    stackServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof StackServiceContainer
     */
    workload: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceContainer
     */
    name: string;
    /**
     * 
     * @type {number}
     * @memberof StackServiceContainer
     */
    requestCPU?: number | null;
    /**
     * 
     * @type {number}
     * @memberof StackServiceContainer
     */
    requestMem?: number | null;
    /**
     * 
     * @type {number}
     * @memberof StackServiceContainer
     */
    limitCPU?: number | null;
    /**
     * 
     * @type {number}
     * @memberof StackServiceContainer
     */
    limitMem?: number | null;
}
/**
 * 
 * @export
 * @interface StackServiceCronSchedule
 */
export interface StackServiceCronSchedule {
    /**
     * 
     * @type {number}
     * @memberof StackServiceCronSchedule
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof StackServiceCronSchedule
     */
    stackServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof StackServiceCronSchedule
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceCronSchedule
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceCronSchedule
     */
    crontab: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceCronSchedule
     */
    command: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceCronSchedule
     */
    workload?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof StackServiceCronSchedule
     */
    disabled: boolean;
    /**
     * 
     * @type {string}
     * @memberof StackServiceCronSchedule
     */
    envType?: string | null;
    /**
     * 
     * @type {string}
     * @memberof StackServiceCronSchedule
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceCronSchedule
     */
    updatedAt: string;
}
/**
 * 
 * @export
 * @interface StackServiceEnvVar
 */
export interface StackServiceEnvVar {
    /**
     * 
     * @type {number}
     * @memberof StackServiceEnvVar
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof StackServiceEnvVar
     */
    stackServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof StackServiceEnvVar
     */
    workload: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceEnvVar
     */
    container: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceEnvVar
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceEnvVar
     */
    value?: string | null;
    /**
     * 
     * @type {number}
     * @memberof StackServiceEnvVar
     */
    valueSecretId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof StackServiceEnvVar
     */
    envType?: string | null;
    /**
     * 
     * @type {string}
     * @memberof StackServiceEnvVar
     */
    createdAt: string;
}
/**
 * 
 * @export
 * @interface StackServiceHelmValue
 */
export interface StackServiceHelmValue {
    /**
     * 
     * @type {number}
     * @memberof StackServiceHelmValue
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof StackServiceHelmValue
     */
    stackServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof StackServiceHelmValue
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceHelmValue
     */
    value?: string | null;
    /**
     * 
     * @type {number}
     * @memberof StackServiceHelmValue
     */
    valueSecretId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof StackServiceHelmValue
     */
    envType?: string | null;
    /**
     * 
     * @type {string}
     * @memberof StackServiceHelmValue
     */
    createdAt: string;
}
/**
 * 
 * @export
 * @interface StackServiceInput
 */
export interface StackServiceInput {
    /**
     * 
     * @type {number}
     * @memberof StackServiceInput
     */
    replicas?: number | null;
    /**
     * 
     * @type {boolean}
     * @memberof StackServiceInput
     */
    required?: boolean | null;
    /**
     * Follow the service's basic auth default, or protect new app services with basic auth or not.
     * @type {string}
     * @memberof StackServiceInput
     */
    basicAuthOverride?: StackServiceInputBasicAuthOverrideEnum | null;
    /**
     * 
     * @type {boolean}
     * @memberof StackServiceInput
     */
    disabled?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof StackServiceInput
     */
    main?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof StackServiceInput
     */
    serviceRevPinned?: boolean | null;
    /**
     * 
     * @type {string}
     * @memberof StackServiceInput
     */
    title?: string | null;
    /**
     * 
     * @type {BuildSourceInput}
     * @memberof StackServiceInput
     */
    buildSource?: BuildSourceInput;
    /**
     * 
     * @type {ServiceDeploymentConfigurationInput}
     * @memberof StackServiceInput
     */
    deployment?: ServiceDeploymentConfigurationInput;
}


/**
 * @export
 */
export const StackServiceInputBasicAuthOverrideEnum = {
    Inherit: 'inherit',
    Enabled: 'enabled',
    Disabled: 'disabled'
} as const;
export type StackServiceInputBasicAuthOverrideEnum = typeof StackServiceInputBasicAuthOverrideEnum[keyof typeof StackServiceInputBasicAuthOverrideEnum];

/**
 * 
 * @export
 * @interface StackServiceIntegration
 */
export interface StackServiceIntegration {
    /**
     * 
     * @type {number}
     * @memberof StackServiceIntegration
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof StackServiceIntegration
     */
    stackServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof StackServiceIntegration
     */
    name: string;
    /**
     * 
     * @type {number}
     * @memberof StackServiceIntegration
     */
    integrationId: number;
}
/**
 * 
 * @export
 * @interface StackServiceLink
 */
export interface StackServiceLink {
    /**
     * 
     * @type {number}
     * @memberof StackServiceLink
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof StackServiceLink
     */
    stackServiceId: number;
    /**
     * 
     * @type {number}
     * @memberof StackServiceLink
     */
    linkedStackServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof StackServiceLink
     */
    name: string;
}
/**
 * 
 * @export
 * @interface StackServiceLinkInput
 */
export interface StackServiceLinkInput {
    /**
     * 
     * @type {number}
     * @memberof StackServiceLinkInput
     */
    linkedStackServiceId?: number | null;
}
/**
 * 
 * @export
 * @interface StackServiceOption
 */
export interface StackServiceOption {
    /**
     * 
     * @type {number}
     * @memberof StackServiceOption
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof StackServiceOption
     */
    stackServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof StackServiceOption
     */
    version: string;
    /**
     * 
     * @type {boolean}
     * @memberof StackServiceOption
     */
    _default: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof StackServiceOption
     */
    disabled: boolean;
}
/**
 * 
 * @export
 * @interface StackServiceOptionInput
 */
export interface StackServiceOptionInput {
    /**
     * 
     * @type {string}
     * @memberof StackServiceOptionInput
     */
    version: string;
    /**
     * 
     * @type {boolean}
     * @memberof StackServiceOptionInput
     */
    _default: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof StackServiceOptionInput
     */
    disabled: boolean;
}
/**
 * 
 * @export
 * @interface StackServiceOptionsInput
 */
export interface StackServiceOptionsInput {
    /**
     * 
     * @type {Array<StackServiceOptionInput>}
     * @memberof StackServiceOptionsInput
     */
    options: Array<StackServiceOptionInput>;
}
/**
 * A vulnerability that updating a stack service to its service's latest version fixes.
 * @export
 * @interface StackServiceSecurityFix
 */
export interface StackServiceSecurityFix {
    /**
     * The CVE ID when there is one, otherwise the advisory's own ID.
     * @type {string}
     * @memberof StackServiceSecurityFix
     */
    vulnerabilityId: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceSecurityFix
     */
    severity: StackServiceSecurityFixSeverityEnum;
    /**
     * 
     * @type {string}
     * @memberof StackServiceSecurityFix
     */
    packageName: string;
    /**
     * The vulnerable version in the image the stack service deploys now.
     * @type {string}
     * @memberof StackServiceSecurityFix
     */
    packageVersion: string;
    /**
     * Whether the vulnerability is on CISA's catalog of known exploited vulnerabilities.
     * @type {boolean}
     * @memberof StackServiceSecurityFix
     */
    exploited: boolean;
    /**
     * The EPSS probability that the vulnerability is exploited in the next 30 days, from 0 to 1. Absent when unknown.
     * @type {number}
     * @memberof StackServiceSecurityFix
     */
    epss?: number;
    /**
     * Whether Wodby tracks the vulnerability itself because public databases don't list it yet.
     * @type {boolean}
     * @memberof StackServiceSecurityFix
     */
    tracked: boolean;
    /**
     * The vulnerability's public record. Absent when there is none.
     * @type {string}
     * @memberof StackServiceSecurityFix
     */
    url?: string;
    /**
     * The stack service's option versions whose images have the vulnerability, such as 8.3 and 8.4.
     * @type {Array<string>}
     * @memberof StackServiceSecurityFix
     */
    optionVersions: Array<string>;
}


/**
 * @export
 */
export const StackServiceSecurityFixSeverityEnum = {
    Critical: 'critical',
    High: 'high',
    Medium: 'medium',
    Low: 'low',
    Negligible: 'negligible',
    Unknown: 'unknown'
} as const;
export type StackServiceSecurityFixSeverityEnum = typeof StackServiceSecurityFixSeverityEnum[keyof typeof StackServiceSecurityFixSeverityEnum];

/**
 * 
 * @export
 * @interface StackServiceSetting
 */
export interface StackServiceSetting {
    /**
     * 
     * @type {number}
     * @memberof StackServiceSetting
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof StackServiceSetting
     */
    stackServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof StackServiceSetting
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceSetting
     */
    value: string;
    /**
     * 
     * @type {boolean}
     * @memberof StackServiceSetting
     */
    secret: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof StackServiceSetting
     */
    hasValue: boolean;
}
/**
 * 
 * @export
 * @interface StackServiceToken
 */
export interface StackServiceToken {
    /**
     * 
     * @type {number}
     * @memberof StackServiceToken
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof StackServiceToken
     */
    stackServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof StackServiceToken
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceToken
     */
    value?: string | null;
    /**
     * 
     * @type {string}
     * @memberof StackServiceToken
     */
    regex?: string | null;
    /**
     * 
     * @type {number}
     * @memberof StackServiceToken
     */
    valueSecretId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof StackServiceToken
     */
    envType?: string | null;
    /**
     * 
     * @type {string}
     * @memberof StackServiceToken
     */
    createdAt: string;
}
/**
 * 
 * @export
 * @interface StackServiceUpdateChangelog
 */
export interface StackServiceUpdateChangelog {
    /**
     * 
     * @type {number}
     * @memberof StackServiceUpdateChangelog
     */
    stackServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof StackServiceUpdateChangelog
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceUpdateChangelog
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceUpdateChangelog
     */
    previousVersion: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceUpdateChangelog
     */
    version: string;
    /**
     * 
     * @type {number}
     * @memberof StackServiceUpdateChangelog
     */
    previousRevNumber: number;
    /**
     * 
     * @type {number}
     * @memberof StackServiceUpdateChangelog
     */
    revNumber: number;
    /**
     * 
     * @type {Array<StackServiceUpdateChangelogEntry>}
     * @memberof StackServiceUpdateChangelog
     */
    entries: Array<StackServiceUpdateChangelogEntry>;
}
/**
 * 
 * @export
 * @interface StackServiceUpdateChangelogEntry
 */
export interface StackServiceUpdateChangelogEntry {
    /**
     * 
     * @type {string}
     * @memberof StackServiceUpdateChangelogEntry
     */
    tag: string;
    /**
     * 
     * @type {string}
     * @memberof StackServiceUpdateChangelogEntry
     */
    description: string;
}
/**
 * 
 * @export
 * @interface StackServiceVolume
 */
export interface StackServiceVolume {
    /**
     * 
     * @type {number}
     * @memberof StackServiceVolume
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof StackServiceVolume
     */
    stackServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof StackServiceVolume
     */
    name: string;
    /**
     * 
     * @type {number}
     * @memberof StackServiceVolume
     */
    size: number;
}
/**
 * 
 * @export
 * @interface StackServiceVolumeInput
 */
export interface StackServiceVolumeInput {
    /**
     * 
     * @type {number}
     * @memberof StackServiceVolumeInput
     */
    size?: number | null;
}
/**
 * 
 * @export
 * @interface StackSettings
 */
export interface StackSettings {
    /**
     * 
     * @type {GitAutoUpdateSettings}
     * @memberof StackSettings
     */
    gitAutoUpdate?: GitAutoUpdateSettings;
    /**
     * 
     * @type {StackAutoServiceRevisionUpdateSettings}
     * @memberof StackSettings
     */
    autoServiceRevisionUpdate?: StackAutoServiceRevisionUpdateSettings;
    /**
     * 
     * @type {StackAutoOriginUpdateSettings}
     * @memberof StackSettings
     */
    autoOriginStackUpdate?: StackAutoOriginUpdateSettings;
    /**
     * What an automatic update from Git, started by a push, does with existing stack services whose stack.yml reference has no version: latest moves them to the service's latest version, auto_update_settings (the default) moves them only as far as the stack's service auto update settings allow, and keep keeps their version. Manual updates move them to the latest version unless the update's serviceUpdates says otherwise. Versioned references, pinned stack services and new ones resolve the same way in every mode, and a stack service whose stack.yml configures something only a newer version has always moves to it.
     * @type {string}
     * @memberof StackSettings
     */
    gitServiceUpdates?: string;
}
/**
 * 
 * @export
 * @interface StackSettingsInput
 */
export interface StackSettingsInput {
    /**
     * 
     * @type {GitAutoUpdateSettingsInput}
     * @memberof StackSettingsInput
     */
    gitAutoUpdate?: GitAutoUpdateSettingsInput;
    /**
     * 
     * @type {StackAutoServiceRevisionUpdateSettingsInput}
     * @memberof StackSettingsInput
     */
    autoServiceRevisionUpdate?: StackAutoServiceRevisionUpdateSettingsInput;
    /**
     * 
     * @type {StackAutoOriginUpdateSettingsInput}
     * @memberof StackSettingsInput
     */
    autoOriginStackUpdate?: StackAutoOriginUpdateSettingsInput;
    /**
     * What an automatic update from Git does with existing stack services' versions; see StackSettings.
     * @type {string}
     * @memberof StackSettingsInput
     */
    gitServiceUpdates?: string | null;
}
/**
 * 
 * @export
 * @interface StackSyncOptions
 */
export interface StackSyncOptions {
    /**
     * 
     * @type {boolean}
     * @memberof StackSyncOptions
     */
    deleteStackHelmValues: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof StackSyncOptions
     */
    deleteStackEnvVars: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof StackSyncOptions
     */
    deleteStackTokens: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof StackSyncOptions
     */
    deleteStackAnnotations: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof StackSyncOptions
     */
    deleteStackServices: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof StackSyncOptions
     */
    deleteStackServicesConfiguration: boolean;
}
/**
 * 
 * @export
 * @interface StackSyncOptionsInput
 */
export interface StackSyncOptionsInput {
    /**
     * 
     * @type {boolean}
     * @memberof StackSyncOptionsInput
     */
    deleteStackHelmValues?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof StackSyncOptionsInput
     */
    deleteStackEnvVars?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof StackSyncOptionsInput
     */
    deleteStackTokens?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof StackSyncOptionsInput
     */
    deleteStackAnnotations?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof StackSyncOptionsInput
     */
    deleteStackServices?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof StackSyncOptionsInput
     */
    deleteStackServicesConfiguration?: boolean | null;
}
/**
 * 
 * @export
 * @interface StackToken
 */
export interface StackToken {
    /**
     * 
     * @type {number}
     * @memberof StackToken
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof StackToken
     */
    name: string;
    /**
     * Omitted for secret values.
     * @type {string}
     * @memberof StackToken
     */
    value?: string | null;
    /**
     * 
     * @type {number}
     * @memberof StackToken
     */
    valueSecretId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof StackToken
     */
    regex?: string | null;
    /**
     * Limit the value to app environments of this type.
     * @type {string}
     * @memberof StackToken
     */
    envType?: StackTokenEnvTypeEnum | null;
    /**
     * 
     * @type {string}
     * @memberof StackToken
     */
    createdAt: string;
}


/**
 * @export
 */
export const StackTokenEnvTypeEnum = {
    Prod: 'prod',
    Test: 'test',
    Staging: 'staging',
    Dev: 'dev',
    Feature: 'feature'
} as const;
export type StackTokenEnvTypeEnum = typeof StackTokenEnvTypeEnum[keyof typeof StackTokenEnvTypeEnum];

/**
 * 
 * @export
 * @interface StackUpgradeVolumeDeletion
 */
export interface StackUpgradeVolumeDeletion {
    /**
     * 
     * @type {string}
     * @memberof StackUpgradeVolumeDeletion
     */
    appServiceName: string;
    /**
     * 
     * @type {string}
     * @memberof StackUpgradeVolumeDeletion
     */
    appServiceTitle: string;
    /**
     * 
     * @type {string}
     * @memberof StackUpgradeVolumeDeletion
     */
    volume: string;
    /**
     * True when the target stack revision no longer has the app service's stack service, so the upgrade deletes the whole app service. False when the service no longer uses the volume.
     * @type {boolean}
     * @memberof StackUpgradeVolumeDeletion
     */
    serviceRemoved: boolean;
}
/**
 * 
 * @export
 * @interface StacksResponse
 */
export interface StacksResponse {
    /**
     * 
     * @type {Array<Stack>}
     * @memberof StacksResponse
     */
    items: Array<Stack>;
    /**
     * 
     * @type {number}
     * @memberof StacksResponse
     */
    totalCount: number;
    /**
     * 
     * @type {number}
     * @memberof StacksResponse
     */
    nextPage?: number | null;
}
/**
 * 
 * @export
 * @interface StartAgentChatRequest
 */
export interface StartAgentChatRequest {
    /**
     * Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof StartAgentChatRequest
     */
    orgId?: number;
    /**
     * 
     * @type {string}
     * @memberof StartAgentChatRequest
     */
    message: string;
    /**
     * Optional; without it, the chat asks before every change.
     * @type {AgentChatApprovalMode}
     * @memberof StartAgentChatRequest
     */
    approvalMode?: AgentChatApprovalMode;
}


/**
 * 
 * @export
 * @interface StorageClass
 */
export interface StorageClass {
    /**
     * 
     * @type {string}
     * @memberof StorageClass
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof StorageClass
     */
    provisioner: string;
    /**
     * 
     * @type {string}
     * @memberof StorageClass
     */
    reclaimPolicy?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof StorageClass
     */
    allowVolumeExpansion: boolean;
    /**
     * 
     * @type {Array<string>}
     * @memberof StorageClass
     */
    mountOptions: Array<string>;
    /**
     * 
     * @type {string}
     * @memberof StorageClass
     */
    volumeBindingMode?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof StorageClass
     */
    isDefault: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof StorageClass
     */
    selectable: boolean;
}
/**
 * 
 * @export
 * @interface SwitchK3SServerAddressInput
 */
export interface SwitchK3SServerAddressInput {
    /**
     * A private address from GET /cluster-k3s-private-addresses/{id}.
     * @type {string}
     * @memberof SwitchK3SServerAddressInput
     */
    address: string;
    /**
     * Switch to an address the server's network configuration isn't known to keep after a reboot.
     * @type {boolean}
     * @memberof SwitchK3SServerAddressInput
     */
    force?: boolean;
}
/**
 * 
 * @export
 * @interface SyncStackWithOriginInput
 */
export interface SyncStackWithOriginInput {
    /**
     * 
     * @type {boolean}
     * @memberof SyncStackWithOriginInput
     */
    deleteStackHelmValues?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof SyncStackWithOriginInput
     */
    deleteStackEnvVars?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof SyncStackWithOriginInput
     */
    deleteStackTokens?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof SyncStackWithOriginInput
     */
    deleteStackAnnotations?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof SyncStackWithOriginInput
     */
    deleteStackServices?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof SyncStackWithOriginInput
     */
    deleteStackServicesConfiguration?: boolean | null;
    /**
     * Let the sync update existing stack services to the service version the origin uses when the origin's changes need it. Without it, such a sync fails with an error that lists those stack services.
     * @type {boolean}
     * @memberof SyncStackWithOriginInput
     */
    updateStackServices?: boolean | null;
}
/**
 * 
 * @export
 * @interface Task
 */
export interface Task {
    /**
     * Absent when provenance is unknown; absence does not imply human initiation.
     * @type {TaskInitiator}
     * @memberof Task
     */
    initiator?: TaskInitiator | null;
    /**
     * 
     * @type {number}
     * @memberof Task
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof Task
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof Task
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof Task
     */
    compactTitle: string;
    /**
     * 
     * @type {string}
     * @memberof Task
     */
    executionScope: TaskExecutionScopeEnum;
    /**
     * 
     * @type {string}
     * @memberof Task
     */
    status: string;
    /**
     * 
     * @type {number}
     * @memberof Task
     */
    progress: number;
    /**
     * 
     * @type {boolean}
     * @memberof Task
     */
    silent: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof Task
     */
    system: boolean;
    /**
     * 
     * @type {number}
     * @memberof Task
     */
    userId: number;
    /**
     * 
     * @type {User}
     * @memberof Task
     */
    user?: User | null;
    /**
     * 
     * @type {number}
     * @memberof Task
     */
    orgId?: number | null;
    /**
     * 
     * @type {Array<number>}
     * @memberof Task
     */
    projectIds?: Array<number>;
    /**
     * 
     * @type {number}
     * @memberof Task
     */
    appId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Task
     */
    appInstanceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Task
     */
    appServiceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Task
     */
    clusterId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Task
     */
    databaseId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Task
     */
    integrationId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Task
     */
    serviceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Task
     */
    stackId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Task
     */
    providerId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof Task
     */
    originTaskId?: number | null;
    /**
     * 
     * @type {Array<number>}
     * @memberof Task
     */
    spawnedTaskIds?: Array<number>;
    /**
     * 
     * @type {number}
     * @memberof Task
     */
    repeatedTaskId?: number | null;
    /**
     * 
     * @type {Array<TaskJob>}
     * @memberof Task
     */
    jobs: Array<TaskJob>;
    /**
     * 
     * @type {string}
     * @memberof Task
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof Task
     */
    updatedAt: string;
    /**
     * 
     * @type {string}
     * @memberof Task
     */
    startedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof Task
     */
    endedAt?: string | null;
}


/**
 * @export
 */
export const TaskExecutionScopeEnum = {
    User: 'user',
    Org: 'org',
    Project: 'project',
    LegacyUnknown: 'legacy_unknown'
} as const;
export type TaskExecutionScopeEnum = typeof TaskExecutionScopeEnum[keyof typeof TaskExecutionScopeEnum];

/**
 * Immutable provenance. Client names and versions are self-reported, not verified identities. Contains no credentials.
 * @export
 * @interface TaskInitiator
 */
export interface TaskInitiator {
    /**
     * 
     * @type {string}
     * @memberof TaskInitiator
     */
    source: TaskInitiatorSourceEnum;
    /**
     * 
     * @type {number}
     * @memberof TaskInitiator
     */
    userId: number;
    /**
     * 
     * @type {number}
     * @memberof TaskInitiator
     */
    apiKeyId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof TaskInitiator
     */
    agentConnectionId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof TaskInitiator
     */
    oauthClientId: string;
    /**
     * 
     * @type {string}
     * @memberof TaskInitiator
     */
    oauthClientName: string;
    /**
     * 
     * @type {string}
     * @memberof TaskInitiator
     */
    clientName: string;
    /**
     * 
     * @type {string}
     * @memberof TaskInitiator
     */
    clientVersion: string;
    /**
     * 
     * @type {string}
     * @memberof TaskInitiator
     */
    toolName: string;
    /**
     * 
     * @type {string}
     * @memberof TaskInitiator
     */
    requestId: string;
}


/**
 * @export
 */
export const TaskInitiatorSourceEnum = {
    Mcp: 'mcp'
} as const;
export type TaskInitiatorSourceEnum = typeof TaskInitiatorSourceEnum[keyof typeof TaskInitiatorSourceEnum];

/**
 * 
 * @export
 * @interface TaskJob
 */
export interface TaskJob {
    /**
     * 
     * @type {number}
     * @memberof TaskJob
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof TaskJob
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof TaskJob
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof TaskJob
     */
    status: string;
    /**
     * 
     * @type {Array<string>}
     * @memberof TaskJob
     */
    after?: Array<string>;
    /**
     * 
     * @type {number}
     * @memberof TaskJob
     */
    timeout: number;
    /**
     * 
     * @type {boolean}
     * @memberof TaskJob
     */
    isSystem: boolean;
    /**
     * 
     * @type {string}
     * @memberof TaskJob
     */
    statusTitle: string;
    /**
     * 
     * @type {Array<TaskStep>}
     * @memberof TaskJob
     */
    steps: Array<TaskStep>;
    /**
     * 
     * @type {string}
     * @memberof TaskJob
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof TaskJob
     */
    updatedAt: string;
    /**
     * 
     * @type {string}
     * @memberof TaskJob
     */
    startedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof TaskJob
     */
    endedAt?: string | null;
}
/**
 * 
 * @export
 * @interface TaskStep
 */
export interface TaskStep {
    /**
     * 
     * @type {number}
     * @memberof TaskStep
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof TaskStep
     */
    position: number;
    /**
     * 
     * @type {string}
     * @memberof TaskStep
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof TaskStep
     */
    status: string;
    /**
     * 
     * @type {string}
     * @memberof TaskStep
     */
    logStatus: string;
    /**
     * 
     * @type {boolean}
     * @memberof TaskStep
     */
    isSystem: boolean;
    /**
     * 
     * @type {string}
     * @memberof TaskStep
     */
    startedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof TaskStep
     */
    endedAt?: string | null;
}
/**
 * 
 * @export
 * @interface TaskStepLogs
 */
export interface TaskStepLogs {
    /**
     * 
     * @type {string}
     * @memberof TaskStepLogs
     */
    status: TaskStepLogsStatusEnum;
    /**
     * 
     * @type {number}
     * @memberof TaskStepLogs
     */
    streamId?: number | null;
    /**
     * Temporary URL for persisted logs when URL delivery is selected or auto-selected.
     * @type {string}
     * @memberof TaskStepLogs
     */
    url?: string | null;
    /**
     * 
     * @type {Array<LogLine>}
     * @memberof TaskStepLogs
     */
    lines: Array<LogLine>;
}


/**
 * @export
 */
export const TaskStepLogsStatusEnum = {
    Persisted: 'persisted',
    Empty: 'empty',
    Pending: 'pending'
} as const;
export type TaskStepLogsStatusEnum = typeof TaskStepLogsStatusEnum[keyof typeof TaskStepLogsStatusEnum];

/**
 * 
 * @export
 * @interface TaskTreeItem
 */
export interface TaskTreeItem {
    /**
     * 
     * @type {Task}
     * @memberof TaskTreeItem
     */
    task: Task;
    /**
     * 
     * @type {number}
     * @memberof TaskTreeItem
     */
    parentId?: number | null;
}
/**
 * 
 * @export
 * @interface TasksResponse
 */
export interface TasksResponse {
    /**
     * 
     * @type {Array<Task>}
     * @memberof TasksResponse
     */
    items: Array<Task>;
    /**
     * Bounded current-page roots and authorized descendants for tree view, linked by parentId.
     * @type {Array<TaskTreeItem>}
     * @memberof TasksResponse
     */
    treeItems?: Array<TaskTreeItem> | null;
    /**
     * True when treeItems omitted visible descendants after reaching the 250-item response limit. Always false for flat view.
     * @type {boolean}
     * @memberof TasksResponse
     */
    treeTruncated: boolean;
    /**
     * True when the current user may request operator-only system tasks.
     * @type {boolean}
     * @memberof TasksResponse
     */
    canIncludeSystem: boolean;
    /**
     * 
     * @type {number}
     * @memberof TasksResponse
     */
    totalCount: number;
    /**
     * 
     * @type {number}
     * @memberof TasksResponse
     */
    nextPage?: number | null;
}
/**
 * 
 * @export
 * @interface Team
 */
export interface Team {
    /**
     * 
     * @type {number}
     * @memberof Team
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof Team
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof Team
     */
    title: string;
    /**
     * 
     * @type {number}
     * @memberof Team
     */
    orgId: number;
    /**
     * 
     * @type {Array<TeamMember>}
     * @memberof Team
     */
    members: Array<TeamMember>;
    /**
     * 
     * @type {string}
     * @memberof Team
     */
    createdAt: string;
    /**
     * 
     * @type {string}
     * @memberof Team
     */
    updatedAt: string;
}
/**
 * 
 * @export
 * @interface TeamInput
 */
export interface TeamInput {
    /**
     * Used when creating a team. Optional for API-key requests; defaults to the API key's organization.
     * @type {number}
     * @memberof TeamInput
     */
    orgId?: number;
    /**
     * 
     * @type {string}
     * @memberof TeamInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof TeamInput
     */
    title: string;
    /**
     * The complete member list.
     * @type {Array<TeamMemberInput>}
     * @memberof TeamInput
     */
    members: Array<TeamMemberInput>;
}
/**
 * 
 * @export
 * @interface TeamMember
 */
export interface TeamMember {
    /**
     * 
     * @type {number}
     * @memberof TeamMember
     */
    id: number;
    /**
     * 
     * @type {number}
     * @memberof TeamMember
     */
    orgMembershipId: number;
    /**
     * 
     * @type {string}
     * @memberof TeamMember
     */
    role: TeamMemberRoleEnum;
}


/**
 * @export
 */
export const TeamMemberRoleEnum = {
    Member: 'member',
    Leader: 'leader'
} as const;
export type TeamMemberRoleEnum = typeof TeamMemberRoleEnum[keyof typeof TeamMemberRoleEnum];

/**
 * 
 * @export
 * @interface TeamMemberInput
 */
export interface TeamMemberInput {
    /**
     * 
     * @type {number}
     * @memberof TeamMemberInput
     */
    orgMembershipId: number;
    /**
     * 
     * @type {string}
     * @memberof TeamMemberInput
     */
    role: TeamMemberInputRoleEnum;
}


/**
 * @export
 */
export const TeamMemberInputRoleEnum = {
    Member: 'member',
    Leader: 'leader'
} as const;
export type TeamMemberInputRoleEnum = typeof TeamMemberInputRoleEnum[keyof typeof TeamMemberInputRoleEnum];

/**
 * 
 * @export
 * @interface URLResponse
 */
export interface URLResponse {
    /**
     * 
     * @type {string}
     * @memberof URLResponse
     */
    url: string;
}
/**
 * 
 * @export
 * @interface UpdateAppAccessInput
 */
export interface UpdateAppAccessInput {
    /**
     * 
     * @type {string}
     * @memberof UpdateAppAccessInput
     */
    scope: UpdateAppAccessInputScopeEnum;
    /**
     * 
     * @type {Array<AppAccessSettingInput>}
     * @memberof UpdateAppAccessInput
     */
    settings?: Array<AppAccessSettingInput>;
    /**
     * 
     * @type {Array<AppAccessEndpointInput>}
     * @memberof UpdateAppAccessInput
     */
    endpoints: Array<AppAccessEndpointInput>;
}


/**
 * @export
 */
export const UpdateAppAccessInputScopeEnum = {
    EntireApp: 'ENTIRE_APP',
    SelectedEndpoints: 'SELECTED_ENDPOINTS'
} as const;
export type UpdateAppAccessInputScopeEnum = typeof UpdateAppAccessInputScopeEnum[keyof typeof UpdateAppAccessInputScopeEnum];

/**
 * 
 * @export
 * @interface UpdateAppAnnotationInput
 */
export interface UpdateAppAnnotationInput {
    /**
     * 
     * @type {number}
     * @memberof UpdateAppAnnotationInput
     */
    appServiceId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof UpdateAppAnnotationInput
     */
    appRouteId?: number | null;
    /**
     * 
     * @type {string}
     * @memberof UpdateAppAnnotationInput
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof UpdateAppAnnotationInput
     */
    value: string;
}
/**
 * 
 * @export
 * @interface UpdateAppAuthInput
 */
export interface UpdateAppAuthInput {
    /**
     * App services to protect. Omit every scope field to preserve the current scope, or pass an empty list to protect the whole app environment.
     * @type {Array<number>}
     * @memberof UpdateAppAuthInput
     */
    appServiceIds?: Array<number> | null;
    /**
     * Single-service scope. Ignored when appServiceIds is supplied.
     * @type {number}
     * @memberof UpdateAppAuthInput
     * @deprecated
     */
    appServiceId?: number | null;
    /**
     * Moves the entry to route scope. The owning app service is derived from the route.
     * @type {number}
     * @memberof UpdateAppAuthInput
     */
    appRouteId?: number | null;
    /**
     * Omit to keep the current login.
     * @type {string}
     * @memberof UpdateAppAuthInput
     */
    login?: string;
    /**
     * Replaces the existing secret when supplied; omit to keep the current password.
     * @type {string}
     * @memberof UpdateAppAuthInput
     */
    password?: string | null;
    /**
     * Replace the password with a newly generated one. Ignored when password is given.
     * @type {boolean}
     * @memberof UpdateAppAuthInput
     */
    generatePassword?: boolean;
    /**
     * Omit to keep the current realm.
     * @type {string}
     * @memberof UpdateAppAuthInput
     */
    realm?: string;
}
/**
 * 
 * @export
 * @interface UpdateAppPortInput
 */
export interface UpdateAppPortInput {
    /**
     * Public port on the cluster's address.
     * @type {number}
     * @memberof UpdateAppPortInput
     */
    publicPort?: number | null;
}
/**
 * 
 * @export
 * @interface UpdateAppRouteInput
 */
export interface UpdateAppRouteInput {
    /**
     * Target app service for retargeting. Must be supplied together with port.
     * @type {number}
     * @memberof UpdateAppRouteInput
     */
    appServiceId?: number | null;
    /**
     * Target public HTTP port for retargeting. Must be supplied together with appServiceId.
     * @type {number}
     * @memberof UpdateAppRouteInput
     */
    port?: number | null;
    /**
     * 
     * @type {boolean}
     * @memberof UpdateAppRouteInput
     */
    disabled?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof UpdateAppRouteInput
     */
    main?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof UpdateAppRouteInput
     */
    primary?: boolean | null;
    /**
     * 
     * @type {string}
     * @memberof UpdateAppRouteInput
     */
    path?: string | null;
    /**
     * 
     * @type {string}
     * @memberof UpdateAppRouteInput
     */
    pathType?: UpdateAppRouteInputPathTypeEnum | null;
    /**
     * SERVE sends requests to the selected app service. BACKEND is accepted for backwards compatibility.
     * @type {string}
     * @memberof UpdateAppRouteInput
     */
    action?: UpdateAppRouteInputActionEnum | null;
    /**
     * 
     * @type {string}
     * @memberof UpdateAppRouteInput
     */
    redirectScheme?: string | null;
    /**
     * 
     * @type {string}
     * @memberof UpdateAppRouteInput
     */
    redirectHost?: string | null;
    /**
     * 
     * @type {string}
     * @memberof UpdateAppRouteInput
     */
    redirectPath?: string | null;
    /**
     * 
     * @type {number}
     * @memberof UpdateAppRouteInput
     */
    redirectStatusCode?: number | null;
    /**
     * 
     * @type {AppRouteTLSInput}
     * @memberof UpdateAppRouteInput
     */
    tls?: AppRouteTLSInput;
}


/**
 * @export
 */
export const UpdateAppRouteInputPathTypeEnum = {
    Prefix: 'PREFIX',
    Exact: 'EXACT'
} as const;
export type UpdateAppRouteInputPathTypeEnum = typeof UpdateAppRouteInputPathTypeEnum[keyof typeof UpdateAppRouteInputPathTypeEnum];

/**
 * @export
 */
export const UpdateAppRouteInputActionEnum = {
    Serve: 'SERVE',
    Backend: 'BACKEND',
    Redirect: 'REDIRECT'
} as const;
export type UpdateAppRouteInputActionEnum = typeof UpdateAppRouteInputActionEnum[keyof typeof UpdateAppRouteInputActionEnum];

/**
 * 
 * @export
 * @interface UpdateAppServiceCronScheduleInput
 */
export interface UpdateAppServiceCronScheduleInput {
    /**
     * 
     * @type {boolean}
     * @memberof UpdateAppServiceCronScheduleInput
     */
    disabled?: boolean | null;
    /**
     * 
     * @type {string}
     * @memberof UpdateAppServiceCronScheduleInput
     */
    title?: string | null;
    /**
     * 
     * @type {string}
     * @memberof UpdateAppServiceCronScheduleInput
     */
    crontab?: string | null;
    /**
     * 
     * @type {string}
     * @memberof UpdateAppServiceCronScheduleInput
     */
    command?: string | null;
    /**
     * 
     * @type {string}
     * @memberof UpdateAppServiceCronScheduleInput
     */
    workload?: string | null;
}
/**
 * 
 * @export
 * @interface UpdateAppServiceDatabaseInput
 */
export interface UpdateAppServiceDatabaseInput {
    /**
     * 
     * @type {number}
     * @memberof UpdateAppServiceDatabaseInput
     */
    databaseDbId?: number | null;
    /**
     * 
     * @type {number}
     * @memberof UpdateAppServiceDatabaseInput
     */
    databaseUserId?: number | null;
}
/**
 * Pass value to give the variable its own value, or secretStoreRef to make it read from the app environment's secret store, not both.
 * @export
 * @interface UpdateAppServiceEnvVarInput
 */
export interface UpdateAppServiceEnvVarInput {
    /**
     * 
     * @type {string}
     * @memberof UpdateAppServiceEnvVarInput
     */
    value?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof UpdateAppServiceEnvVarInput
     */
    secret: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof UpdateAppServiceEnvVarInput
     */
    runtime?: boolean | null;
    /**
     * 
     * @type {boolean}
     * @memberof UpdateAppServiceEnvVarInput
     */
    build?: boolean | null;
    /**
     * 
     * @type {SecretStoreRefInput}
     * @memberof UpdateAppServiceEnvVarInput
     */
    secretStoreRef?: SecretStoreRefInput | null;
}
/**
 * 
 * @export
 * @interface UpdateBackupPresetInput
 */
export interface UpdateBackupPresetInput {
    /**
     * Omit to preserve the current filter; use an empty array to clear it.
     * @type {Array<string>}
     * @memberof UpdateBackupPresetInput
     */
    envTypes?: Array<UpdateBackupPresetInputEnvTypesEnum> | null;
    /**
     * Omit to preserve the current category.
     * @type {string}
     * @memberof UpdateBackupPresetInput
     */
    backupCategory?: UpdateBackupPresetInputBackupCategoryEnum | null;
    /**
     * Organization-wide presets only. Omit to preserve the current project selection; use an empty array to apply the preset to every project.
     * @type {Array<number>}
     * @memberof UpdateBackupPresetInput
     */
    projectIds?: Array<number> | null;
    /**
     * Use 0 for Wodby Blob Storage. Enabling the preset requires a paid subscription.
     * @type {number}
     * @memberof UpdateBackupPresetInput
     */
    integrationId: number;
    /**
     * Must be empty for Wodby Blob Storage.
     * @type {string}
     * @memberof UpdateBackupPresetInput
     */
    bucket: string;
    /**
     * 
     * @type {string}
     * @memberof UpdateBackupPresetInput
     */
    storageClass?: string | null;
    /**
     * Wodby Blob Storage region. Omit to preserve the current region; must be omitted for third-party storage.
     * @type {string}
     * @memberof UpdateBackupPresetInput
     */
    blobStorageRegion?: UpdateBackupPresetInputBlobStorageRegionEnum | null;
    /**
     * 
     * @type {Array<BackupOption>}
     * @memberof UpdateBackupPresetInput
     */
    options?: Array<BackupOption> | null;
    /**
     * 
     * @type {boolean}
     * @memberof UpdateBackupPresetInput
     */
    disabled: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof UpdateBackupPresetInput
     */
    override: boolean;
    /**
     * 
     * @type {boolean}
     * @memberof UpdateBackupPresetInput
     */
    auto: boolean;
    /**
     * 
     * @type {string}
     * @memberof UpdateBackupPresetInput
     */
    crontab?: string | null;
    /**
     * 
     * @type {AutomationTimeWindowInput}
     * @memberof UpdateBackupPresetInput
     */
    timeWindow?: AutomationTimeWindowInput;
    /**
     * 
     * @type {number}
     * @memberof UpdateBackupPresetInput
     */
    duration?: number | null;
}


/**
 * @export
 */
export const UpdateBackupPresetInputEnvTypesEnum = {
    Dev: 'dev',
    Feature: 'feature',
    Test: 'test',
    Staging: 'staging',
    Prod: 'prod'
} as const;
export type UpdateBackupPresetInputEnvTypesEnum = typeof UpdateBackupPresetInputEnvTypesEnum[keyof typeof UpdateBackupPresetInputEnvTypesEnum];

/**
 * @export
 */
export const UpdateBackupPresetInputBackupCategoryEnum = {
    Any: 'any',
    Files: 'files',
    Database: 'database'
} as const;
export type UpdateBackupPresetInputBackupCategoryEnum = typeof UpdateBackupPresetInputBackupCategoryEnum[keyof typeof UpdateBackupPresetInputBackupCategoryEnum];

/**
 * @export
 */
export const UpdateBackupPresetInputBlobStorageRegionEnum = {
    Eu: 'eu',
    Us: 'us'
} as const;
export type UpdateBackupPresetInputBlobStorageRegionEnum = typeof UpdateBackupPresetInputBlobStorageRegionEnum[keyof typeof UpdateBackupPresetInputBlobStorageRegionEnum];

/**
 * 
 * @export
 * @interface UpdateClusterComponentRequest
 */
export interface UpdateClusterComponentRequest {
    /**
     * The update's name, as listed for the cluster.
     * @type {string}
     * @memberof UpdateClusterComponentRequest
     */
    name: string;
}
/**
 * 
 * @export
 * @interface UpdateClusterGPUNodePoolInput
 */
export interface UpdateClusterGPUNodePoolInput {
    /**
     * 
     * @type {ClusterNodePoolInput}
     * @memberof UpdateClusterGPUNodePoolInput
     */
    gpuNodePool: ClusterNodePoolInput | null;
}
/**
 * 
 * @export
 * @interface UpdateCurrentUserRequest
 */
export interface UpdateCurrentUserRequest {
    /**
     * 
     * @type {string}
     * @memberof UpdateCurrentUserRequest
     */
    name: string;
}
/**
 * 
 * @export
 * @interface UpdateDatabaseUserDBsInput
 */
export interface UpdateDatabaseUserDBsInput {
    /**
     * 
     * @type {Array<number>}
     * @memberof UpdateDatabaseUserDBsInput
     */
    databaseDbIds: Array<number>;
}
/**
 * 
 * @export
 * @interface UpdateIntegrationInput
 */
export interface UpdateIntegrationInput {
    /**
     * 
     * @type {string}
     * @memberof UpdateIntegrationInput
     */
    title: string;
    /**
     * 
     * @type {Array<string>}
     * @memberof UpdateIntegrationInput
     */
    kinds: Array<string>;
    /**
     * 
     * @type {string}
     * @memberof UpdateIntegrationInput
     */
    scope?: string | null;
    /**
     * 
     * @type {Array<FieldInput>}
     * @memberof UpdateIntegrationInput
     */
    fieldsInput?: Array<FieldInput>;
}
/**
 * 
 * @export
 * @interface UpdateK3SClusterMaxPodsInput
 */
export interface UpdateK3SClusterMaxPodsInput {
    /**
     * Pods each node runs at most.
     * @type {number}
     * @memberof UpdateK3SClusterMaxPodsInput
     */
    maxPods: number;
}
/**
 * 
 * @export
 * @interface UpdateK3SClusterPublicIPInput
 */
export interface UpdateK3SClusterPublicIPInput {
    /**
     * 
     * @type {string}
     * @memberof UpdateK3SClusterPublicIPInput
     */
    publicIp: string;
}
/**
 * 
 * @export
 * @interface UpdateKubernetesVersionInput
 */
export interface UpdateKubernetesVersionInput {
    /**
     * Target Kubernetes version from the cluster's upgrade plan.
     * @type {string}
     * @memberof UpdateKubernetesVersionInput
     */
    version: string;
}
/**
 * 
 * @export
 * @interface UpdateOrgRequest
 */
export interface UpdateOrgRequest {
    /**
     * 
     * @type {string}
     * @memberof UpdateOrgRequest
     */
    title: string;
    /**
     * 
     * @type {string}
     * @memberof UpdateOrgRequest
     */
    defaultTimeZone?: string;
    /**
     * Omit or use null to preserve the current default, use 0 for the built-in registry, or use an organization-owned registry integration ID.
     * @type {number}
     * @memberof UpdateOrgRequest
     */
    registryIntegrationId?: number | null;
    /**
     * Omit or use null to preserve the current default, use 0 for the built-in CI service, or use an organization-owned CI integration ID.
     * @type {number}
     * @memberof UpdateOrgRequest
     */
    ciIntegrationId?: number | null;
}
/**
 * 
 * @export
 * @interface UpdateProjectInput
 */
export interface UpdateProjectInput {
    /**
     * 
     * @type {string}
     * @memberof UpdateProjectInput
     */
    title: string;
}
/**
 * 
 * @export
 * @interface UpdateProviderInput
 */
export interface UpdateProviderInput {
    /**
     * 
     * @type {string}
     * @memberof UpdateProviderInput
     */
    title: string;
}
/**
 * 
 * @export
 * @interface UpdateSecretValueInput
 */
export interface UpdateSecretValueInput {
    /**
     * 
     * @type {string}
     * @memberof UpdateSecretValueInput
     */
    value: string;
    /**
     * 
     * @type {boolean}
     * @memberof UpdateSecretValueInput
     */
    secret: boolean;
}
/**
 * 
 * @export
 * @interface UpdateStackEnvVarInput
 */
export interface UpdateStackEnvVarInput {
    /**
     * 
     * @type {string}
     * @memberof UpdateStackEnvVarInput
     */
    value: string;
    /**
     * 
     * @type {boolean}
     * @memberof UpdateStackEnvVarInput
     */
    secret: boolean;
}
/**
 * The Git ref to update from. Stack, service, provider and Git repository updates from Git share this body.
 * @export
 * @interface UpdateStackFromGitRequest
 */
export interface UpdateStackFromGitRequest {
    /**
     * 
     * @type {string}
     * @memberof UpdateStackFromGitRequest
     */
    gitRef: string;
    /**
     * 
     * @type {string}
     * @memberof UpdateStackFromGitRequest
     */
    gitRefType: string;
    /**
     * Stack updates only; other updates ignore it. What this update does with existing stack services whose stack.yml reference has no version: latest (the default), auto_update_settings or keep.
     * @type {string}
     * @memberof UpdateStackFromGitRequest
     */
    serviceUpdates?: string | null;
}
/**
 * 
 * @export
 * @interface UpdateStackHelmValueInput
 */
export interface UpdateStackHelmValueInput {
    /**
     * 
     * @type {string}
     * @memberof UpdateStackHelmValueInput
     */
    value: string;
    /**
     * 
     * @type {boolean}
     * @memberof UpdateStackHelmValueInput
     */
    secret: boolean;
}
/**
 * 
 * @export
 * @interface UpdateStackRequest
 */
export interface UpdateStackRequest {
    /**
     * Unique stack machine name within the organization.
     * @type {string}
     * @memberof UpdateStackRequest
     */
    name: string;
    /**
     * Human-readable stack title.
     * @type {string}
     * @memberof UpdateStackRequest
     */
    title: string;
}
/**
 * 
 * @export
 * @interface UpdateStackServiceCronScheduleInput
 */
export interface UpdateStackServiceCronScheduleInput {
    /**
     * 
     * @type {boolean}
     * @memberof UpdateStackServiceCronScheduleInput
     */
    disabled?: boolean | null;
    /**
     * 
     * @type {string}
     * @memberof UpdateStackServiceCronScheduleInput
     */
    title?: string | null;
    /**
     * 
     * @type {string}
     * @memberof UpdateStackServiceCronScheduleInput
     */
    crontab?: string | null;
    /**
     * 
     * @type {string}
     * @memberof UpdateStackServiceCronScheduleInput
     */
    command?: string | null;
    /**
     * 
     * @type {string}
     * @memberof UpdateStackServiceCronScheduleInput
     */
    workload?: string | null;
    /**
     * 
     * @type {string}
     * @memberof UpdateStackServiceCronScheduleInput
     */
    envType?: string | null;
}
/**
 * 
 * @export
 * @interface UpdateStackServiceEnvVarInput
 */
export interface UpdateStackServiceEnvVarInput {
    /**
     * 
     * @type {string}
     * @memberof UpdateStackServiceEnvVarInput
     */
    value: string;
    /**
     * 
     * @type {boolean}
     * @memberof UpdateStackServiceEnvVarInput
     */
    secret: boolean;
}
/**
 * 
 * @export
 * @interface UpdateStackServiceRevisionsInput
 */
export interface UpdateStackServiceRevisionsInput {
    /**
     * Root stack services to advance, by their IDs in the published revision or the draft. Their derivatives advance with them. Omit or leave empty to advance every outdated service.
     * @type {Array<number>}
     * @memberof UpdateStackServiceRevisionsInput
     */
    stackServiceIds?: Array<number>;
}
/**
 * 
 * @export
 * @interface UpdateStackServiceTokenInput
 */
export interface UpdateStackServiceTokenInput {
    /**
     * 
     * @type {string}
     * @memberof UpdateStackServiceTokenInput
     */
    value?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof UpdateStackServiceTokenInput
     */
    secret: boolean;
    /**
     * 
     * @type {string}
     * @memberof UpdateStackServiceTokenInput
     */
    regex?: string | null;
}
/**
 * 
 * @export
 * @interface UpdateStackTokenInput
 */
export interface UpdateStackTokenInput {
    /**
     * 
     * @type {string}
     * @memberof UpdateStackTokenInput
     */
    value?: string | null;
    /**
     * 
     * @type {boolean}
     * @memberof UpdateStackTokenInput
     */
    secret: boolean;
    /**
     * 
     * @type {string}
     * @memberof UpdateStackTokenInput
     */
    regex?: string | null;
}
/**
 * 
 * @export
 * @interface UpdateTitleRequest
 */
export interface UpdateTitleRequest {
    /**
     * 
     * @type {string}
     * @memberof UpdateTitleRequest
     */
    title: string;
}
/**
 * 
 * @export
 * @interface UpgradeIntegrationProviderRevisionInput
 */
export interface UpgradeIntegrationProviderRevisionInput {
    /**
     * Permanently deletes fields absent from the target revision when the preview allows it.
     * @type {boolean}
     * @memberof UpgradeIntegrationProviderRevisionInput
     */
    dropRemovedFields: boolean;
}
/**
 * 
 * @export
 * @interface UptimeCheck
 */
export interface UptimeCheck {
    /**
     * 
     * @type {boolean}
     * @memberof UptimeCheck
     */
    enabled: boolean;
    /**
     * The path, optionally with a query, requested instead of the route's own path. Null requests the route's path.
     * @type {string}
     * @memberof UptimeCheck
     */
    path?: string | null;
    /**
     * Whether only 2xx and 3xx answers count as up. Otherwise any answer below 500 does.
     * @type {boolean}
     * @memberof UptimeCheck
     */
    requireSuccess: boolean;
    /**
     * UNKNOWN until the domain has passed a check. PAUSED means the domain has been down for 7 days and is checked once an hour.
     * @type {string}
     * @memberof UptimeCheck
     */
    state: UptimeCheckStateEnum;
    /**
     * Why the domain isn't checked right now, null while it is. When several apply, the one most directly in the customer's hands is given.
     * @type {string}
     * @memberof UptimeCheck
     */
    inactiveReason?: UptimeCheckInactiveReasonEnum | null;
    /**
     * When the domain was first seen pointing somewhere. Checks start after this.
     * @type {string}
     * @memberof UptimeCheck
     */
    resolvedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof UptimeCheck
     */
    lastCheckedAt?: string | null;
    /**
     * 
     * @type {number}
     * @memberof UptimeCheck
     */
    lastStatusCode?: number | null;
    /**
     * 
     * @type {string}
     * @memberof UptimeCheck
     */
    lastErrorKind?: string | null;
    /**
     * 
     * @type {number}
     * @memberof UptimeCheck
     */
    lastResponseMs?: number | null;
    /**
     * 
     * @type {string}
     * @memberof UptimeCheck
     */
    downSince?: string | null;
    /**
     * 
     * @type {number}
     * @memberof UptimeCheck
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof UptimeCheck
     */
    host: string;
    /**
     * 
     * @type {number}
     * @memberof UptimeCheck
     */
    appInstanceId: number;
    /**
     * The domain's route to link to, the main or primary one, otherwise the one with the shortest path.
     * @type {number}
     * @memberof UptimeCheck
     */
    routeId: number;
    /**
     * The percentage of the last 30 days the domain answered, counted from when it first resolved. Null until it has been checked.
     * @type {number}
     * @memberof UptimeCheck
     */
    uptime30d?: number | null;
    /**
     * How many outages started or continued in the last 30 days.
     * @type {number}
     * @memberof UptimeCheck
     */
    incidents30d: number;
}


/**
 * @export
 */
export const UptimeCheckStateEnum = {
    Unknown: 'UNKNOWN',
    Up: 'UP',
    Down: 'DOWN',
    Paused: 'PAUSED'
} as const;
export type UptimeCheckStateEnum = typeof UptimeCheckStateEnum[keyof typeof UptimeCheckStateEnum];

/**
 * @export
 */
export const UptimeCheckInactiveReasonEnum = {
    SwitchedOff: 'SWITCHED_OFF',
    Plan: 'PLAN',
    EnvironmentUnavailable: 'ENVIRONMENT_UNAVAILABLE',
    MaintenanceMode: 'MAINTENANCE_MODE',
    RoutesDisabled: 'ROUTES_DISABLED',
    NotResolved: 'NOT_RESOLVED'
} as const;
export type UptimeCheckInactiveReasonEnum = typeof UptimeCheckInactiveReasonEnum[keyof typeof UptimeCheckInactiveReasonEnum];

/**
 * 
 * @export
 * @interface UptimeCheckDetail
 */
export interface UptimeCheckDetail {
    /**
     * 
     * @type {boolean}
     * @memberof UptimeCheckDetail
     */
    enabled: boolean;
    /**
     * The path, optionally with a query, requested instead of the route's own path. Null requests the route's path.
     * @type {string}
     * @memberof UptimeCheckDetail
     */
    path?: string | null;
    /**
     * Whether only 2xx and 3xx answers count as up. Otherwise any answer below 500 does.
     * @type {boolean}
     * @memberof UptimeCheckDetail
     */
    requireSuccess: boolean;
    /**
     * UNKNOWN until the domain has passed a check. PAUSED means the domain has been down for 7 days and is checked once an hour.
     * @type {string}
     * @memberof UptimeCheckDetail
     */
    state: UptimeCheckDetailStateEnum;
    /**
     * Why the domain isn't checked right now, null while it is. When several apply, the one most directly in the customer's hands is given.
     * @type {string}
     * @memberof UptimeCheckDetail
     */
    inactiveReason?: UptimeCheckDetailInactiveReasonEnum | null;
    /**
     * When the domain was first seen pointing somewhere. Checks start after this.
     * @type {string}
     * @memberof UptimeCheckDetail
     */
    resolvedAt?: string | null;
    /**
     * 
     * @type {string}
     * @memberof UptimeCheckDetail
     */
    lastCheckedAt?: string | null;
    /**
     * 
     * @type {number}
     * @memberof UptimeCheckDetail
     */
    lastStatusCode?: number | null;
    /**
     * 
     * @type {string}
     * @memberof UptimeCheckDetail
     */
    lastErrorKind?: string | null;
    /**
     * 
     * @type {number}
     * @memberof UptimeCheckDetail
     */
    lastResponseMs?: number | null;
    /**
     * 
     * @type {string}
     * @memberof UptimeCheckDetail
     */
    downSince?: string | null;
    /**
     * 
     * @type {number}
     * @memberof UptimeCheckDetail
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof UptimeCheckDetail
     */
    host: string;
    /**
     * 
     * @type {number}
     * @memberof UptimeCheckDetail
     */
    appInstanceId: number;
    /**
     * The domain's route to link to, the main or primary one, otherwise the one with the shortest path.
     * @type {number}
     * @memberof UptimeCheckDetail
     */
    routeId: number;
    /**
     * The percentage of the last 30 days the domain answered, counted from when it first resolved. Null until it has been checked.
     * @type {number}
     * @memberof UptimeCheckDetail
     */
    uptime30d?: number | null;
    /**
     * How many outages started or continued in the last 30 days.
     * @type {number}
     * @memberof UptimeCheckDetail
     */
    incidents30d: number;
    /**
     * The outages that started or continued in the last 30 days, newest first.
     * @type {Array<UptimeCheckIncident>}
     * @memberof UptimeCheckDetail
     */
    incidents: Array<UptimeCheckIncident>;
}


/**
 * @export
 */
export const UptimeCheckDetailStateEnum = {
    Unknown: 'UNKNOWN',
    Up: 'UP',
    Down: 'DOWN',
    Paused: 'PAUSED'
} as const;
export type UptimeCheckDetailStateEnum = typeof UptimeCheckDetailStateEnum[keyof typeof UptimeCheckDetailStateEnum];

/**
 * @export
 */
export const UptimeCheckDetailInactiveReasonEnum = {
    SwitchedOff: 'SWITCHED_OFF',
    Plan: 'PLAN',
    EnvironmentUnavailable: 'ENVIRONMENT_UNAVAILABLE',
    MaintenanceMode: 'MAINTENANCE_MODE',
    RoutesDisabled: 'ROUTES_DISABLED',
    NotResolved: 'NOT_RESOLVED'
} as const;
export type UptimeCheckDetailInactiveReasonEnum = typeof UptimeCheckDetailInactiveReasonEnum[keyof typeof UptimeCheckDetailInactiveReasonEnum];

/**
 * 
 * @export
 * @interface UptimeCheckIncident
 */
export interface UptimeCheckIncident {
    /**
     * 
     * @type {number}
     * @memberof UptimeCheckIncident
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof UptimeCheckIncident
     */
    startedAt: string;
    /**
     * When the domain answered again. Null while the outage goes on.
     * @type {string}
     * @memberof UptimeCheckIncident
     */
    resolvedAt: string | null;
    /**
     * Since when the domain is checked once an hour, because the outage has lasted 7 days.
     * @type {string}
     * @memberof UptimeCheckIncident
     */
    pausedAt: string | null;
    /**
     * Why the check failed when the outage started, such as dns, connect, tls, timeout, server_error or unexpected_status.
     * @type {string}
     * @memberof UptimeCheckIncident
     */
    errorKind: string;
    /**
     * The HTTP status the domain answered with when the outage started, if it answered.
     * @type {number}
     * @memberof UptimeCheckIncident
     */
    statusCode: number | null;
    /**
     * The automatic task recorded when the outage started. Its log shows why the check failed.
     * @type {number}
     * @memberof UptimeCheckIncident
     */
    downTaskId: number | null;
    /**
     * The automatic task recorded when the domain came back. Null while the outage goes on.
     * @type {number}
     * @memberof UptimeCheckIncident
     */
    recoveredTaskId: number | null;
}
/**
 * 
 * @export
 * @interface UptimeCheckOverview
 */
export interface UptimeCheckOverview {
    /**
     * How many domains the organization's checks can cover. Null means no limit.
     * @type {number}
     * @memberof UptimeCheckOverview
     */
    included: number | null;
    /**
     * How many of the organization's checks are on, in all of its projects.
     * @type {number}
     * @memberof UptimeCheckOverview
     */
    used: number;
    /**
     * The monthly price in USD of each check beyond the included ones. Null when the organization can't have more checks than included.
     * @type {number}
     * @memberof UptimeCheckOverview
     */
    pricePerExtraDomain: number | null;
    /**
     * 
     * @type {Array<UptimeCheck>}
     * @memberof UptimeCheckOverview
     */
    checks: Array<UptimeCheck>;
}
/**
 * 
 * @export
 * @interface User
 */
export interface User {
    /**
     * 
     * @type {number}
     * @memberof User
     */
    id: number;
    /**
     * 
     * @type {string}
     * @memberof User
     */
    name: string;
}
/**
 * 
 * @export
 * @interface ValidateAppAccessHostnameInput
 */
export interface ValidateAppAccessHostnameInput {
    /**
     * 
     * @type {Array<AppAccessSettingInput>}
     * @memberof ValidateAppAccessHostnameInput
     */
    settings?: Array<AppAccessSettingInput>;
    /**
     * 
     * @type {string}
     * @memberof ValidateAppAccessHostnameInput
     */
    host: string;
}
/**
 * 
 * @export
 * @interface ValidationResult
 */
export interface ValidationResult {
    /**
     * 
     * @type {boolean}
     * @memberof ValidationResult
     */
    valid: boolean;
}
/**
 * 
 * @export
 * @interface VolumeSizeInput
 */
export interface VolumeSizeInput {
    /**
     * 
     * @type {string}
     * @memberof VolumeSizeInput
     */
    name: string;
    /**
     * 
     * @type {number}
     * @memberof VolumeSizeInput
     */
    size: number;
    /**
     * 
     * @type {string}
     * @memberof VolumeSizeInput
     */
    storageClassName?: string | null;
}
/**
 * Findings the app ignores are counted only in ignored, never in a severity, total or fixable.
 * @export
 * @interface VulnerabilityCounts
 */
export interface VulnerabilityCounts {
    /**
     * 
     * @type {number}
     * @memberof VulnerabilityCounts
     */
    critical: number;
    /**
     * 
     * @type {number}
     * @memberof VulnerabilityCounts
     */
    high: number;
    /**
     * 
     * @type {number}
     * @memberof VulnerabilityCounts
     */
    medium: number;
    /**
     * 
     * @type {number}
     * @memberof VulnerabilityCounts
     */
    low: number;
    /**
     * 
     * @type {number}
     * @memberof VulnerabilityCounts
     */
    negligible: number;
    /**
     * 
     * @type {number}
     * @memberof VulnerabilityCounts
     */
    unknown: number;
    /**
     * 
     * @type {number}
     * @memberof VulnerabilityCounts
     */
    total: number;
    /**
     * Findings with a released fix.
     * @type {number}
     * @memberof VulnerabilityCounts
     */
    fixable: number;
    /**
     * Findings the app ignores.
     * @type {number}
     * @memberof VulnerabilityCounts
     */
    ignored?: number;
    /**
     * Findings known to be exploited, or likely to be with an EPSS probability of at least 10%, whatever their severity, plus vulnerabilities Wodby tracks itself, such as critical PHP and nginx vulnerabilities before public databases list them, and unresolved advisories Wodby tracks on a cluster. These raise the alert. Ignored ones are left out.
     * @type {number}
     * @memberof VulnerabilityCounts
     */
    urgent?: number;
}

/**
 * completed or failed describe the latest scan attempt; pending means a deployed image was not scanned yet.
 * @export
 */
export const VulnerabilityScanStatus = {
    Pending: 'pending',
    Completed: 'completed',
    Failed: 'failed'
} as const;
export type VulnerabilityScanStatus = typeof VulnerabilityScanStatus[keyof typeof VulnerabilityScanStatus];

/**
 * 
 * @export
 * @interface WodbyCloudMachineType
 */
export interface WodbyCloudMachineType {
    /**
     * 
     * @type {string}
     * @memberof WodbyCloudMachineType
     */
    name: string;
    /**
     * 
     * @type {string}
     * @memberof WodbyCloudMachineType
     */
    title: string;
    /**
     * 
     * @type {boolean}
     * @memberof WodbyCloudMachineType
     */
    sharedCpu: boolean;
    /**
     * 
     * @type {number}
     * @memberof WodbyCloudMachineType
     */
    priceHourly: number;
    /**
     * 
     * @type {number}
     * @memberof WodbyCloudMachineType
     */
    priceMonthly: number;
    /**
     * Node disk size in GB.
     * @type {number}
     * @memberof WodbyCloudMachineType
     */
    disk: number;
}
/**
 * 
 * @export
 * @interface Workspace
 */
export interface Workspace {
    /**
     * 
     * @type {number}
     * @memberof Workspace
     */
    ownerUserId: number;
    /**
     * 
     * @type {number}
     * @memberof Workspace
     */
    sourceAppServiceId: number;
    /**
     * 
     * @type {string}
     * @memberof Workspace
     */
    runnerState: string;
    /**
     * 
     * @type {string}
     * @memberof Workspace
     */
    preparationState: string;
    /**
     * 
     * @type {string}
     * @memberof Workspace
     */
    accessError: string;
    /**
     * 
     * @type {string}
     * @memberof Workspace
     */
    baseRef: string;
    /**
     * 
     * @type {string}
     * @memberof Workspace
     */
    branch: string;
    /**
     * 
     * @type {string}
     * @memberof Workspace
     */
    initialCommit: string;
    /**
     * 
     * @type {boolean}
     * @memberof Workspace
     */
    initialized: boolean;
    /**
     * 
     * @type {string}
     * @memberof Workspace
     */
    error: string;
    /**
     * 
     * @type {number}
     * @memberof Workspace
     */
    taskId: number;
}
/**
 * 
 * @export
 * @interface WorkspaceConnection
 */
export interface WorkspaceConnection {
    /**
     * 
     * @type {boolean}
     * @memberof WorkspaceConnection
     */
    ready: boolean;
    /**
     * 
     * @type {string}
     * @memberof WorkspaceConnection
     */
    reason: string;
    /**
     * 
     * @type {string}
     * @memberof WorkspaceConnection
     */
    host: string;
    /**
     * 
     * @type {number}
     * @memberof WorkspaceConnection
     */
    port: number;
    /**
     * 
     * @type {string}
     * @memberof WorkspaceConnection
     */
    username: string;
    /**
     * 
     * @type {string}
     * @memberof WorkspaceConnection
     */
    workingDirectory: string;
    /**
     * 
     * @type {string}
     * @memberof WorkspaceConnection
     */
    hostKeyFingerprint: string;
    /**
     * Coding agent commands pre-installed in the SSH runner, such as claude, codex and opencode. Empty when the runner has none.
     * @type {Array<string>}
     * @memberof WorkspaceConnection
     */
    agents: Array<string>;
    /**
     * True when git push and fetch in the SSH runner authenticate to the app's repository with the app's Git integration.
     * @type {boolean}
     * @memberof WorkspaceConnection
     */
    gitCredentials: boolean;
    /**
     * True when opencode in the SSH runner uses the organization's AI credits by default.
     * @type {boolean}
     * @memberof WorkspaceConnection
     */
    aiCredits: boolean;
}
/**
 * 
 * @export
 * @interface WorkspaceEligibility200Response
 */
export interface WorkspaceEligibility200Response {
    /**
     * 
     * @type {boolean}
     * @memberof WorkspaceEligibility200Response
     */
    eligible?: boolean;
    /**
     * 
     * @type {Array<string>}
     * @memberof WorkspaceEligibility200Response
     */
    reasons?: Array<string>;
    /**
     * 
     * @type {number}
     * @memberof WorkspaceEligibility200Response
     */
    sourceStackServiceId?: number | null;
    /**
     * 
     * @type {Array<number>}
     * @memberof WorkspaceEligibility200Response
     */
    consumerStackServiceIds?: Array<number>;
}
/**
 * 
 * @export
 * @interface WorkspaceEligibilityRequest
 */
export interface WorkspaceEligibilityRequest {
    /**
     * 
     * @type {number}
     * @memberof WorkspaceEligibilityRequest
     */
    stackRevId: number;
    /**
     * 
     * @type {number}
     * @memberof WorkspaceEligibilityRequest
     */
    clusterId?: number | null;
    /**
     * 
     * @type {Array<number>}
     * @memberof WorkspaceEligibilityRequest
     */
    disabledServiceIds: Array<number>;
}
/**
 * 
 * @export
 * @interface WorkspaceGitChange
 */
export interface WorkspaceGitChange {
    /**
     * 
     * @type {string}
     * @memberof WorkspaceGitChange
     */
    path: string;
    /**
     * Previous path of a renamed or copied file.
     * @type {string}
     * @memberof WorkspaceGitChange
     */
    originalPath?: string;
    /**
     * 
     * @type {string}
     * @memberof WorkspaceGitChange
     */
    kind: WorkspaceGitChangeKindEnum;
    /**
     * The index differs from HEAD for this path.
     * @type {boolean}
     * @memberof WorkspaceGitChange
     */
    staged: boolean;
    /**
     * The working tree differs from the index for this path.
     * @type {boolean}
     * @memberof WorkspaceGitChange
     */
    unstaged: boolean;
}


/**
 * @export
 */
export const WorkspaceGitChangeKindEnum = {
    Modified: 'modified',
    Added: 'added',
    Deleted: 'deleted',
    Renamed: 'renamed',
    Copied: 'copied',
    TypeChanged: 'type_changed',
    Untracked: 'untracked',
    Conflicted: 'conflicted'
} as const;
export type WorkspaceGitChangeKindEnum = typeof WorkspaceGitChangeKindEnum[keyof typeof WorkspaceGitChangeKindEnum];

/**
 * 
 * @export
 * @interface WorkspaceGitDiff
 */
export interface WorkspaceGitDiff {
    /**
     * False when the diff cannot be read; reason explains why and diff is empty.
     * @type {boolean}
     * @memberof WorkspaceGitDiff
     */
    available: boolean;
    /**
     * 
     * @type {string}
     * @memberof WorkspaceGitDiff
     */
    reason?: string;
    /**
     * 
     * @type {string}
     * @memberof WorkspaceGitDiff
     */
    path: string;
    /**
     * Unified diff of staged and unstaged changes. Empty when the file does not differ.
     * @type {string}
     * @memberof WorkspaceGitDiff
     */
    diff: string;
    /**
     * True for a file Git does not show line by line.
     * @type {boolean}
     * @memberof WorkspaceGitDiff
     */
    binary: boolean;
    /**
     * True when the diff is longer than what is returned.
     * @type {boolean}
     * @memberof WorkspaceGitDiff
     */
    truncated: boolean;
}
/**
 * 
 * @export
 * @interface WorkspaceGitStatus
 */
export interface WorkspaceGitStatus {
    /**
     * False when the state cannot be read; reason explains why and the other fields are omitted.
     * @type {boolean}
     * @memberof WorkspaceGitStatus
     */
    available: boolean;
    /**
     * 
     * @type {string}
     * @memberof WorkspaceGitStatus
     */
    reason?: string;
    /**
     * Current branch; omitted for a detached HEAD.
     * @type {string}
     * @memberof WorkspaceGitStatus
     */
    branch?: string;
    /**
     * Upstream branch that the current branch tracks.
     * @type {string}
     * @memberof WorkspaceGitStatus
     */
    upstream?: string;
    /**
     * Commits on the current branch that its upstream does not have.
     * @type {number}
     * @memberof WorkspaceGitStatus
     */
    ahead?: number;
    /**
     * Commits on the upstream that the current branch does not have.
     * @type {number}
     * @memberof WorkspaceGitStatus
     */
    behind?: number;
    /**
     * HEAD commit; omitted before the first commit.
     * @type {string}
     * @memberof WorkspaceGitStatus
     */
    commit?: string;
    /**
     * 
     * @type {string}
     * @memberof WorkspaceGitStatus
     */
    commitSubject?: string;
    /**
     * 
     * @type {string}
     * @memberof WorkspaceGitStatus
     */
    committedAt?: string;
    /**
     * Uncommitted changes, including untracked files.
     * @type {Array<WorkspaceGitChange>}
     * @memberof WorkspaceGitStatus
     */
    changes: Array<WorkspaceGitChange>;
    /**
     * True when more changes exist than listed.
     * @type {boolean}
     * @memberof WorkspaceGitStatus
     */
    truncated: boolean;
    /**
     * 
     * @type {string}
     * @memberof WorkspaceGitStatus
     */
    checkedAt: string;
}
/**
 * 
 * @export
 * @interface WorkspacePullInput
 */
export interface WorkspacePullInput {
    /**
     * Run the environment's post-deployment scripts after the pull.
     * @type {boolean}
     * @memberof WorkspacePullInput
     */
    scripts?: boolean;
}
