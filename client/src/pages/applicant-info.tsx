import { useState } from "react";
import { useLocation, useParams } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, User } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StepIndicator from "@/components/StepIndicator";
import { VWP_COUNTRIES } from "@/lib/countries";
import { passportInfoSchema } from "@shared/schema";
import { z } from "zod";

const STEPS = [
  "Disclaimers",
  "Applicant Information", 
  "Personal Information",
  "Travel Information",
  "Eligibility Questions", 
  "Review & Submit",
  "Payment"
];

type FormData = z.infer<typeof passportInfoSchema>;

export default function ApplicantInfo() {
  const [, setLocation] = useLocation();
  const { applicationId } = useParams();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(passportInfoSchema),
    defaultValues: {
      familyName: "",
      givenName: "",
      passportNumber: "",
      passportIssuingCountry: "",
      passportIssueDate: "",
      passportExpirationDate: "",
      countryOfCitizenship: "",
      nationalId: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      // Save form data to backend
      console.log("Saving applicant info:", data);
      
      // Navigate to next step
      setLocation(`/apply/${applicationId}/personal`);
    } catch (error) {
      console.error("Error saving data:", error);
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
      <StepIndicator currentStep={2} totalSteps={7} steps={STEPS} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          
          {/* Instructions */}
          <Card className="mb-6 border-blue-200 bg-blue-50">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <CardTitle className="text-blue-900">Passport Information Required</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-blue-800">
              <p className="mb-2">
                Please have your passport ready and enter all information exactly as it appears on your passport.
              </p>
              <ul className="list-disc list-inside text-sm space-y-1">
                <li>All fields must match your passport exactly, including spelling and punctuation</li>
                <li>Your passport must be valid for at least 6 months from your intended travel date</li>
                <li>Your passport must be from a Visa Waiver Program (VWP) country</li>
              </ul>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Main Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <User className="w-5 h-5 text-gray-600" />
                    <CardTitle>Applicant Information</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      
                      {/* Name Fields */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="familyName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Family Name (Surname) *</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Smith"
                                  {...field}
                                  data-testid="input-family-name"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="givenName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Given Names (First and Middle Names) *</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="John Michael"
                                  {...field}
                                  data-testid="input-given-name"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      {/* Passport Information */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                          Passport Details
                        </h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="passportNumber"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Passport Number *</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="123456789"
                                    {...field}
                                    data-testid="input-passport-number"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="passportIssuingCountry"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Passport Issuing Country *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger data-testid="select-passport-country">
                                      <SelectValue placeholder="Select country" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {VWP_COUNTRIES.map((country) => (
                                      <SelectItem key={country.code} value={country.code}>
                                        {country.name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="passportIssueDate"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Passport Issue Date *</FormLabel>
                                <FormControl>
                                  <Input
                                    type="date"
                                    {...field}
                                    data-testid="input-passport-issue-date"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="passportExpirationDate"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Passport Expiration Date *</FormLabel>
                                <FormControl>
                                  <Input
                                    type="date"
                                    {...field}
                                    data-testid="input-passport-expiration-date"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>

                      {/* Citizenship Information */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                          Citizenship Information
                        </h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="countryOfCitizenship"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Country of Citizenship *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger data-testid="select-citizenship">
                                      <SelectValue placeholder="Select country" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {VWP_COUNTRIES.map((country) => (
                                      <SelectItem key={country.code} value={country.code}>
                                        {country.name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="nationalId"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>National ID Number (if applicable)</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="Optional"
                                    {...field}
                                    data-testid="input-national-id"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>
                      
                      {/* Navigation */}
                      <div className="flex justify-between items-center pt-6 border-t">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setLocation(`/disclaimers?id=${applicationId}`)}
                          data-testid="button-back"
                        >
                          Back
                        </Button>
                        
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="bg-blue-600 hover:bg-blue-700"
                          data-testid="button-continue"
                        >
                          {isSubmitting ? "Saving..." : "Continue"}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar Helper */}
            <div className="lg:col-span-1">
              <Card className="bg-gray-50 border-gray-200">
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-gray-700">
                    Passport Sample
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-gray-600">
                  <div className="space-y-3">
                    <div>
                      <p className="font-medium">Where to find information:</p>
                    </div>
                    <div>
                      <span className="font-medium">Passport Number:</span>
                      <br />Usually found on the information page
                    </div>
                    <div>
                      <span className="font-medium">Issue/Expiration Dates:</span>
                      <br />Located on the information page
                    </div>
                    <div>
                      <span className="font-medium">Issuing Country:</span>
                      <br />The country that issued your passport
                    </div>
                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                      <p className="text-yellow-800 text-xs">
                        <strong>Important:</strong> Your passport must be valid for at least 6 months beyond your intended stay in the U.S.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}