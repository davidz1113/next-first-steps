import { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO title",
  description: "SEO description for the Contact page",
  keywords: ["contact", "support", "inquiries"],
};

export default function ContactPage() {
  return (
    <div>
      <h1>Contact Us</h1>
      <p>If you have any questions, feel free to reach out!</p>
    </div>
  );
}
