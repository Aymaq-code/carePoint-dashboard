"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";

export default function Page() {
  const [error, setError] = useState("");

  useEffect(() => {
    setError(new URLSearchParams(window.location.search).get("error") ?? "");
  }, []);

  return (
    <div className="auth-page">
      <div className="auth-page__content">
        <div className="auth-form">
          <Card>
            <CardHeader>
              <CardTitle>
                Sorry, something went wrong.
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="muted-text">
                {error ? `Code error: ${error}` : "An unspecified error occurred."}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
