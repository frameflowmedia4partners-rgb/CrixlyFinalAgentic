// swift-tools-version: 6.2

import PackageDescription

let package = Package(
    name: "CrixlyKit",
    platforms: [
        .iOS(.v18),
        .macOS(.v15),
    ],
    products: [
        .library(name: "CrixlyProtocol", targets: ["CrixlyProtocol"]),
        .library(name: "CrixlyKit", targets: ["CrixlyKit"]),
        .library(name: "CrixlyChatUI", targets: ["CrixlyChatUI"]),
    ],
    dependencies: [
        .package(url: "https://github.com/steipete/ElevenLabsKit", exact: "0.1.0"),
        .package(url: "https://github.com/gonzalezreal/textual", exact: "0.3.1"),
    ],
    targets: [
        .target(
            name: "CrixlyProtocol",
            path: "Sources/CrixlyProtocol",
            swiftSettings: [
                .enableUpcomingFeature("StrictConcurrency"),
            ]),
        .target(
            name: "CrixlyKit",
            dependencies: [
                "CrixlyProtocol",
                .product(name: "ElevenLabsKit", package: "ElevenLabsKit"),
            ],
            path: "Sources/CrixlyKit",
            resources: [
                .process("Resources"),
            ],
            swiftSettings: [
                .enableUpcomingFeature("StrictConcurrency"),
            ]),
        .target(
            name: "CrixlyChatUI",
            dependencies: [
                "CrixlyKit",
                .product(
                    name: "Textual",
                    package: "textual",
                    condition: .when(platforms: [.macOS, .iOS])),
            ],
            path: "Sources/CrixlyChatUI",
            swiftSettings: [
                .enableUpcomingFeature("StrictConcurrency"),
            ]),
        .testTarget(
            name: "CrixlyKitTests",
            dependencies: ["CrixlyKit", "CrixlyChatUI"],
            path: "Tests/CrixlyKitTests",
            swiftSettings: [
                .enableUpcomingFeature("StrictConcurrency"),
                .enableExperimentalFeature("SwiftTesting"),
            ]),
    ])
