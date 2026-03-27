import CoreLocation
import Foundation
import CrixlyKit
import UIKit

typealias CrixlyCameraSnapResult = (format: String, base64: String, width: Int, height: Int)
typealias CrixlyCameraClipResult = (format: String, base64: String, durationMs: Int, hasAudio: Bool)

protocol CameraServicing: Sendable {
    func listDevices() async -> [CameraController.CameraDeviceInfo]
    func snap(params: CrixlyCameraSnapParams) async throws -> CrixlyCameraSnapResult
    func clip(params: CrixlyCameraClipParams) async throws -> CrixlyCameraClipResult
}

protocol ScreenRecordingServicing: Sendable {
    func record(
        screenIndex: Int?,
        durationMs: Int?,
        fps: Double?,
        includeAudio: Bool?,
        outPath: String?) async throws -> String
}

@MainActor
protocol LocationServicing: Sendable {
    func authorizationStatus() -> CLAuthorizationStatus
    func accuracyAuthorization() -> CLAccuracyAuthorization
    func ensureAuthorization(mode: CrixlyLocationMode) async -> CLAuthorizationStatus
    func currentLocation(
        params: CrixlyLocationGetParams,
        desiredAccuracy: CrixlyLocationAccuracy,
        maxAgeMs: Int?,
        timeoutMs: Int?) async throws -> CLLocation
    func startLocationUpdates(
        desiredAccuracy: CrixlyLocationAccuracy,
        significantChangesOnly: Bool) -> AsyncStream<CLLocation>
    func stopLocationUpdates()
    func startMonitoringSignificantLocationChanges(onUpdate: @escaping @Sendable (CLLocation) -> Void)
    func stopMonitoringSignificantLocationChanges()
}

@MainActor
protocol DeviceStatusServicing: Sendable {
    func status() async throws -> CrixlyDeviceStatusPayload
    func info() -> CrixlyDeviceInfoPayload
}

protocol PhotosServicing: Sendable {
    func latest(params: CrixlyPhotosLatestParams) async throws -> CrixlyPhotosLatestPayload
}

protocol ContactsServicing: Sendable {
    func search(params: CrixlyContactsSearchParams) async throws -> CrixlyContactsSearchPayload
    func add(params: CrixlyContactsAddParams) async throws -> CrixlyContactsAddPayload
}

protocol CalendarServicing: Sendable {
    func events(params: CrixlyCalendarEventsParams) async throws -> CrixlyCalendarEventsPayload
    func add(params: CrixlyCalendarAddParams) async throws -> CrixlyCalendarAddPayload
}

protocol RemindersServicing: Sendable {
    func list(params: CrixlyRemindersListParams) async throws -> CrixlyRemindersListPayload
    func add(params: CrixlyRemindersAddParams) async throws -> CrixlyRemindersAddPayload
}

protocol MotionServicing: Sendable {
    func activities(params: CrixlyMotionActivityParams) async throws -> CrixlyMotionActivityPayload
    func pedometer(params: CrixlyPedometerParams) async throws -> CrixlyPedometerPayload
}

struct WatchMessagingStatus: Sendable, Equatable {
    var supported: Bool
    var paired: Bool
    var appInstalled: Bool
    var reachable: Bool
    var activationState: String
}

struct WatchQuickReplyEvent: Sendable, Equatable {
    var replyId: String
    var promptId: String
    var actionId: String
    var actionLabel: String?
    var sessionKey: String?
    var note: String?
    var sentAtMs: Int?
    var transport: String
}

struct WatchNotificationSendResult: Sendable, Equatable {
    var deliveredImmediately: Bool
    var queuedForDelivery: Bool
    var transport: String
}

protocol WatchMessagingServicing: AnyObject, Sendable {
    func status() async -> WatchMessagingStatus
    func setReplyHandler(_ handler: (@Sendable (WatchQuickReplyEvent) -> Void)?)
    func sendNotification(
        id: String,
        params: CrixlyWatchNotifyParams) async throws -> WatchNotificationSendResult
}

extension CameraController: CameraServicing {}
extension ScreenRecordService: ScreenRecordingServicing {}
extension LocationService: LocationServicing {}
