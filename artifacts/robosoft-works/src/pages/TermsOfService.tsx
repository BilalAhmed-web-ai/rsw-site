import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";

export default function TermsOfService() {
  return (
    <Layout>
      <section className="pt-28 pb-20 bg-muted/20 border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Legal</p>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Terms of Service</h1>
            <p className="text-muted-foreground">Last updated: January 1, 2025</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground [&_h2]:text-foreground [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-2xl [&_h2]:mt-12 [&_h2]:mb-4 [&_h3]:text-foreground [&_h3]:font-semibold [&_h3]:mt-8 [&_h3]:mb-3 [&_p]:leading-relaxed [&_ul]:space-y-2 [&_li]:leading-relaxed">

            <p>
              Welcome to RoboSoft Works. By accessing our website or engaging our services, you agree to be bound by these Terms of Service ("Terms"). Please read them carefully. If you do not agree with any part of these Terms, you may not use our services.
            </p>

            <h2>1. Services</h2>
            <p>
              RoboSoft Works provides software development, web development, mobile application development, automation, AI integration, UI/UX design, SEO, and related technology consulting services (collectively, "Services"). The specific scope, timeline, and deliverables for any engagement are defined in a separate Statement of Work (SOW) or service agreement executed between the parties.
            </p>

            <h2>2. Client Responsibilities</h2>
            <p>As a client, you agree to:</p>
            <ul>
              <li>Provide accurate, complete, and timely information required for project execution</li>
              <li>Designate a primary point of contact who has authority to make decisions on your behalf</li>
              <li>Review and provide feedback on deliverables within agreed timelines</li>
              <li>Make payments in accordance with the agreed payment schedule</li>
              <li>Not use our services for any unlawful purpose or in violation of any applicable laws</li>
            </ul>

            <h2>3. Payment Terms</h2>
            <p>
              Payment terms, rates, and schedules are outlined in individual project agreements. Unless otherwise stated:
            </p>
            <ul>
              <li>A deposit (typically 30–50% of the project total) is due before work commences</li>
              <li>Milestone payments are due upon completion and approval of each milestone</li>
              <li>Final payment is due upon project delivery</li>
              <li>Invoices are due within 14 days of issuance</li>
              <li>Late payments may incur interest at 1.5% per month</li>
            </ul>

            <h2>4. Intellectual Property</h2>

            <h3>4.1 Client-Owned Work</h3>
            <p>
              Upon receipt of full payment, RoboSoft Works assigns to the client all intellectual property rights in the custom deliverables created specifically for that client under the project agreement, including source code, designs, and documentation.
            </p>

            <h3>4.2 RoboSoft Works Tools & Frameworks</h3>
            <p>
              RoboSoft Works retains ownership of all pre-existing tools, frameworks, libraries, methodologies, and know-how developed independently of the client engagement. The client is granted a non-exclusive licence to use these as embedded within the delivered product.
            </p>

            <h3>4.3 Open Source Components</h3>
            <p>
              Some components of delivered software may incorporate open-source software. Such components are governed by their respective open-source licences. We will disclose any significant open-source usage upon request.
            </p>

            <h2>5. Confidentiality</h2>
            <p>
              Both parties agree to maintain the confidentiality of each other's proprietary information and not to disclose it to third parties without prior written consent, except as required by law. This obligation survives the termination of any agreement between the parties.
            </p>

            <h2>6. Warranties & Representations</h2>
            <p>RoboSoft Works warrants that:</p>
            <ul>
              <li>Services will be performed in a professional and workmanlike manner</li>
              <li>Deliverables will conform to the agreed specifications at the time of delivery</li>
              <li>We have the right to provide the services and grant the licences described herein</li>
            </ul>
            <p>
              We provide a 30-day warranty period after final delivery during which we will fix any bugs or defects in our deliverables at no additional cost, provided they arise from our work and not from client modifications.
            </p>

            <h2>7. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by applicable law, RoboSoft Works shall not be liable for any indirect, incidental, special, consequential, or punitive damages — including loss of profits, data, or goodwill — arising out of or related to the use of our services, even if we have been advised of the possibility of such damages.
            </p>
            <p>
              Our total cumulative liability for any claims under these Terms shall not exceed the total fees paid by you to RoboSoft Works in the three (3) months preceding the event giving rise to the claim.
            </p>

            <h2>8. Project Cancellation</h2>
            <p>
              Either party may terminate a project with 14 days' written notice. Upon termination:
            </p>
            <ul>
              <li>You are responsible for payment for all work completed up to the termination date</li>
              <li>Deposits are non-refundable unless otherwise agreed</li>
              <li>RoboSoft Works will deliver all completed work to you upon receipt of final payment</li>
            </ul>

            <h2>9. Revisions & Change Requests</h2>
            <p>
              Changes to the agreed project scope are handled through a formal change request process. Each change request will be assessed for impact on timeline and cost. Work on changes begins only after written approval from both parties. We cannot guarantee that out-of-scope requests can be accommodated within the original timeline or budget.
            </p>

            <h2>10. Governing Law</h2>
            <p>
              These Terms are governed by and construed in accordance with the laws of Pakistan. Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts of Islamabad, Pakistan.
            </p>

            <h2>11. Changes to These Terms</h2>
            <p>
              We reserve the right to update these Terms at any time. We will notify existing clients of material changes. Continued use of our services after such changes constitutes acceptance of the updated Terms.
            </p>

            <h2>12. Contact Us</h2>
            <p>If you have any questions about these Terms, please contact us:</p>
            <ul>
              <li><strong>Email:</strong> <a href="mailto:robosoftworks.iot@gmail.com" className="text-primary hover:underline">robosoftworks.iot@gmail.com</a></li>
              <li><strong>Phone:</strong> +92 339 000 1381</li>
              <li><strong>Address:</strong> Office No. 04, Galaxy Arcade, G-11 Markaz, Islamabad, Pakistan</li>
            </ul>

          </div>
        </div>
      </section>
    </Layout>
  );
}
