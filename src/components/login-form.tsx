'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { createCookie } from '@/actions/cookies';
import { Icons } from '@/components/icons';
import { Link } from '@/components/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { useVerifyAccount } from '@/providers/verify-account-provider';
import * as authService from '@/services/auth-service';

const formSchema = z.object({
  email: z.string().email({
    message: 'Invalid email address.',
  }),
  password: z.string().min(1, {
    message: 'Password must not be empty.',
  }),
});

type FormValues = z.infer<typeof formSchema>;

export function LoginForm() {
  const { updateVerifyAccountInfo } = useVerifyAccount();
  const { toast } = useToast();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(values: FormValues) {
    const results = await authService.login(values.email, values.password);

    if (results.success) {
      toast({
        title: 'Login Successful!',
        description: 'You have logged into your account. Enjoy your experience with us.',
      });

      createCookie(results.token, '/preprocessing');
      return;
    }

    if (results.status === 'pending') {
      const results = await authService.resendVerifyOtp(values.email, values.password);

      if (results.success) {
        toast({
          title: 'OTP Sent Successfully',
          description: results.message,
        });

        updateVerifyAccountInfo({ email: values.email, password: values.password });

        return;
      }

      toast({
        title: 'Something went wrong!',
        description: results.message,
        variant: 'destructive',
      });

      return;
    }

    toast({
      title: 'Something went wrong!',
      description: results.message,
      variant: 'destructive',
    });
  }

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle className="text-2xl">Login</CardTitle>
        <CardDescription>Enter your email below to login to your account</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="username@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center">
                    <FormLabel>Password</FormLabel>
                    <Link href="/forget-password/" className="ml-auto inline-block text-sm underline">
                      Forgot your password?
                    </Link>
                  </div>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Icons.loader className="mr-2 size-4 animate-spin" />} Login
            </Button>
          </form>
        </Form>
        <div className="mt-4 text-center text-sm">
          Don&apos;t have an account?{' '}
          <Link href="/register/" className="underline">
            Register
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
