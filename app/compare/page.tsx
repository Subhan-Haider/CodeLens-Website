import CompareExtensions from '@/components/CompareExtensions';
import Footer from '@/components/Footer';

export default function ComparePage() {
    return (
        <>
            <main className="min-h-svh bg-linear-to-b from-blue-50 via-slate-50 to-white px-4 pt-28 pb-20 sm:px-8">
                <CompareExtensions />
            </main>
            <Footer />
        </>
    );
}
