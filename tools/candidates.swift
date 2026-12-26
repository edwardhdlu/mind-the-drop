// Export the full source pools before the game applies its selected IDs.
import Foundation
import JavaScriptCore

let context = JSContext()!
context.exceptionHandler = { _, error in
    print(error!)
    exit(1)
}
let html = try String(contentsOfFile: "dist/index.html", encoding: .utf8)
for file in ["topics", "nature", "discovery", "food-science", "entertainment", "sports"] {
    context.evaluateScript(try String(contentsOfFile: "dist/\(file).js", encoding: .utf8))
}
let start = html.range(of: "const data=")!.lowerBound
let end = html.range(of: "const tvLinks=")!.lowerBound
context.evaluateScript(String(html[start..<end]))
print(context.evaluateScript("JSON.stringify(Object.assign(data,extraTopics,entertainmentTopics,sportsTopics))")!)
