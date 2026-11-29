import Foundation
import Vision
import CoreImage

let args = CommandLine.arguments
let input = CIImage(contentsOf: URL(fileURLWithPath: args[1]))!
let handler = VNImageRequestHandler(ciImage: input)
let request = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([request])
guard let result = request.results?.first else { fatalError("no subjects") }
let context = CIContext()
print("instances:", Array(result.allInstances))
for i in result.allInstances {
    let buffer = try result.generateMaskedImage(ofInstances: [i], from: handler, croppedToInstancesExtent: false)
    let image = CIImage(cvPixelBuffer: buffer)
    try context.writePNGRepresentation(of: image, to: URL(fileURLWithPath: "\(args[2])/subject\(i).png"), format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
}
