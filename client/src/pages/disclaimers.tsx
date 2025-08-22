import { useState } from "react";
import { useLocation, useSearch } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { AlertTriangle, Shield, FileText } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StepIndicator from "@/components/StepIndicator";

const STEPS = [
  "Disclaimers",
  "Applicant Information",
  "Personal Information",
  "Travel Information", 
  "Eligibility Questions",
  "Review & Submit",
  "Payment"
];

export default function Disclaimers() {
  const [, setLocation] = useLocation();
  const search = useSearch();
  const urlParams = new URLSearchParams(search);
  const applicationId = urlParams.get('id');
  
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [acceptedAccuracy, setAcceptedAccuracy] = useState(false);

  const canProceed = acceptedTerms && acceptedPrivacy && acceptedAccuracy;

  const handleContinue = () => {
    if (canProceed && applicationId) {
      setLocation(`/apply/${applicationId}/applicant`);
    }
  };

  if (!applicationId) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Invalid Application</h1>
          <p className="text-gray-600 mb-8">Please start a new application from the homepage.</p>
          <Button onClick={() => setLocation('/')}>Return Home</Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <StepIndicator currentStep={1} totalSteps={7} steps={STEPS} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          
          {/* Important Notice */}
          <Card className="mb-6 border-red-200 bg-red-50">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <CardTitle className="text-red-900">Important Notice</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-red-800">
              <p className="mb-2">
                Before proceeding with your ESTA application, please carefully read and understand all disclaimers below.
              </p>
              <p>
                By continuing, you agree to the terms and acknowledge that providing false information may result in denial of entry to the United States.
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Terms and Conditions */}
            <Card className="h-fit">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <CardTitle className="text-blue-900">Terms and Conditions</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-gray-700">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Application Requirements</h4>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Valid passport from Visa Waiver Program country</li>
                    <li>Traveling for tourism, business, or transit purposes</li>
                    <li>Stay not exceeding 90 days</li>
                    <li>No previous visa denials or immigration violations</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Important Notes</h4>
                  <ul className="list-disc list-inside space-y-1">
                    <li>ESTA authorization does not guarantee entry</li>
                    <li>Final admission decision rests with CBP officers</li>
                    <li>Apply at least 72 hours before departure</li>
                    <li>Authorization valid for 2 years or until passport expires</li>
                  </ul>
                </div>
                
                <div className="flex items-start space-x-2 mt-4">
                  <Checkbox
                    id="terms"
                    checked={acceptedTerms}
                    onCheckedChange={(checked) => setAcceptedTerms(checked === true)}
                    data-testid="checkbox-terms"
                  />
                  <label htmlFor="terms" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    I have read and accept the terms and conditions
                  </label>
                </div>
              </CardContent>
            </Card>

            {/* Privacy Policy */}
            <Card className="h-fit">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Shield className="w-5 h-5 text-green-600" />
                  <CardTitle className="text-green-900">Privacy Policy</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-gray-700">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Data Collection</h4>
                  <p className="mb-2">
                    The information you provide will be collected and processed by the U.S. Department of Homeland Security for:
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Determining eligibility for VWP travel</li>
                    <li>Law enforcement and security purposes</li>
                    <li>Statistical analysis and system improvement</li>
                    <li>Sharing with appropriate government agencies</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Data Security</h4>
                  <p>
                    Your personal information is protected using industry-standard security measures including encryption during transmission and secure storage systems.
                  </p>
                </div>
                
                <div className="flex items-start space-x-2 mt-4">
                  <Checkbox
                    id="privacy"
                    checked={acceptedPrivacy}
                    onCheckedChange={(checked) => setAcceptedPrivacy(checked === true)}
                    data-testid="checkbox-privacy"
                  />
                  <label htmlFor="privacy" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    I understand and accept the privacy policy
                  </label>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Accuracy Declaration */}
          <Card className="mt-6 border-yellow-200 bg-yellow-50">
            <CardContent className="pt-6">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <AlertTriangle className="w-6 h-6 text-yellow-600 mt-1" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-yellow-900 mb-2">
                    Declaration of Information Accuracy
                  </h3>
                  <p className="text-yellow-800 text-sm mb-4">
                    I certify that all information provided in this application is true, complete, and accurate to the best of my knowledge. 
                    I understand that providing false or misleading information may result in denial of my application, denial of entry to the United States, 
                    and/or other legal consequences.
                  </p>
                  
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="accuracy"
                      checked={acceptedAccuracy}
                      onCheckedChange={(checked) => setAcceptedAccuracy(checked === true)}
                      data-testid="checkbox-accuracy"
                    />
                    <label htmlFor="accuracy" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      I declare that all information I will provide is true and accurate
                    </label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t">
            <Button
              variant="outline"
              onClick={() => setLocation('/')}
              data-testid="button-back"
            >
              Back to Home
            </Button>
            
            <Button
              onClick={handleContinue}
              disabled={!canProceed}
              className="bg-blue-600 hover:bg-blue-700"
              data-testid="button-continue"
            >
              Continue to Application
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}