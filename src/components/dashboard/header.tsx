import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Settings } from 'lucide-react';

export function DashboardHeader() {
  return (
    <header className="flex items-center justify-between p-4 border-b shrink-0">
      <div className="flex items-center gap-2">
        <Logo className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold text-foreground">AlgoPulse</h1>
      </div>
      <Button variant="ghost" size="icon">
        <Settings className="h-5 w-5" />
        <span className="sr-only">Settings</span>
      </Button>
    </header>
  );
}
