export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">U.S. Department of Homeland Security</h3>
            <p className="text-gray-300 text-sm">
              The Electronic System for Travel Authorization (ESTA) is an automated system 
              that determines the eligibility of visitors to travel to the United States 
              under the Visa Waiver Program (VWP).
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Important Information</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>• Apply at least 72 hours before travel</li>
              <li>• Authorization valid for 2 years</li>
              <li>• Multiple entries permitted</li>
              <li>• $21 application fee required</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <div className="text-gray-300 text-sm">
              <p>For technical support:</p>
              <p className="font-mono">help@estamerica.org</p>
              <p className="mt-2">Available 24/7</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400 text-xs">
          <p>© 2025 U.S. Department of Homeland Security. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}