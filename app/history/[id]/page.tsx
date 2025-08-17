"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";

export default function BiasCheckDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [biasCheck, setBiasCheck] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBiasCheckDetail() {
      try {
        setLoading(true);

        // Fetch bias check and its results in one query
        const { data, error } = await supabase
          .from("bias_checks")
          .select(
            `
          *,
          bias_check_results(*)
        `
          )
          .eq("id", id)
          .single();

        if (error) throw error;

        setBiasCheck(data);
      } catch (err) {
        console.error("Error fetching bias check details:", err);
        setError("Failed to load bias check details. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchBiasCheckDetail();
    }
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="container mx-auto py-8 px-4">
          <div className="mb-8">
            <Link
              href="/history"
              className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-700"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to History
            </Link>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <p className="text-gray-600">Loading bias check details...</p>
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="container mx-auto py-8 px-4">
          <div className="mb-8">
            <Link
              href="/history"
              className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-700"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to History
            </Link>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <h2 className="text-xl font-semibold mb-4 text-red-600">Error</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <Button onClick={() => window.location.reload()}>Try Again</Button>
          </div>
        </div>
      </main>
    );
  }

  if (!biasCheck) {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="container mx-auto py-8 px-4">
          <div className="mb-8">
            <Link
              href="/history"
              className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-700"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to History
            </Link>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <h2 className="text-xl font-semibold mb-4">Bias Check Not Found</h2>
            <p className="text-gray-600 mb-6">
              The bias check you're looking for doesn't exist or has been
              deleted.
            </p>
            <Link
              href="/history"
              className="inline-flex items-center justify-center rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
            >
              Return to History
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-8 px-4">
        <div className="mb-8">
          <Link
            href="/history"
            className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-700"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to History
          </Link>
        </div>

        <header className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">
                {biasCheck.title || "Untitled Bias Check"}
              </h1>
              <p className="text-gray-500">
                {new Date(biasCheck.created_at).toLocaleString()}
              </p>
            </div>
            <Link href="/bias-checker">
              <Button>New Bias Check</Button>
            </Link>
          </div>
          {biasCheck.description && (
            <p className="mt-4 text-gray-600">{biasCheck.description}</p>
          )}
        </header>

        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Bias Check Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium">Bias Score</h3>
                  <p>
                    {biasCheck.bias_check_results &&
                    biasCheck.bias_check_results.length > 0
                      ? biasCheck.bias_check_results[0].bias_score
                      : 0}
                    %
                  </p>
                </div>
                 <div>
                  <h3 className="font-medium">Explanation</h3>
                  <p>
                    {biasCheck.bias_check_results &&
                    biasCheck.bias_check_results.length > 0
                      ? biasCheck.bias_check_results[0].explanation
                      : "No explanation available"}
                    %
                  </p>
                </div>
                {biasCheck.description && (
                  <div>
                    <h3 className="font-medium">Description</h3>
                    <p>{biasCheck.description}</p>
                  </div>
                )}
                <div>
                  <h3 className="font-medium">Created At</h3>
                  <p>{new Date(biasCheck.created_at).toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
