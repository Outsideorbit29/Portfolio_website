import { pageMetadata } from "@/lib/metadata";
import ProjectsContent from "./ProjectsContent";

export const metadata = pageMetadata({
  title: "Projects",
  description: "Explore the technical projects of Anish Kumar Gupta, including a fraud detection platform, a self-driving perception stack, Wind Forecast Desk, Alex, Hardwon, BullAI, CartShare, Trading Hand and Dhruv Tara.",
  keywords: ["Anish Kumar Gupta Projects", "Fraud Detection Platform", "Autonomous Driving Perception", "Trading Hand Project", "Dhruv Tara AI", "Anish Kumar Gupta Portfolio Projects", "Wind Forecast Desk", "Alex AI Assistant", "Hardwon", "BullAI", "CartShare"],
  path: "/projects",
});

export default function Projects() {
  return <ProjectsContent />;
}
