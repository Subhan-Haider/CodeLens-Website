import LegalLayout from '@/components/LegalLayout';

export default function PrivacyPage() {
    return (
        <LegalLayout page="privacy" lastUpdated="January 23, 2026">
            <section>
                <h2><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-700">01</span>Data Minimization</h2>
                <p>
                    At CodeLens, we prioritize your privacy. We do not require account registration for basic analysis. We do not track individual browsing history or personal identity beyond necessary technical logs required to prevent service abuse.
                </p>
            </section>

            <section>
                <h2><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-700">02</span>Extension Source Code</h2>
                <p>
                    When you analyze an extension, the source code is processed in a transient memory buffer. CodeLens does not store extension source code permanently in our databases. Analysis reports (metadata, risk scores, and findings) are cached to optimize service performance.
                </p>
            </section>

            <section>
                <h2><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-700">03</span>Tracking & Cookies</h2>
                <p>
                    This site uses minimal functional cookies to maintain state during analysis. We do not use cross-site tracking pixels or sell your data to third-party advertisers.
                </p>
            </section>

            <section>
                <h2><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-700">04</span>Reporting Malice</h2>
                <p>
                    If our automated systems flag an extension as &quot;High Risk&quot;, this information is shared with the community to prevent widespread security incidents. No user-identifiable information is attached to these public risk reports.
                </p>
            </section>

            <section>
                <h2><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-700">05</span>Your Rights</h2>
                <p>
                    You have the right to request the deletion of any cached analysis reports associated with your extensions. Contact us through the <a href="https://support.subhanh.com/">support page</a>.
                </p>
            </section>
        </LegalLayout>
    );
}
