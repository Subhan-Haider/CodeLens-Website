import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'We\'ll Miss You | CodeLens Feedback',
    description: 'Help us improve CodeLens by sharing why you\'re uninstalling. Your feedback is invaluable to our development.',
};

export default function UninstallLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
