import { useState } from "react";
import { useLocation, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Edit, FileCheck, AlertTriangle } from "lucide-react";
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

export default function Review() {
  const [, setLocation] = useLocation();
  const { applicationId } = useParams();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock data - in real app, this would be fetched from the backend
  const applicationData = {
    applicantInfo: {
      familyName: "Smith",
      givenName: "John Michael",
      passportNumber: "123456789",
      passportIssuingCountry: "GB",
      countryOfCitizenship: "GB",
    },
    personalInfo: {
      sex: "M",
      dateOfBirth: "1990-01-15",
      email: "john.smith@example.com",
      cityOfBirth: "London",
      countryOfBirth: "GB",
    },
    travelInfo: {
      usAddress: "123 Hotel Street, New York, NY 10001",
      contactName: "Manhattan Hotel",
      contactPhone: "+1 555 123 4567",
    },
    eligibilityAnswers: {
      allAnswersNo: true,
    },
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Submit application
      console.log("Submitting application:", applicationId);
      setLocation(`/apply/${applicationId}/payment`);
    } catch (error) {
      console.error("Error submitting application:", error);
    } finally {
      setIsSubmitting(false);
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
      <StepIndicator currentStep={6} totalSteps={7} steps={STEPS} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          
          {/* Instructions */}
          <Card className="border-blue-200 bg-blue-50">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <FileCheck className="w-5 h-5 text-blue-600" />
                <CardTitle className="text-blue-900">Review Your Application</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-blue-800">
              <p className="mb-2">
                Please carefully review all information before submitting your ESTA application.
              </p>
              <p className="text-sm">
                You can click "Edit" next to any section to make changes. Once submitted, some information cannot be modified.
              </p>
            </CardContent>
          </Card>

          {/* Application Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Applicant Information */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-lg">Applicant Information</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setLocation(`/apply/${applicationId}/applicant`)}
                  data-testid="button-edit-applicant"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Family Name</p>
                    <p className="font-medium" data-testid="text-family-name">{applicationData.applicantInfo.familyName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Given Names</p>
                    <p className="font-medium" data-testid="text-given-name">{applicationData.applicantInfo.givenName}</p>
                  </div>
                </div>
                <Separator />
                <div>
                  <p className="text-sm text-gray-600">Passport Number</p>
                  <p className="font-medium" data-testid="text-passport-number">{applicationData.applicantInfo.passportNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Passport Issuing Country</p>
                  <p className="font-medium" data-testid="text-passport-country">United Kingdom</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Country of Citizenship</p>
                  <p className="font-medium" data-testid="text-citizenship">United Kingdom</p>
                </div>
              </CardContent>
            </Card>

            {/* Personal Information */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-lg">Personal Information</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setLocation(`/apply/${applicationId}/personal`)}
                  data-testid="button-edit-personal"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Sex</p>
                    <p className="font-medium" data-testid="text-sex">Male</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Date of Birth</p>
                    <p className="font-medium" data-testid="text-date-of-birth">January 15, 1990</p>
                  </div>
                </div>
                <Separator />
                <div>
                  <p className="text-sm text-gray-600">Email Address</p>
                  <p className="font-medium" data-testid="text-email">{applicationData.personalInfo.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Place of Birth</p>
                  <p className="font-medium" data-testid="text-place-of-birth">London, United Kingdom</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Travel Information */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-lg">Travel Information</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setLocation(`/apply/${applicationId}/travel`)}
                  data-testid="button-edit-travel"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">U.S. Address</p>
                  <p className="font-medium" data-testid="text-us-address">{applicationData.travelInfo.usAddress}</p>
                </div>
                <Separator />
                <div>
                  <p className="text-sm text-gray-600">U.S. Point of Contact</p>
                  <p className="font-medium" data-testid="text-us-contact">{applicationData.travelInfo.contactName}</p>
                  <p className="text-sm text-gray-600">{applicationData.travelInfo.contactPhone}</p>
                </div>
              </CardContent>
            </Card>

            {/* Eligibility Questions */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-lg">Eligibility Questions</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setLocation(`/apply/${applicationId}/eligibility`)}
                  data-testid="button-edit-eligibility"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
              </CardHeader>
              <CardContent>
                {applicationData.eligibilityAnswers.allAnswersNo ? (
                  <div className="flex items-center space-x-2 text-green-700">
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium" data-testid="text-eligibility-status">All eligibility requirements met</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2 text-orange-700">
                    <AlertTriangle className="w-5 h-5" />
                    <span className="font-medium">Additional review may be required</span>
                  </div>
                )}
                <p className="text-sm text-gray-600 mt-2">
                  Answered "No" to all security and background questions
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Final Declaration */}
          <Card className="border-yellow-200 bg-yellow-50">
            <CardHeader>
              <CardTitle className="text-yellow-900">Final Declaration</CardTitle>
            </CardHeader>
            <CardContent className="text-yellow-800">
              <div className="space-y-3">
                <p className="font-medium">
                  By submitting this application, I certify that:
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  <li>All information provided is true, complete, and accurate</li>
                  <li>I understand that providing false information may result in denial of this application</li>
                  <li>I understand that ESTA authorization does not guarantee admission to the United States</li>
                  <li>I agree to the terms and conditions of the Visa Waiver Program</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between items-center pt-6 border-t bg-white p-6 rounded-lg shadow-sm">
            <Button
              type="button"
              variant="outline"
              onClick={() => setLocation(`/apply/${applicationId}/eligibility`)}
              data-testid="button-back"
            >
              Back
            </Button>
            
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-green-600 hover:bg-green-700 px-8"
              data-testid="button-submit"
            >
              {isSubmitting ? "Submitting..." : "Submit Application"}
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}