import { ContactSection } from "@/app/components/ContactSection";
import { contact } from "@/app/data/contact";

export default function ContactPage() {
  return (
    <section className="mx-auto w-full max-w-3xl flex-1 px-6 py-24">
      <h1 className="mb-10 text-2xl font-semibold tracking-tight">Contact</h1>
      <ContactSection contact={contact} />
    </section>
  );
}
