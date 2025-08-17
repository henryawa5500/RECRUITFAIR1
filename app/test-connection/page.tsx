"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { supabase } from "@/lib/supabaseClient"

export default function TestConnectionPage() {
  const [connectionStatus, setConnectionStatus] = useState<"idle" | "testing" | "success" | "error">("idle")
  const [errorDetails, setErrorDetails] = useState<string | null>(null)
  const [tables, setTables] = useState<string[]>([])
  const [supabaseUrl, setSupabaseUrl] = useState<string>("")

  useEffect(() => {
    // Display the Supabase URL (without the key)
    setSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL || "Not set")
  }, [])

  const testConnection = async () => {
    setConnectionStatus("testing")
    setErrorDetails(null)
    setTables([])

    try {
      // Test 1: Simple query to check connection
      const { data, error } = await supabase.from("bias_checks").select("count").limit(1)

      if (error) {
        throw new Error(`Query error: ${JSON.stringify(error)}`)
      }

      // Test 2: List all tables to check permissions
      const { data: tablesData, error: tablesError } = await supabase.rpc("get_tables")

      if (tablesError) {
        console.warn("Could not fetch tables:", tablesError)
        // Continue anyway, this might be a permission issue
      } else if (tablesData) {
        setTables(tablesData)
      }

      setConnectionStatus("success")
    } catch (error) {
      console.error("Connection test failed:", error)
      setConnectionStatus("error")
      setErrorDetails(error instanceof Error ? error.message : String(error))
    }
  }

  const createTestTable = async () => {
    try {
      const { error } = await supabase.rpc("create_test_table")

      if (error) throw error

      alert("Test table created successfully!")
      testConnection() // Refresh the tables list
    } catch (error) {
      console.error("Failed to create test table:", error)
      alert(`Failed to create test table: ${error instanceof Error ? error.message : String(error)}`)
    }
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold mb-8">Supabase Connection Test</h1>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Connection Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="font-medium">Supabase URL:</p>
                <p className="text-gray-600 break-all">{supabaseUrl}</p>
              </div>
              <div>
                <p className="font-medium">Environment Variables Status:</p>
                <p className="text-gray-600">
                  {process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
                    ? "✅ Environment variables are set"
                    : "❌ Environment variables are missing"}
                </p>
              </div>
              <Button onClick={testConnection} disabled={connectionStatus === "testing"}>
                {connectionStatus === "testing" ? "Testing..." : "Test Connection"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {connectionStatus === "success" && (
          <Card className="mb-8 bg-green-50">
            <CardHeader>
              <CardTitle className="text-green-700">Connection Successful!</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Your Supabase connection is working correctly.</p>

              {tables.length > 0 ? (
                <div className="mt-4">
                  <p className="font-medium mb-2">Available Tables:</p>
                  <ul className="list-disc pl-5">
                    {tables.map((table) => (
                      <li key={table}>{table}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="mt-4">
                  <p className="text-yellow-600">No tables found or permission denied to list tables.</p>
                  <Button onClick={createTestTable} className="mt-2">
                    Create Test Table
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {connectionStatus === "error" && (
          <Card className="mb-8 bg-red-50">
            <CardHeader>
              <CardTitle className="text-red-700">Connection Failed</CardTitle>
            </CardHeader>
            <CardContent>
              <p>There was an error connecting to Supabase:</p>
              <pre className="bg-red-100 p-4 rounded mt-2 overflow-auto text-sm">{errorDetails}</pre>

              <div className="mt-4">
                <p className="font-medium">Troubleshooting Steps:</p>
                <ol className="list-decimal pl-5 space-y-2 mt-2">
                  <li>Check that your environment variables are correctly set in .env.local</li>
                  <li>Verify that your Supabase project is active</li>
                  <li>Ensure that the "bias_checks" table exists in your database</li>
                  <li>Check that your anonymous key has the necessary permissions</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  )
}
