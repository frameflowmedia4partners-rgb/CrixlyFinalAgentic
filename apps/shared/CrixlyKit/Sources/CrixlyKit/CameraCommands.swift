import Foundation

public enum CrixlyCameraCommand: String, Codable, Sendable {
    case list = "camera.list"
    case snap = "camera.snap"
    case clip = "camera.clip"
}

public enum CrixlyCameraFacing: String, Codable, Sendable {
    case back
    case front
}

public enum CrixlyCameraImageFormat: String, Codable, Sendable {
    case jpg
    case jpeg
}

public enum CrixlyCameraVideoFormat: String, Codable, Sendable {
    case mp4
}

public struct CrixlyCameraSnapParams: Codable, Sendable, Equatable {
    public var facing: CrixlyCameraFacing?
    public var maxWidth: Int?
    public var quality: Double?
    public var format: CrixlyCameraImageFormat?
    public var deviceId: String?
    public var delayMs: Int?

    public init(
        facing: CrixlyCameraFacing? = nil,
        maxWidth: Int? = nil,
        quality: Double? = nil,
        format: CrixlyCameraImageFormat? = nil,
        deviceId: String? = nil,
        delayMs: Int? = nil)
    {
        self.facing = facing
        self.maxWidth = maxWidth
        self.quality = quality
        self.format = format
        self.deviceId = deviceId
        self.delayMs = delayMs
    }
}

public struct CrixlyCameraClipParams: Codable, Sendable, Equatable {
    public var facing: CrixlyCameraFacing?
    public var durationMs: Int?
    public var includeAudio: Bool?
    public var format: CrixlyCameraVideoFormat?
    public var deviceId: String?

    public init(
        facing: CrixlyCameraFacing? = nil,
        durationMs: Int? = nil,
        includeAudio: Bool? = nil,
        format: CrixlyCameraVideoFormat? = nil,
        deviceId: String? = nil)
    {
        self.facing = facing
        self.durationMs = durationMs
        self.includeAudio = includeAudio
        self.format = format
        self.deviceId = deviceId
    }
}
