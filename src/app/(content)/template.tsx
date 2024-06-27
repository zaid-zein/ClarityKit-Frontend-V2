import AuthLayout from '@/components/auth-layout';
import { SiteHeader } from '@/components/site-header';

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <AuthLayout>
      <SiteHeader />
      <article className="container prose prose-sm prose-invert max-w-6xl sm:prose-base lg:prose-lg xl:prose-xl">
        {children}
      </article>
    </AuthLayout>
  );
}
