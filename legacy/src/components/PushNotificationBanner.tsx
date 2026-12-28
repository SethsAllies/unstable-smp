import { useState } from 'react';
import { Bell, X, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePushNotifications } from '@/hooks/usePushNotifications';
import { toast } from 'sonner';

export function PushNotificationBanner() {
  const [dismissed, setDismissed] = useState(() => {
    return localStorage.getItem('push-notification-dismissed') === 'true';
  });
  
  const { isSupported, permission, requestPermission } = usePushNotifications();

  // Don't show if not supported, already granted, or dismissed
  if (!isSupported || permission === 'granted' || permission === 'denied' || dismissed) {
    return null;
  }

  const handleEnable = async () => {
    const granted = await requestPermission();
    if (granted) {
      toast.success('Notifications enabled! You\'ll be alerted when creators go live.');
    } else {
      toast.error('Notifications blocked. You can enable them in your browser settings.');
    }
  };

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem('push-notification-dismissed', 'true');
  };

  return (
    <div className="glass-card p-4 mb-6 flex items-center justify-between gap-4 animate-fade-in border border-primary/30">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
          <Bell className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="font-semibold text-foreground text-sm">Enable Live Notifications</p>
          <p className="text-xs text-muted-foreground">Get instant alerts when your favorite creators go live</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2 flex-shrink-0">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={handleDismiss}
          className="text-muted-foreground hover:text-foreground"
        >
          <X className="w-4 h-4" />
        </Button>
        <Button 
          size="sm"
          onClick={handleEnable}
          className="gap-2"
        >
          <Check className="w-4 h-4" />
          Enable
        </Button>
      </div>
    </div>
  );
}
