import Foundation

// Stable identifier used for both the macOS LaunchAgent label and Nix-managed defaults suite.
// nix-Crixly writes app defaults into this suite to survive app bundle identifier churn.
let launchdLabel = "ai.Crixly.mac"
let gatewayLaunchdLabel = "ai.Crixly.gateway"
let onboardingVersionKey = "Crixly.onboardingVersion"
let onboardingSeenKey = "Crixly.onboardingSeen"
let currentOnboardingVersion = 7
let pauseDefaultsKey = "Crixly.pauseEnabled"
let iconAnimationsEnabledKey = "Crixly.iconAnimationsEnabled"
let swabbleEnabledKey = "Crixly.swabbleEnabled"
let swabbleTriggersKey = "Crixly.swabbleTriggers"
let voiceWakeTriggerChimeKey = "Crixly.voiceWakeTriggerChime"
let voiceWakeSendChimeKey = "Crixly.voiceWakeSendChime"
let showDockIconKey = "Crixly.showDockIcon"
let defaultVoiceWakeTriggers = ["Crixly"]
let voiceWakeMaxWords = 32
let voiceWakeMaxWordLength = 64
let voiceWakeMicKey = "Crixly.voiceWakeMicID"
let voiceWakeMicNameKey = "Crixly.voiceWakeMicName"
let voiceWakeLocaleKey = "Crixly.voiceWakeLocaleID"
let voiceWakeAdditionalLocalesKey = "Crixly.voiceWakeAdditionalLocaleIDs"
let voicePushToTalkEnabledKey = "Crixly.voicePushToTalkEnabled"
let talkEnabledKey = "Crixly.talkEnabled"
let iconOverrideKey = "Crixly.iconOverride"
let connectionModeKey = "Crixly.connectionMode"
let remoteTargetKey = "Crixly.remoteTarget"
let remoteIdentityKey = "Crixly.remoteIdentity"
let remoteProjectRootKey = "Crixly.remoteProjectRoot"
let remoteCliPathKey = "Crixly.remoteCliPath"
let canvasEnabledKey = "Crixly.canvasEnabled"
let cameraEnabledKey = "Crixly.cameraEnabled"
let systemRunPolicyKey = "Crixly.systemRunPolicy"
let systemRunAllowlistKey = "Crixly.systemRunAllowlist"
let systemRunEnabledKey = "Crixly.systemRunEnabled"
let locationModeKey = "Crixly.locationMode"
let locationPreciseKey = "Crixly.locationPreciseEnabled"
let peekabooBridgeEnabledKey = "Crixly.peekabooBridgeEnabled"
let deepLinkKeyKey = "Crixly.deepLinkKey"
let modelCatalogPathKey = "Crixly.modelCatalogPath"
let modelCatalogReloadKey = "Crixly.modelCatalogReload"
let cliInstallPromptedVersionKey = "Crixly.cliInstallPromptedVersion"
let heartbeatsEnabledKey = "Crixly.heartbeatsEnabled"
let debugPaneEnabledKey = "Crixly.debugPaneEnabled"
let debugFileLogEnabledKey = "Crixly.debug.fileLogEnabled"
let appLogLevelKey = "Crixly.debug.appLogLevel"
let voiceWakeSupported: Bool = ProcessInfo.processInfo.operatingSystemVersion.majorVersion >= 26
