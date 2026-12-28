import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import Link from "next/link";

export function EnvVarWarning() {
  return (
    <div className="env-warning">
      <Badge variant={"outline"} className="env-warning__badge">
        Supabase environment variables required
      </Badge>
      <div className="auth-controls">
        <Button asChild size="sm" variant={"outline"}>
          <Link href="/auth/login">Sign in</Link>
        </Button>
        <Button asChild size="sm" variant={"default"}>
          <Link href="/auth/sign-up">Sign up</Link>
        </Button>
      </div>
    </div>
  );
}
