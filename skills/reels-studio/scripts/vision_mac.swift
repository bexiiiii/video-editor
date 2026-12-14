// Local Apple Vision helper (no network, no paid API).
//   swift vision.swift faces <dir-of-png>            → JSON lines {file, faces:[[x,y,w,h]]} in top-left pixel coords
//   swift vision.swift matte <dir-of-png> <out-dir>  → grayscale person-segmentation masks (same size, PNG)
import Foundation
import Vision
import CoreImage
import AppKit

let args = CommandLine.arguments
guard args.count >= 3 else { print("usage: vision.swift faces|matte <dir> [out]"); exit(2) }
let mode = args[1]
let dir = URL(fileURLWithPath: args[2])
let files = try FileManager.default.contentsOfDirectory(at: dir, includingPropertiesForKeys: nil)
    .filter { $0.pathExtension.lowercased() == "png" }.sorted { $0.lastPathComponent < $1.lastPathComponent }
let ctx = CIContext()

for f in files {
    guard let ci = CIImage(contentsOf: f) else { continue }
    let W = ci.extent.width, H = ci.extent.height
    let handler = VNImageRequestHandler(ciImage: ci, options: [:])
    if mode == "faces" {
        let req = VNDetectFaceLandmarksRequest()
        try? handler.perform([req])
        var out: [[Int]] = []
        for o in req.results ?? [] {
            let b = o.boundingBox
            var eyeY = -1
            if let lm = o.landmarks, let le = lm.leftEye {
                let pts = le.normalizedPoints
                let my = pts.map { $0.y }.reduce(0, +) / CGFloat(max(pts.count, 1))
                eyeY = Int((1 - (b.minY + my * b.height)) * H)
            }
            out.append([Int(b.minX * W), Int((1 - b.maxY) * H), Int(b.width * W), Int(b.height * H), eyeY])
        }
        let data = try JSONSerialization.data(withJSONObject: ["file": f.lastPathComponent, "faces": out])
        print(String(data: data, encoding: .utf8)!)
    } else {
        let req = VNGeneratePersonSegmentationRequest()
        req.qualityLevel = .accurate
        req.outputPixelFormat = kCVPixelFormatType_OneComponent8
        try? handler.perform([req])
        guard let pb = req.results?.first?.pixelBuffer else { continue }
        var m = CIImage(cvPixelBuffer: pb)
        m = m.transformed(by: CGAffineTransform(scaleX: W / m.extent.width, y: H / m.extent.height))
        let outURL = URL(fileURLWithPath: args[3]).appendingPathComponent(f.lastPathComponent)
        if let cg = ctx.createCGImage(m, from: CGRect(x: 0, y: 0, width: W, height: H)) {
            let rep = NSBitmapImageRep(cgImage: cg)
            try rep.representation(using: .png, properties: [:])!.write(to: outURL)
        }
    }
}
