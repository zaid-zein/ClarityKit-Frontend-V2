import AuthLayout from '@/components/auth-layout';
import { SiteHeader } from '@/components/site-header';

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <AuthLayout>
      <SiteHeader />
      {children}
    </AuthLayout>
  );
}
