import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO title",
  description: "SEO description for the About page",
  keywords: ["about", "company", "information"],
};

export default function AboutPage() {
  return (
    <main className="flex flex-col items-center p-24">
      <h1 className="text-lg">About Us</h1>
      <p className="text-7xl"> We are a company dedicated to providing the best services.</p>
    </main>
  );
}