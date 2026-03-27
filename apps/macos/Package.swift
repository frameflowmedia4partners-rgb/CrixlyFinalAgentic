// Package manifest for the Crixly macOS companion (menu bar app + IPC library).

import PackageDescription

let package = Package(
    name: "Crixly",
    platforms: [.macOS(.v14)],
    products: [
        .library(name: "CrixlyIPC", targets: ["CrixlyIPC"]),
        .library(name: "CrixlyDiscovery", targets: ["CrixlyDiscovery"]),
        .executable(name: "Crixly", targets: ["Crixly"]),
        .executable(name: "crixly-mac", targets: ["CrixlyMacCLI"]),
    ],
    dependencies: [
        .package(path: "../shared/CrixlyKit"),
    ],
    targets: [
        .target(
            name: "CrixlyProtocol",
            path: "Sources/CrixlyProtocol"
        ),
        .target(
            name: "CrixlyIPC",
            dependencies: ["CrixlyProtocol"],
            path: "Sources/CrixlyIPC"
        ),
        .target(
            name: "CrixlyDiscovery",
            dependencies: [
                "CrixlyProtocol",
                .product(name: "CrixlyKit", package: "CrixlyKit"),
            ],
            path: "Sources/CrixlyDiscovery"
        ),
        .target(
            name: "Crixly",
            dependencies: [
                "CrixlyIPC",
                "CrixlyDiscovery",
                .product(name: "CrixlyKit", package: "CrixlyKit"),
                .product(name: "CrixlyChatUI", package: "CrixlyKit"),
                .product(name: "CrixlyProtocol", package: "CrixlyKit"),
            ],
            path: "Sources/Crixly",
            resources: [.copy("Resources/Crixly.icns")]
        ),
        .target(
            name: "CrixlyMacCLI",
            dependencies: [
                "CrixlyDiscovery",
                "CrixlyProtocol",
                .product(name: "CrixlyKit", package: "CrixlyKit"),
                .product(name: "CrixlyProtocol", package: "CrixlyKit"),
            ],
            path: "Sources/CrixlyMacCLI"
        ),
        .testTarget(
            name: "CrixlyIPCTests",
            dependencies: [
                "CrixlyIPC",
                "Crixly",
                "CrixlyDiscovery",
                "CrixlyProtocol",
            ],
            path: "Tests/CrixlyIPCTests"
        ),
    ]
)
