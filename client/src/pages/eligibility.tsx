import { useState } from "react";
import { useLocation, useParams } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { AlertTriangle, Shield, CheckCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StepIndicator from "@/components/StepIndicator";
import { eligibilityQuestionsSchema } from "@shared/schema";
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

type FormData = z.infer<typeof eligibilityQuestionsSchema>;

const QUESTIONS = [
  {
    id: "communicableDisease",
    text: "Do you have a communicable disease of public health significance?",
    subtext: "Including cholera, diphtheria, tuberculosis infectious, plague, smallpox, yellow fever, viral hemorrhagic fevers, severe acute respiratory illness, or other diseases designated by the Health and Human Services Secretary."
  },
  {
    id: "mentalDisorder", 
    text: "Do you have a mental disorder and a history of associated harmful behavior?",
    subtext: "A mental disorder with associated behavior that may pose, or has posed, a threat to the property, safety, or welfare of yourself or others."
  },
  {
    id: "drugAbuser",
    text: "Are you or have you ever been a drug abuser or addict?",
    subtext: "This includes illegal drugs and prescription drugs used inappropriately."
  },
  {
    id: "arrestedOrConvicted",
    text: "Have you ever been arrested or convicted for a crime that resulted in serious damage to property, or serious harm to another person or government authority?",
    subtext: "Including but not limited to assault, domestic violence, drunk driving, or property damage."
  },
  {
    id: "violatedVisa",
    text: "Have you ever violated the terms or conditions of a U.S. visa?",
    subtext: "Including overstaying, working without authorization, or violating other visa conditions."
  },
  {
    id: "deniedVisa",
    text: "Have you ever been denied a U.S. visa, been refused admission to the United States, or withdrawn your application for admission at the port of entry?",
    subtext: "Including any previous denials or refusals for any reason."
  },
  {
    id: "deportedOrRemoved",
    text: "Have you ever been removed, excluded, or deported from the United States?",
    subtext: "Including voluntary departure or any form of removal from the United States."
  },
  {
    id: "overstayedVisa",
    text: "Have you ever overstayed on a U.S. visa?",
    subtext: "Staying beyond the authorized period of stay indicated on your I-94 or visa."
  },
  {
    id: "workedWithoutAuth",
    text: "Have you ever worked in the United States without authorization?",
    subtext: "Working without proper work authorization or outside the scope of your visa status."
  },
  {
    id: "espionageOrSabotage",
    text: "Have you ever been involved in espionage or sabotage; or in terrorist activities; or genocide; or between 1933 and 1945 were involved, in any way, in persecutions associated with Nazi Germany or its allies?",
    subtext: "Including any involvement in activities against the United States or other nations."
  },
  {
    id: "terroristActivities",
    text: "Do you seek to engage in or have you ever engaged in terrorist activities, espionage, sabotage, or genocide?",
    subtext: "Including membership in, or affiliation with, any organization that engages in such activities."
  },
  {
    id: "genocideOrTorture", 
    text: "Have you ever committed, ordered, incited, assisted, or otherwise participated in genocide, torture, or extrajudicial killings?",
    subtext: "Including any involvement in crimes against humanity or war crimes."
  },
  {
    id: "humanTrafficking",
    text: "Have you ever engaged in human trafficking or do you seek to engage in human trafficking?",
    subtext: "Including recruitment, transportation, harboring, or receipt of persons for exploitation."
  },
  {
    id: "childAbduction",
    text: "Have you ever unlawfully seized or exercised control over a child, or have you been involved in child abduction?",
    subtext: "Including international parental child abduction or unlawful retention of a child."
  },
  {
    id: "warCrimes",
    text: "Have you ever committed, assisted in, or participated in war crimes?",
    subtext: "Including violations of the laws of war or international humanitarian law."
  }
];

export default function Eligibility() {
  const [, setLocation] = useLocation();
  const { applicationId } = useParams();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(eligibilityQuestionsSchema),
    defaultValues: QUESTIONS.reduce((acc, question) => ({
      ...acc,
      [question.id]: false,
    }), {} as FormData),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      console.log("Saving eligibility answers:", data);
      setLocation(`/apply/${applicationId}/review`);
    } catch (error) {
      console.error("Error saving data:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const allAnswersNo = Object.values(form.watch()).every(value => value === false);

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
      <StepIndicator currentStep={5} totalSteps={7} steps={STEPS} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          
          {/* Instructions */}
          <Card className="border-orange-200 bg-orange-50">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
                <CardTitle className="text-orange-900">Important Eligibility Questions</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-orange-800">
              <p className="mb-2">
                You must answer all questions truthfully. Providing false information may result in denial of your application and could affect future travel to the United States.
              </p>
              <div className="bg-orange-100 p-3 rounded border border-orange-200 text-sm">
                <strong>Note:</strong> For most applicants, the correct answer to all these questions is "No". 
                If you must answer "Yes" to any question, this does not automatically disqualify you, but additional review may be required.
              </div>
            </CardContent>
          </Card>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              
              {/* Status Indicator */}
              {allAnswersNo && (
                <Card className="border-green-200 bg-green-50">
                  <CardContent className="pt-6">
                    <div className="flex items-center space-x-2 text-green-800">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-medium">All eligibility requirements appear to be met</span>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Questions */}
              <Card>
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-gray-600" />
                    <CardTitle>Security and Background Questions</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-8">
                  {QUESTIONS.map((question, index) => (
                    <div key={question.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                      <FormField
                        control={form.control}
                        name={question.id as keyof FormData}
                        render={({ field }) => (
                          <FormItem>
                            <div className="space-y-3">
                              <div>
                                <FormLabel className="text-base font-medium text-gray-900">
                                  {index + 1}. {question.text}
                                </FormLabel>
                                <p className="text-sm text-gray-600 mt-1">
                                  {question.subtext}
                                </p>
                              </div>
                              <FormControl>
                                <RadioGroup
                                  onValueChange={(value) => field.onChange(value === "true")}
                                  value={field.value ? "true" : "false"}
                                  className="flex space-x-8"
                                  data-testid={`radio-${question.id}`}
                                >
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="false" id={`${question.id}-no`} />
                                    <label htmlFor={`${question.id}-no`} className="text-sm font-medium">
                                      No
                                    </label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="true" id={`${question.id}-yes`} />
                                    <label htmlFor={`${question.id}-yes`} className="text-sm font-medium">
                                      Yes
                                    </label>
                                  </div>
                                </RadioGroup>
                              </FormControl>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Navigation */}
              <div className="flex justify-between items-center pt-6 border-t bg-white p-6 rounded-lg shadow-sm">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setLocation(`/apply/${applicationId}/travel`)}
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
                  {isSubmitting ? "Saving..." : "Continue to Review"}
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