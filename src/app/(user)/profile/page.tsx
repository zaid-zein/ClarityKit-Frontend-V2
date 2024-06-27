import { DeleteAccountForm } from '@/components/delete-account-form';
import { ProfileInfo } from '@/components/profile-info';
import { Separator } from '@/components/ui/separator';
import { UpdatePasswordForm } from '@/components/update-password-form';

export default function Home() {
  return (
    <section className="container">
      <ProfileInfo />
      <div className="md:flex md:justify-between md:gap-8 md:*:flex-1">
        <UpdatePasswordForm />
        <Separator className="block md:hidden" />
        <DeleteAccountForm />
      </div>
    </section>
  );
}
