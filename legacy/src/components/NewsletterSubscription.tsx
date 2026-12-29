import { useState } from 'react';
import { Mail, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export function NewsletterSubscription() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }

    setLoading(true);

    try {
      // Insert into database
      const { error } = await (supabase as any)
        .from('newsletter_subscribers')
        .insert({ email: email.toLowerCase().trim() });

      if (error) {
        if (error.code === '23505') {
          toast.info('You\'re already subscribed!');
          setSubscribed(true);
        } else {
          throw error;
        }
      } else {
        // Send confirmation email
        try {
          await supabase.functions.invoke('send-newsletter-confirmation', {
            body: { email: email.toLowerCase().trim() }
          });
        } catch (emailErr) {
          console.error('Failed to send confirmation email:', emailErr);
          // Don't fail the subscription if email fails
        }
        
        setSubscribed(true);
        toast.success('Successfully subscribed! Check your email for confirmation.');
      }
    } catch (err) {
      console.error('Newsletter subscription error:', err);
      toast.error('Failed to subscribe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (subscribed) {
    return (
      <div className="glass-card p-6 text-center">
        <CheckCircle className="w-12 h-12 mx-auto mb-4 text-primary" />
        <h3 className="text-lg font-bold text-foreground mb-2">You're Subscribed!</h3>
        <p className="text-muted-foreground text-sm">
          You'll receive updates when creators go live or post new content.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
          <Mail className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-foreground">Stay Updated</h3>
          <p className="text-sm text-muted-foreground">Get notified about live streams & new videos</p>
        </div>
      </div>

      <form onSubmit={handleSubscribe} className="flex gap-2">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1"
          disabled={loading}
        />
        <Button type="submit" disabled={loading}>
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            'Subscribe'
          )}
        </Button>
      </form>

      <p className="text-xs text-muted-foreground mt-3">
        We'll only send important updates. No spam, ever.
      </p>
    </div>
  );
}
