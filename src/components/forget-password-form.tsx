import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { useVerifyAccount } from '@/providers/verify-account-provider';
import * as userService from '@/services/user-service';

const formSchema = z.object({
  email: z.string().email({
    message: 'Invalid email address.',
  }),
});

type FormValues = z.infer<typeof formSchema>;

export function ForgetPassword() {
  const { toast } = useToast();
  const { updateVerifyAccountInfo } = useVerifyAccount();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(values: FormValues) {
    const results = await userService.forgetPassword(values.email);

    if (results.success) {
      updateVerifyAccountInfo?.({ email: values.email });
      toast({
        title: 'OTP Sent Successfully',
        description: results.message,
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
        <CardTitle className="text-2xl">Forget your password</CardTitle>
        <CardDescription>
          Enter your user account's verified email address and we will send you a verify code.
        </CardDescription>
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
                    <Input placeholder="Enter your email address" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Icons.loader className="mr-2 size-4 animate-spin" />} Send forget password email
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
