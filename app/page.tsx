export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 px-6 py-10 text-gray-900">
      <div className="mx-auto max-w-3xl rounded-lg bg-white p-8 shadow-md">
        <header className="border-b border-gray-300 pb-6 text-center">
          <h1 className="text-4xl font-bold">Emily Colavito Bullock</h1>
          <p className="mt-2 text-sm text-gray-600">
            Greater Tampa Bay Area, FL | Emilycolavito@gmail.com | 951-216-9176
          </p>
          <p className="mt-4 text-base leading-relaxed text-gray-700">
            Licensed Florida Realtor and Business Analytics and Information Systems student with experience in new home sales, MLS management, marketing support, customer service, and real estate operations.
          </p>
        </header>

        <section className="mt-6">
          <h2 className="mb-3 text-xl font-bold uppercase tracking-wide">Education</h2>
          <h3 className="font-semibold">University of South Florida</h3>
          <p className="text-gray-700">Bachelor’s Degree in Business Analytics and Information Systems</p>
          <p className="text-sm text-gray-500">In Progress</p>

          <h3 className="mt-4 font-semibold">Hillsborough Community College</h3>
          <p className="text-gray-700">Associate Degree in Finance</p>
        </section>

        <section className="mt-6 border-t border-gray-200 pt-6">
          <h2 className="mb-3 text-xl font-bold uppercase tracking-wide">Work Experience</h2>

          <h3 className="font-semibold">Marketing Assistant & MLS Manager</h3>
          <p className="text-sm text-gray-600">Homes by WestBay | Greater Tampa Bay Area, FL</p>
          <ul className="mt-2 list-disc space-y-2 pl-6 text-gray-700">
            <li>Manage MLS listings for new home communities.</li>
            <li>Update pricing, availability, descriptions, photos, and property details.</li>
            <li>Support marketing and sales teams with accurate listing information.</li>
          </ul>
        </section>

        <section className="mt-6 border-t border-gray-200 pt-6">
          <h2 className="mb-3 text-xl font-bold uppercase tracking-wide">Skills</h2>
          <ul className="grid grid-cols-1 gap-2 text-gray-700 sm:grid-cols-2">
            <li>MLS Management</li>
            <li>New Home Sales Support</li>
            <li>Customer Service</li>
            <li>Real Estate Marketing</li>
            <li>Property Listing Updates</li>
            <li>Data Accuracy</li>
            <li>Communication</li>
            <li>Organization</li>
          </ul>
        </section>

        <section className="mt-6 border-t border-gray-200 pt-6">
          <h2 className="mb-3 text-xl font-bold uppercase tracking-wide">Certifications</h2>
          <p className="text-gray-700">Licensed Florida Realtor</p>
        </section>

        <footer className="mt-8 border-t border-gray-300 pt-4 text-center text-sm text-gray-500">
          © 2026 Emily Colavito Bullock
        </footer>
      </div>
    </main>
  );
}