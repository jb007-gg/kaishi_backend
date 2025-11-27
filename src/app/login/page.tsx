'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Chrome, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/firebase/provider';
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
} from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

const formSchema = z.object({
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  password: z.string().min(1, {
    message: 'Password is required.',
  }),
});

export default function LoginPage() {
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isOauthLoading, setOauthIsLoading] = useState<string | null>(null);


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, values.email, values.password);
      router.push('/');
      router.refresh();
    } catch (error: any) {
      console.error('Login Error:', error);
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description:
          error.code === 'auth/invalid-credential'
            ? 'Incorrect email or password. Please try again.'
            : error.message ||
              'An unknown error occurred. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleOAuthSignIn = async (provider: 'google' | 'facebook') => {
    setOauthIsLoading(provider);
    try {
      const authProvider =
        provider === 'google'
          ? new GoogleAuthProvider()
          : new FacebookAuthProvider();
      await signInWithPopup(auth, authProvider);
      router.push('/');
      router.refresh();
    } catch (error: any)
    {
      console.error(`${provider} Sign-In Error:`, error);
      
      let description = `Could not sign in with ${provider}. Please try again.`;
      if (error.code === 'auth/operation-not-allowed') {
        description = `Sign-in with ${provider} is not enabled. Please enable it in your Firebase project's console.`;
      } else if (error.code === 'auth/account-exists-with-different-credential') {
        description = 'An account already exists with the same email address but different sign-in credentials.';
      } else if (error.message) {
        description = error.message;
      }

      toast({
        variant: 'destructive',
        title: 'Sign-In Failed',
        description: description,
      });
    } finally {
      setOauthIsLoading(null);
    }
  };


  return (
    <div className="container mx-auto flex items-center justify-center min-h-[calc(100vh-8rem)] py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Đăng nhập</CardTitle>
          <CardDescription>
            Chào mừng trở lại! Vui lòng nhập thông tin của bạn.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Alert className="mb-4">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Developer Note</AlertTitle>
            <AlertDescription>
              Google & Facebook login is disabled here. To enable, go to your Firebase Console -&gt; Authentication -&gt; Sign-in method and enable the providers.
            </AlertDescription>
          </Alert>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="nguyenvana@example.com"
                        {...field}
                        disabled={isLoading || !!isOauthLoading}
                      />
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
                    <div className="flex justify-between items-center">
                      <FormLabel>Mật khẩu</FormLabel>
                      <Link
                        href="#"
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        Quên mật khẩu?
                      </Link>
                    </div>
                    <FormControl>
                      <Input 
                        type="password" 
                        placeholder="••••••••" 
                        {...field} 
                        disabled={isLoading || !!isOauthLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isLoading || !!isOauthLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading ? 'Đang đăng nhập...' : 'Đăng nhập'}
              </Button>
            </form>
          </Form>

          <div className="relative my-6">
            <Separator />
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center bg-background px-2">
              <span className="text-xs text-muted-foreground uppercase">
                Hoặc tiếp tục với
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="outline"
              onClick={() => handleOAuthSignIn('google')}
              disabled={true || isLoading || !!isOauthLoading}
            >
              {isOauthLoading === 'google' ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Chrome className="mr-2 h-4 w-4" />
              )}
              Google
            </Button>
            <Button
              variant="outline"
              onClick={() => handleOAuthSignIn('facebook')}
              className="bg-[#1877F2] text-white hover:bg-[#166fe5] hover:text-white"
              disabled={true || isLoading || !!isOauthLoading}
            >
              {isOauthLoading === 'facebook' ? (
                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <svg
                    className="mr-2 h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                >
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89H8.078v-2.89h2.36V9.62c0-2.344 1.401-3.62 3.531-3.62 1.012 0 1.883.074 2.137.108v2.583h-1.522c-1.136 0-1.355.54-1.355 1.332v1.75h2.87l-.372 2.89h-2.5v7.008C18.343 21.128 22 16.991 22 12z" />
                </svg>
              )}
              Facebook
            </Button>
          </div>

          <div className="mt-6 text-center text-sm">
            Chưa có tài khoản?{' '}
            <Link href="#" className="font-medium text-primary hover:underline">
              Đăng ký
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
