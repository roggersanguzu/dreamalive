import { ImageResponse } from "next/og";
export const alt = "Dream Alive Network | A world of opportunity";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", background: "#071b39", color: "#fafbf7", padding: 70, display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "sans-serif" }}><div style={{ fontSize: 35, display: "flex", color: "#dfbb50" }}>✳ dream alive network</div><div style={{ display: "flex", flexDirection: "column", fontSize: 76, letterSpacing: -3, lineHeight: 1.15 }}><span>Your dreams deserve</span><span style={{ color: "#dfbb50" }}>a world of possibility.</span></div><div style={{ display: "flex", fontSize: 22 }}>Scholarships · Jobs · Fellowships · Opportunities</div></div>, size);
}
