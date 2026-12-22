import LegalLayout from '@/components/LegalLayout';

export default function TermsPage() {
    return (
        <LegalLayout page="terms" lastUpdated="January 23, 2026">
            <section>
                <h2><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-700">01</span>Acceptance of Terms</h2>
                <p>
                    By accessing CodeLens (&quot;the Platform&quot;), you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you must immediately terminate use of the service. These terms constitute a legally binding agreement between you and CodeLens Security.
                </p>
            </section>

            <section>
                <h2><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-700">02</span>Analytical Purpose</h2>
                <p>
                    CodeLens is an educational and diagnostic tool designed to provide security insights into browser extensions. The &quot;Safety Score&quot; and &quot;Risk Analysis&quot; are heuristic automated assessments and do not constitute absolute proof of safety or malice.
                </p>
                <div className="mt-5 rounded-r-xl border-l-4 border-blue-500 bg-blue-50 p-5 leading-7 text-blue-950">
                    Disclaimer: Always cross-reference CodeLens automated results with manual code inspection for critical security decisions.
                </div>
            </section>

            <section>
                <h2><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-700">03</span>Educational Use Disclaimer</h2>
                <p>
                    The source code analysis provided is for educational and security-research purposes only. You may not use this tool to facilitate unauthorized access or malicious activity.
                </p>
            </section>

            <section>
                <h2><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-700">04</span>Intellectual Property</h2>
                <p>
                    CodeLens respects the IP of extension developers. We do not host extension binaries for redistribution. Our analyzer fetches publicly available packages, performs transient analysis, and generates a security report metadata.
                </p>
            </section>

            <section>
                <h2><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-700">05</span>Limitation of Liability</h2>
                <p>
                    CodeLens Security shall not be held liable for any data loss, browser instability, or security breaches resulting from the use of extensions analyzed on this platform.
                </p>
            </section>
        </LegalLayout>
    );
}
