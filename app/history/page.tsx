"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronRight, Users, AlertTriangle } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";

export default function HistoryPage() {
  const [biasChecks, setBiasChecks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBiasChecks() {
      try {
        setLoading(true);

        // Fetch bias checks from Supabase
        // const { data, error } = await supabase.from("bias_checks").select("*").order("created_at", { ascending: false })

        const { data, error } = await supabase
          .from("bias_checks")
          .select(
            `
          *,
          bias_check_results(*)
        `
          )
          .order("created_at", { ascending: false });

        if (error) throw error;

        setBiasChecks(data || []);
      } catch (err) {
        console.error("Error fetching bias checks:", err);
        setError("Failed to load bias checks. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchBiasChecks();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-8 px-4">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Bias Check History
          </h1>
          <p className="text-gray-600">View past bias check results</p>
        </header>

        {loading ? (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <p className="text-gray-600">Loading bias check history...</p>
          </div>
        ) : error ? (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <h2 className="text-xl font-semibold mb-4 text-red-600">Error</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <Button onClick={() => window.location.reload()}>Try Again</Button>
          </div>
        ) : biasChecks.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <h2 className="text-xl font-semibold mb-4">No Bias Checks Found</h2>
            <p className="text-gray-600 mb-6">
              You haven't performed any bias checks yet. Go to the Bias Checker
              to analyze applicant selections.
            </p>
            <Link
              href="/bias-checker"
              className="inline-flex items-center justify-center rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
            >
              Go to Bias Checker
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {biasChecks.map((biasCheck) => (
              <Link key={biasCheck.id} href={`/history/${biasCheck.id}`}>
                <Card className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>
                          {biasCheck.title || "Untitled Bias Check"}
                        </CardTitle>
                        <CardDescription>
                          {new Date(biasCheck.created_at).toLocaleString()}
                        </CardDescription>
                      </div>
                      <BiasScoreBadge
                        score={
                          biasCheck.bias_check_results &&
                          biasCheck.bias_check_results.length > 0
                            ? biasCheck.bias_check_results[0].bias_score
                            : 0
                        }
                      />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center text-sm text-gray-500">
                        <Users className="h-4 w-4 mr-1" />
                        <span>View details</span>
                      </div>
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

function BiasScoreBadge({ score }: { score: number }) {
  let variant = "default";
  let icon = null;

  if (score < 20) {
    variant = "outline";
  } else if (score < 50) {
    variant = "secondary";
    icon = <AlertTriangle className="h-3 w-3 mr-1" />;
  } else {
    variant = "destructive";
    icon = <AlertTriangle className="h-3 w-3 mr-1" />;
  }

  return (
    <Badge variant={variant as any} className="flex items-center">
      {icon}
      Bias Score: {score}%
    </Badge>
  );
}
