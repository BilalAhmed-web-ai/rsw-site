import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";

export default function PrivacyPolicy() {
  return (
    <Layout>
      <section className="pt-28 pb-20 bg-muted/20 border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Legal</p>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Privacy Policy</h1>
            <p className="text-muted-foreground">Last updated: January 1, 2025</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground [&_h2]:text-foreground [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-2xl [&_h2]:mt-12 [&_h2]:mb-4 [&_h3]:text-foreground [&_h3]:font-semibold [&_h3]:mt-8 [&_h3]:mb-3 [&_p]:leading-relaxed [&_ul]:space-y-2 [&_li]:leading-relaxed">

            <p>
              RoboSoft Works ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or engage our services.
            </p>

            <h2>1. Information We Collect</h2>

            <h3>1.1 Information You Provide</h3>
            <p>We collect information you voluntarily provide when you:</p>
            <ul>
              <li>Fill out our contact or quote request forms (name, email, company, phone, project details)</li>
              <li>Subscribe to our newsletter or updates</li>
              <li>Communicate with us by email, phone, or other channels</li>
              <li>Enter into a service agreement with us</li>
            </ul>

            <h3>1.2 Automatically Collected Information</h3>
            <p>When you visit our website, we may automatically collect:</p>
            <ul>
              <li>Log data (IP address, browser type, pages visited, time and date of visit)</li>
              <li>Device information (hardware model, operating system)</li>
              <li>Usage data (how you interact with our website)</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>

            <h2>2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Respond to your inquiries and provide the services you request</li>
              <li>Send you project proposals, updates, and invoices</li>
              <li>Improve our website, services, and customer experience</li>
              <li>Send marketing communications (you may opt out at any time)</li>
              <li>Comply with legal obligations</li>
              <li>Prevent fraudulent activity and protect our rights</li>
            </ul>

            <h2>3. Cookies & Tracking Technologies</h2>
            <p>
              We use cookies and similar technologies to enhance your experience on our website. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, some portions of our website may not function properly.
            </p>
            <p>Types of cookies we use:</p>
            <ul>
              <li><strong>Essential cookies:</strong> Required for the website to function properly</li>
              <li><strong>Analytics cookies:</strong> Help us understand how visitors interact with our site</li>
              <li><strong>Preference cookies:</strong> Remember your settings (such as theme preference)</li>
            </ul>

            <h2>4. Sharing Your Information</h2>
            <p>We do not sell, trade, or rent your personal information to third parties. We may share your information with:</p>
            <ul>
              <li>Service providers who assist us in operating our website and conducting our business (e.g., hosting, analytics, email)</li>
              <li>Professional advisors such as lawyers and accountants</li>
              <li>Law enforcement or government authorities when required by law</li>
              <li>A buyer or successor in the event of a merger, acquisition, or sale of assets</li>
            </ul>
            <p>All third-party service providers are contractually obligated to handle your data securely and only for the purposes we specify.</p>

            <h2>5. Data Security</h2>
            <p>
              We implement industry-standard security measures including encryption, secure servers, and access controls to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure. We cannot guarantee absolute security but are committed to making our best effort to protect your information.
            </p>

            <h2>6. Data Retention</h2>
            <p>
              We retain your personal data only for as long as necessary to fulfil the purposes outlined in this Privacy Policy, or as required by applicable laws and regulations. When data is no longer needed, we securely delete or anonymise it.
            </p>

            <h2>7. Your Rights</h2>
            <p>Depending on your location, you may have the following rights regarding your personal data:</p>
            <ul>
              <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
              <li><strong>Rectification:</strong> Request that we correct inaccurate or incomplete data</li>
              <li><strong>Erasure:</strong> Request that we delete your personal data</li>
              <li><strong>Restriction:</strong> Request that we limit how we process your data</li>
              <li><strong>Portability:</strong> Request a machine-readable copy of your data</li>
              <li><strong>Objection:</strong> Object to certain types of processing</li>
            </ul>
            <p>To exercise any of these rights, please contact us at <a href="mailto:robosoftworks.iot@gmail.com" className="text-primary hover:underline">robosoftworks.iot@gmail.com</a>.</p>

            <h2>8. Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for the privacy practices of those sites and encourage you to review their privacy policies before providing any personal information.
            </p>

            <h2>9. Children's Privacy</h2>
            <p>
              Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have inadvertently collected personal information from a child, we will delete it promptly.
            </p>

            <h2>10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on this page with an updated "Last updated" date. We encourage you to review this policy periodically.
            </p>

            <h2>11. Contact Us</h2>
            <p>If you have questions or concerns about this Privacy Policy, please contact us:</p>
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
