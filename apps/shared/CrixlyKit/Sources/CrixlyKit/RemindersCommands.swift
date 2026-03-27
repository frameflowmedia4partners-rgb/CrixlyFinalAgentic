import Foundation

public enum CrixlyRemindersCommand: String, Codable, Sendable {
    case list = "reminders.list"
    case add = "reminders.add"
}

public enum CrixlyReminderStatusFilter: String, Codable, Sendable {
    case incomplete
    case completed
    case all
}

public struct CrixlyRemindersListParams: Codable, Sendable, Equatable {
    public var status: CrixlyReminderStatusFilter?
    public var limit: Int?

    public init(status: CrixlyReminderStatusFilter? = nil, limit: Int? = nil) {
        self.status = status
        self.limit = limit
    }
}

public struct CrixlyRemindersAddParams: Codable, Sendable, Equatable {
    public var title: String
    public var dueISO: String?
    public var notes: String?
    public var listId: String?
    public var listName: String?

    public init(
        title: String,
        dueISO: String? = nil,
        notes: String? = nil,
        listId: String? = nil,
        listName: String? = nil)
    {
        self.title = title
        self.dueISO = dueISO
        self.notes = notes
        self.listId = listId
        self.listName = listName
    }
}

public struct CrixlyReminderPayload: Codable, Sendable, Equatable {
    public var identifier: String
    public var title: String
    public var dueISO: String?
    public var completed: Bool
    public var listName: String?

    public init(
        identifier: String,
        title: String,
        dueISO: String? = nil,
        completed: Bool,
        listName: String? = nil)
    {
        self.identifier = identifier
        self.title = title
        self.dueISO = dueISO
        self.completed = completed
        self.listName = listName
    }
}

public struct CrixlyRemindersListPayload: Codable, Sendable, Equatable {
    public var reminders: [CrixlyReminderPayload]

    public init(reminders: [CrixlyReminderPayload]) {
        self.reminders = reminders
    }
}

public struct CrixlyRemindersAddPayload: Codable, Sendable, Equatable {
    public var reminder: CrixlyReminderPayload

    public init(reminder: CrixlyReminderPayload) {
        self.reminder = reminder
    }
}
