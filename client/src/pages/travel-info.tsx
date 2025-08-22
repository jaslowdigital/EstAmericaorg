import { useState } from "react";
import { useLocation, useParams } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plane, MapPin, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StepIndicator from "@/components/StepIndicator";
import { US_STATES } from "@/lib/countries";
import { travelInfoSchema } from "@shared/schema";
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

type FormData = z.infer<typeof travelInfoSchema>;

export default function TravelInfo() {
  const [, setLocation] = useLocation();
  const { applicationId } = useParams();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(travelInfoSchema),
    defaultValues: {
      usAddress: {
        street: "",
        city: "",
        state: "",
        postalCode: "",
      },
      usPointOfContact: {
        name: "",
        phone: "",
        email: "",
      },
      carrierInfo: {
        airline: "",
        flightNumber: "",
        departureCity: "",
      },
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      console.log("Saving travel info:", data);
      setLocation(`/apply/${applicationId}/eligibility`);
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
      <StepIndicator currentStep={4} totalSteps={7} steps={STEPS} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          
          {/* Instructions */}
          <Card className="border-blue-200 bg-blue-50">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                <CardTitle className="text-blue-900">Travel Information Required</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-blue-800">
              <p className="mb-2">
                Please provide details about your planned trip to the United States.
              </p>
              <ul className="list-disc list-inside text-sm space-y-1">
                <li>Enter the first address where you will stay in the U.S.</li>
                <li>Provide contact information for someone who can verify your travel plans</li>
                <li>Flight information can be updated later if your plans change</li>
              </ul>
            </CardContent>
          </Card>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              
              {/* U.S. Address */}
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5 text-gray-600" />
                    <CardTitle>Address While in the United States</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600 mb-4">
                    Enter the first address where you will be staying during your visit to the United States.
                  </p>
                  
                  <FormField
                    control={form.control}
                    name="usAddress.street"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Street Address *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="123 Hotel Street"
                            {...field}
                            data-testid="input-us-street"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField
                      control={form.control}
                      name="usAddress.city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>City *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="New York"
                              {...field}
                              data-testid="input-us-city"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="usAddress.state"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>State *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-us-state">
                                <SelectValue placeholder="Select state" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {US_STATES.map((state) => (
                                <SelectItem key={state.code} value={state.code}>
                                  {state.name}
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
                      name="usAddress.postalCode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>ZIP Code *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="10001"
                              {...field}
                              data-testid="input-us-postal"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* U.S. Point of Contact */}
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-5 h-5 text-gray-600" />
                    <CardTitle>U.S. Point of Contact</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600 mb-4">
                    Provide contact information for a person or organization in the United States who can verify your travel plans.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="usPointOfContact.name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Contact Name *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="John Smith or Hotel Name"
                              {...field}
                              data-testid="input-contact-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="usPointOfContact.phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="+1 555 123 4567"
                              {...field}
                              data-testid="input-contact-phone"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="usPointOfContact.email"
                    render={({ field }) => (
                      <FormItem className="md:w-1/2">
                        <FormLabel>Email Address *</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="contact@hotel.com"
                            {...field}
                            data-testid="input-contact-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Carrier Information */}
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Plane className="w-5 h-5 text-gray-600" />
                    <CardTitle>Carrier Information</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600 mb-4">
                    Provide information about your transportation to the United States. You can update this information later if your travel plans change.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField
                      control={form.control}
                      name="carrierInfo.airline"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Airline/Carrier *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Delta Air Lines"
                              {...field}
                              data-testid="input-airline"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="carrierInfo.flightNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Flight Number *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="DL123"
                              {...field}
                              data-testid="input-flight-number"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="carrierInfo.departureCity"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Departure City *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="London"
                              {...field}
                              data-testid="input-departure-city"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Navigation */}
              <div className="flex justify-between items-center pt-6 border-t bg-white p-6 rounded-lg shadow-sm">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setLocation(`/apply/${applicationId}/personal`)}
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
        </div>
      </div>
      
      <Footer />
    </div>
  );
}