import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, KeyRound } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRecovery, setIsRecovery] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    if (hashParams.get("type") === "recovery") {
      setIsRecovery(true);
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setIsRecovery(true);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast({ title: "Error", description: "Passwords do not match.", variant: "destructive" });
      return;
    }
    if (password.length < 6) {
      toast({ title: "Error", description: "Password must be at least 6 characters.", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      toast({ title: "Password updated", description: "You can now sign in with your new password." });
      navigate("/login");
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (!isRecovery) {
    return (
      <SiteShell mainClassName="space-y-0">
        <section aria-labelledby="page-title" className="flex min-h-[60vh] items-center justify-center py-6 md:py-12">
          <div className="glass-card w-full max-w-md p-7 text-center md:p-9">
            <p className="font-mojangles text-xs tracking-[0.18em] text-primary">PASSWORD RECOVERY</p>
            <h1 id="page-title" className="mt-3 font-mojangles text-3xl leading-tight text-foreground">
              Invalid Reset Link
            </h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              This link is invalid or has expired. Please request a new password reset.
            </p>
            <Link to="/login" className="mt-7 inline-flex">
              <Button>Back to Login</Button>
            </Link>
          </div>
        </section>
      </SiteShell>
    );
  }

  return (
    <SiteShell mainClassName="space-y-0">
      <section aria-labelledby="page-title" className="flex min-h-[60vh] items-center justify-center py-6 md:py-12">
        <div className="w-full max-w-md">
          <Link to="/login" className="mb-6 inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            BACK TO LOGIN
          </Link>

          <div className="glass-card p-7 md:p-9">
            <p className="font-mojangles text-xs tracking-[0.18em] text-primary">PASSWORD RECOVERY</p>
            <h1 id="page-title" className="mt-3 font-mojangles text-3xl leading-tight text-foreground">
              Reset Password
            </h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Enter your new password below.</p>

            <form onSubmit={handleReset} className="mt-7 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">New Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Updating..." : <><KeyRound className="w-4 h-4 mr-2" /> Update Password</>}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
