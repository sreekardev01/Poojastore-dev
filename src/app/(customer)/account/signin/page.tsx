'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from '@/lib/utils/auth-client';
import { Button, Input } from '@/components/ui';

interface SignInForm {
  email: string;
  password: string;
}

export default function SignInPage() {
  const [form, setForm] = useState<SignInForm>({ email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const { error: signInError } = await signIn({
      email: form.email,
      password: form.password,
    });

    if (signInError) {
      setError(signInError.message);
      setIsLoading(false);
      return;
    }

    router.push('/');
    setIsLoading(false);
  };

  return (
    <div className="bg-base min-h-screen">
      <div className="container-pooja py-12">
        <div className="mx-auto max-w-md">
          <h1 className="font-display text-3xl font-bold text-ink">
            Sign in to your account
          </h1>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            {error && (
              <div
                role="alert"
                className="rounded-md bg-error/10 border border-error/20 p-3 text-sm text-error-600"
              >
                {error}
              </div>
            )}

            <div className="space-y-4">
              <Input
                type="email"
                placeholder="Email address"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                required
              />
              <Input
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>

            <Button type="submit" variant="primary" size="lg" isLoading={isLoading}>
              Sign in
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-umber">
            Don{"'"}t have an account?{' '}
            <Link
              href="/account/signup"
              className="font-medium text-primary hover:underline"
            >
              Sign up
            </Link>
          </div>

          <div className="mt-4 text-center">
            <Link href="/" className="text-sm text-umber hover:text-ink">
              Continue as Guest
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
