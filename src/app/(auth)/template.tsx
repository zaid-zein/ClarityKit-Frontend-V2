import Image from 'next/image';

import AuthLayout from '@/components/auth-layout';
import { SiteHeader } from '@/components/site-header';

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <AuthLayout>
      <SiteHeader />
      <section className="container">
        <Image
          className="mx-auto mb-2"
          src="/logo-dark.png"
          width={384}
          height={108}
          alt="caesar families association"
        />
        {children}
      </section>
    </AuthLayout>
  );
}
