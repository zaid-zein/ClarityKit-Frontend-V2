import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { createCookie } from '@/actions/cookies';
import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from '@/components/ui/input-otp';
import { toast } from '@/components/ui/use-toast';
import { useVerifyAccount } from '@/providers/verify-account-provider';
import * as authService from '@/services/auth-service';

const FormSchema = z.object({
  otp: z.string().min(6, {
    message: 'Your one-time password must be 6 characters.',
  }),
});

interface VerifyOTPFormProps {
  variant: string;
}

export function VerifyOTPForm({ variant }: VerifyOTPFormProps) {
  const { email, updateVerifyAccountInfo, password } = useVerifyAccount();
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      otp: '',
    },
  });

  const { isSubmitting } = form.formState;
  const showResendButton = !!email && !!password;

  async function onSubmit(values: z.infer<typeof FormSchema>) {
    const otpResults = await authService.verifyOtp(email!, +values.otp);

    if (otpResults.success) {
      if (variant === 'forget-password') {
        toast({
          title: 'Account verified successful',
          description: 'You will promoted to change your password.',
        });

        updateVerifyAccountInfo({ token: otpResults.token, otp: +values.otp });
        return;
      }

      if (variant === 'login' || variant === 'register') {
        toast({
          title: 'Account verified successful',
          description: 'You will be logged into your account.',
        });

        createCookie(otpResults.token, '/preprocessing');
        return;
      }
    }

    toast({
      title: 'Something went wrong!',
      description: otpResults.message,
      variant: 'destructive',
    });
  }

  const resendHandler = async () => {
    const results = await authService.resendVerifyOtp(email!, password!);

    if (results.success) {
      toast({
        title: 'OTP resent successfully',
        description: results.message,
      });

      return;
    }

    toast({
      title: 'Something went wrong!',
      description: results.message,
      variant: 'destructive',
    });
  };

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle className="text-2xl">Verify your email</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="otp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>One-Time Password</FormLabel>
                  <FormControl>
                    <InputOTP maxLength={6} {...field}>
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                      </InputOTPGroup>
                      <InputOTPSeparator className="hidden xs:block" />
                      <InputOTPGroup>
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>
                  <FormDescription>Please enter the one-time password sent to your email.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Icons.loader className="mr-2 size-4 animate-spin" />} Submit
            </Button>
          </form>
        </Form>

        {showResendButton && (
          <Button variant="link" onClick={resendHandler} className="px-0">
            Resend OTP
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
