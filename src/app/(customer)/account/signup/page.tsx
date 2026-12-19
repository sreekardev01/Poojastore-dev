'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signUp } from '@/lib/utils/auth-client';
import { Button, Input } from '@/components/ui';

interface SignUpForm {
  name: string;
  email: string;
  phone: string;
  language: 'en' | 'te' | 'hi';
  password: string;
}

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'hi', label: 'हिंदी' },
];

export default function SignUpPage() {
  const [form, setForm] = useState<SignUpForm>({
    name: '',
    email: '',
    phone: '',
    language: 'en',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const { error: signUpError } = await signUp({
      email: form.email,
      password: form.password,
      name: form.name,
      phone: form.phone || undefined,
      language: form.language,
    });

    if (signUpError) {
      setError(signUpError.message);
      setIsLoading(false);
      return;
    }

    setSuccess(true);
    setTimeout(() => router.push('/'), 1500);
    setIsLoading(false);
  };

  return (
    <div className="bg-base min-h-screen">
      <div className="container-pooja py-12">
        <div className="mx-auto max-w-md">
          <h1 className="font-display text-3xl font-bold text-ink">
            Create an account
          </h1>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {error && (
              <div
                role="alert"
                className="rounded-md bg-error/10 border border-error/20 p-3 text-sm text-error-600"
              >
                {error}
              </div>
            )}

            {success && (
              <div
                role="alert"
                className="rounded-md bg-success/10 border border-success/20 p-3 text-sm text-success-600"
              >
                Account created! Redirecting...
              </div>
            )}

            <Input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              required
            />

            <Input
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
            />

            <Input
              type="tel"
              placeholder="Phone number (optional)"
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
            />

            <div>
              <label className="block text-sm font-medium text-ink mb-1">
                Language
              </label>
              <select
                value={form.language}
                onChange={e =>
                  setForm({ ...form, language: e.target.value as typeof form.language })
                }
                className="w-full rounded-md border border-primary/20 bg-white px-4 py-3 text-base text-ink transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                {LANGUAGES.map(lang => (
                  <option key={lang.code} value={lang.code}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>

            <Input
              type="password"
              placeholder="Password (min 6 characters)"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
              minLength={6}
            />

            <Button type="submit" variant="primary" size="lg" isLoading={isLoading}>
              Sign up
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-umber">
            Already have an account?{' '}
            <Link
              href="/account/signin"
              className="font-medium text-primary hover:underline"
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
