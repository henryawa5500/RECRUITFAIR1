import Image from "next/image"

export default function About() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-12 px-4">
        <h1 className="text-3xl font-bold text-center mb-12">About RecruitFair</h1>

        <div className="bg-white rounded-lg shadow-sm p-8 mb-12">
          <div className="flex flex-col md:flex-row gap-8 items-center mb-12">
            <div className="md:w-1/2">
              <Image
                src="/placeholder-logo5.jpg?height=400&width=600"
                alt="Diverse Nigerian teachers"
                width={600}
                height={400}
                className="rounded-lg"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-gray-700 mb-4">
                RecruitFair is dedicated to promoting fairness and equity in the Nigerian educational recruitment
                system. We believe that every qualified teacher deserves an equal opportunity, regardless of their
                tribe, gender, religion, or state of origin.
              </p>
              <p className="text-gray-700">
                Our bias detection tool helps educational institutions identify and eliminate unconscious biases in
                their recruitment processes, ensuring that selections are based on merit, qualifications, and experience
                rather than personal characteristics.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
            <div className="md:w-1/2">
              <Image
                src="/placeholder-logo3.jpg?height=400&width=600"
                alt="Nigerian educational system"
                width={600}
                height={400}
                className="rounded-lg"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-2xl font-bold mb-4">The Problem We're Solving</h2>
              <p className="text-gray-700 mb-4">
                Nigeria's educational system faces challenges with regional, tribal, and gender imbalances in teacher
                recruitment. These biases can lead to:
              </p>
              <ul className="list-disc pl-5 mb-4 text-gray-700 space-y-2">
                <li>Qualified candidates being overlooked due to their background</li>
                <li>Regional disparities in educational quality</li>
                <li>Lack of diverse perspectives in educational institutions</li>
                <li>Reinforcement of societal stereotypes and prejudices</li>
              </ul>
              <p className="text-gray-700">
                RecruitFair provides a data-driven approach to identify these biases and help institutions make more
                equitable recruitment decisions.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-2xl font-bold text-center mb-8">Our Approach</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 border rounded-lg">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Data Collection</h3>
              <p className="text-gray-700">
                We collect comprehensive applicant data including qualifications, experience, and demographic
                information.
              </p>
            </div>
            <div className="text-center p-6 border rounded-lg">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Bias Analysis</h3>
              <p className="text-gray-700">
                Our algorithms analyze selection patterns to identify potential biases in tribal, gender, religious, or
                regional preferences.
              </p>
            </div>
            <div className="text-center p-6 border rounded-lg">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">AI-Powered Insights</h3>
              <p className="text-gray-700">
                Advanced AI provides detailed analysis and recommendations to improve fairness in the selection process.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
