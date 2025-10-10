import { LoginForm } from '@/components/auth/login-form';
import { Logo } from '@/components/icons';
import { cn } from '@/lib/utils';

export default function LoginPage() {
  return (
    <main 
      className={cn(
        "flex min-h-screen flex-col items-center justify-center p-4",
        "bg-gradient-to-br from-sidebar-background via-background to-sidebar-background/80 animated-gradient"
      )}
    >
      <div 
        className="flex flex-col items-center space-y-4 text-center fade-in-slide-up"
        style={{ animationDelay: '0.2s' }}
      >
        <Logo className="h-20 w-20 text-primary drop-shadow-[0_2px_4px_hsl(var(--primary)/0.4)]" />
        <h1 className="text-4xl font-bold text-primary-foreground tracking-tight">
          Welcome to Rajin Company
        </h1>
        <p className="text-lg text-muted-foreground">Select a role to access your dashboard</p>
      </div>
      <div 
        className="mt-8 w-full max-w-sm fade-in-slide-up"
        style={{ animationDelay: '0.4s' }}
      >
        <LoginForm />
      </div>
    </main>
  );
}
