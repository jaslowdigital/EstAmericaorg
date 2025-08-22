import { useState } from "react";
import { useLocation, useParams } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { User, Home, Briefcase } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StepIndicator from "@/components/StepIndicator";
import { ALL_COUNTRIES } from "@/lib/countries";
import { personalInfoSchema, contactInfoSchema, employmentInfoSchema } from "@shared/schema";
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

// Combined schema for this step
const combinedSchema = personalInfoSchema.merge(contactInfoSchema).merge(employmentInfoSchema);
type FormData = z.infer<typeof combinedSchema>;

export default function PersonalInfo() {
  const [, setLocation] = useLocation();
  const { applicationId } = useParams();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(combinedSchema),
    defaultValues: {
      sex: undefined,
      dateOfBirth: "",
      cityOfBirth: "",
      countryOfBirth: "",
      hasOtherCitizenshipNow: false,
      hasOtherCitizenshipEver: false,
      otherCitizenshipDetails: "",
      email: "",
      emailConfirm: "",
      phoneNumber: "",
      homeAddress: {
        street: "",
        city: "",
        state: "",
        postalCode: "",
        country: "",
      },
      currentEmployer: "",
      employerAddress: {
        street: "",
        city: "",
        state: "",
        postalCode: "",
        country: "",
      },
      employerPhone: "",
      occupation: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      console.log("Saving personal info:", data);
      setLocation(`/apply/${applicationId}/travel`);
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
      <StepIndicator currentStep={3} totalSteps={7} steps={STEPS} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              
              {/* Personal Details */}
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <User className="w-5 h-5 text-gray-600" />
                    <CardTitle>Personal Details</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Sex and Date of Birth */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField
                      control={form.control}
                      name="sex"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sex *</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              value={field.value}
                              className="flex space-x-6"
                              data-testid="radio-sex"
                            >
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="M" id="male" />
                                <label htmlFor="male">Male</label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <RadioGroupItem value="F" id="female" />
                                <label htmlFor="female">Female</label>
                              </div>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="dateOfBirth"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Date of Birth *</FormLabel>
                          <FormControl>
                            <Input
                              type="date"
                              {...field}
                              data-testid="input-date-of-birth"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Birth Location */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="cityOfBirth"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>City of Birth *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="New York"
                              {...field}
                              data-testid="input-city-of-birth"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="countryOfBirth"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Country of Birth *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-country-of-birth">
                                <SelectValue placeholder="Select country" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {ALL_COUNTRIES.map((country) => (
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

                  {/* Other Citizenship */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-gray-900">Other Citizenship Information</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="hasOtherCitizenshipNow"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={(checked) => field.onChange(checked === true)}
                                data-testid="checkbox-other-citizenship-now"
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel>
                                Do you hold citizenship or nationality of any other country now?
                              </FormLabel>
                            </div>
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="hasOtherCitizenshipEver"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={(checked) => field.onChange(checked === true)}
                                data-testid="checkbox-other-citizenship-ever"
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel>
                                Have you ever held citizenship or nationality of any other country?
                              </FormLabel>
                            </div>
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    {(form.watch("hasOtherCitizenshipNow") || form.watch("hasOtherCitizenshipEver")) && (
                      <FormField
                        control={form.control}
                        name="otherCitizenshipDetails"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Please provide details about other citizenship</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Country and details"
                                {...field}
                                data-testid="input-other-citizenship-details"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Home className="w-5 h-5 text-gray-600" />
                    <CardTitle>Contact Information</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address *</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="john@example.com"
                              {...field}
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="emailConfirm"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Confirm Email Address *</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="john@example.com"
                              {...field}
                              data-testid="input-email-confirm"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="phoneNumber"
                    render={({ field }) => (
                      <FormItem className="md:w-1/2">
                        <FormLabel>Phone Number (Optional)</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="+1 555 123 4567"
                            {...field}
                            data-testid="input-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Home Address */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-gray-900">Home Address</h4>
                    
                    <FormField
                      control={form.control}
                      name="homeAddress.street"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Street Address *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="123 Main Street"
                              {...field}
                              data-testid="input-home-street"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <FormField
                        control={form.control}
                        name="homeAddress.city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>City *</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="New York"
                                {...field}
                                data-testid="input-home-city"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="homeAddress.state"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>State/Province *</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="NY"
                                {...field}
                                data-testid="input-home-state"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="homeAddress.postalCode"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Postal Code *</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="10001"
                                {...field}
                                data-testid="input-home-postal"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="homeAddress.country"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Country *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-home-country">
                                  <SelectValue placeholder="Country" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {ALL_COUNTRIES.map((country) => (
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
                  </div>
                </CardContent>
              </Card>

              {/* Employment Information */}
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Briefcase className="w-5 h-5 text-gray-600" />
                    <CardTitle>Employment Information</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="currentEmployer"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Current Employer *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Company Name"
                              {...field}
                              data-testid="input-employer"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="occupation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Occupation/Job Title *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Software Engineer"
                              {...field}
                              data-testid="input-occupation"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="employerPhone"
                    render={({ field }) => (
                      <FormItem className="md:w-1/2">
                        <FormLabel>Employer Phone Number *</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="+1 555 987 6543"
                            {...field}
                            data-testid="input-employer-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Employer Address */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-gray-900">Employer Address</h4>
                    
                    <FormField
                      control={form.control}
                      name="employerAddress.street"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Street Address *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="456 Business Ave"
                              {...field}
                              data-testid="input-employer-street"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <FormField
                        control={form.control}
                        name="employerAddress.city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>City *</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Boston"
                                {...field}
                                data-testid="input-employer-city"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="employerAddress.state"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>State/Province *</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="MA"
                                {...field}
                                data-testid="input-employer-state"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="employerAddress.postalCode"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Postal Code *</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="02101"
                                {...field}
                                data-testid="input-employer-postal"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="employerAddress.country"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Country *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-employer-country">
                                  <SelectValue placeholder="Country" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {ALL_COUNTRIES.map((country) => (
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
                  </div>
                </CardContent>
              </Card>

              {/* Navigation */}
              <div className="flex justify-between items-center pt-6 border-t bg-white p-6 rounded-lg shadow-sm">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setLocation(`/apply/${applicationId}/applicant`)}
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