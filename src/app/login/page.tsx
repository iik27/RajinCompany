import { LoginForm } from '@/components/auth/login-form';
import { Logo } from '@/components/icons';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center space-y-4">
        <Logo className="h-16 w-16 text-primary" />
        <h1 className="text-3xl font-bold text-primary font-headline">
          Welcome to Rajin Company
        </h1>
        <p className="text-muted-foreground">Select a role to access your dashboard</p>
      </div>
      <div className="mt-8 w-full max-w-sm">
        <LoginForm />
      </div>
    </main>
  );
}
