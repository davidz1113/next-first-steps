import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing Page",
  description: "SEO description for the Pricing page",
  keywords: ["pricing", "plans", "cost"],
};

export default function PricingPage() {
  return (
    <div>
      <h1>Pricing</h1>
      <p>Check out our competitive pricing plans!</p>
    </div>
  );
}
