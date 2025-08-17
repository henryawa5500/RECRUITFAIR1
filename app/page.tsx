import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-white to-gray-100 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Fair Recruitment for Nigerian Education
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Detect and prevent bias in teacher recruitment processes. Ensure fair selection based on qualifications
                and experience, not tribe, gender, or religion.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                  <Link href="/bias-checker">Start Bias Check</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>
            <div className="md:w-1/2">
              <Image
                src="/placeholder-logo5.jpg?height=400&width=600"
                alt="Nigerian teachers in a classroom"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Use RecruitFair?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              title="Detect Tribal Bias"
              description="Identify potential bias based on tribe or ethnicity in your selection process."
            />
            <FeatureCard
              title="Gender Equality"
              description="Ensure gender balance and equal opportunities for all qualified candidates."
            />
            <FeatureCard
              title="Merit-Based Selection"
              description="Focus on qualifications and experience rather than personal characteristics."
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">The Impact of Bias in Education</h2>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <StatCard number="68%" text="of schools report regional imbalance in staff" />
            <StatCard number="42%" text="gender disparity in leadership positions" />
            <StatCard number="3x" text="higher turnover in biased recruitment" />
            <StatCard number="56%" text="improved performance with diverse staff" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Ensure Fair Recruitment?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Start using our bias checker today to create a more equitable educational system in Nigeria.
          </p>
          <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
            <Link href="/bias-checker">Get Started</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-gray-50 p-6 rounded-lg border border-gray-100 shadow-sm">
      <div className="flex items-center mb-4">
        <CheckCircle className="h-6 w-6 text-green-500 mr-2" />
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}

function StatCard({ number, text }: { number: string; text: string }) {
  return (
    <div className="p-6">
      <p className="text-4xl font-bold text-green-600 mb-2">{number}</p>
      <p className="text-gray-600">{text}</p>
    </div>
  )
}
