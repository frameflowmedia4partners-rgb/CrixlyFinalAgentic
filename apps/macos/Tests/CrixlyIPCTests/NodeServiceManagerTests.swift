import Foundation
import Testing
@testable import Crixly

@Suite(.serialized) struct NodeServiceManagerTests {
    @Test func `builds node service commands with current CLI shape`() throws {
        let tmp = try makeTempDirForTests()
        CommandResolver.setProjectRoot(tmp.path)

        let CrixlyPath = tmp.appendingPathComponent("node_modules/.bin/Crixly")
        try makeExecutableForTests(at: CrixlyPath)

        let start = NodeServiceManager._testServiceCommand(["start"])
        #expect(start == [CrixlyPath.path, "node", "start", "--json"])

        let stop = NodeServiceManager._testServiceCommand(["stop"])
        #expect(stop == [CrixlyPath.path, "node", "stop", "--json"])
    }
}
