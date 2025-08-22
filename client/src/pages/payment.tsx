import { useState } from "react";
import { useLocation, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { CreditCard, Shield, CheckCircle } from "lucide-react";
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

export default function Payment() {
  const [, setLocation] = useLocation();
  const { applicationId } = useParams();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      setPaymentComplete(true);
      
      // Generate application number
      const applicationNumber = `US${Date.now().toString().slice(-8)}`;
      console.log("Payment successful, application number:", applicationNumber);
      
      // Redirect to success page after a moment
      setTimeout(() => {
        setLocation(`/status?id=${applicationId}&number=${applicationNumber}`);
      }, 3000);
    } catch (error) {
      console.error("Payment error:", error);
    } finally {
      setIsProcessing(false);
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

  if (paymentComplete) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="border-green-200 bg-green-50">
              <CardContent className="pt-6 pb-8">
                <div className="flex flex-col items-center space-y-4">
                  <CheckCircle className="w-16 h-16 text-green-600" />
                  <h1 className="text-2xl font-bold text-green-900">Payment Successful!</h1>
                  <p className="text-green-800">
                    Your ESTA application has been submitted and payment processed successfully.
                  </p>
                  <p className="text-sm text-green-700">
                    Redirecting you to check your application status...
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <StepIndicator currentStep={7} totalSteps={7} steps={STEPS} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto space-y-6">
          
          {/* Payment Summary */}
          <Card className="border-green-200 bg-green-50">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <CreditCard className="w-5 h-5 text-green-600" />
                <CardTitle className="text-green-900">Payment Required</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="text-green-800">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium text-lg">ESTA Application Fee</p>
                  <p className="text-sm">U.S. Government processing fee</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-2xl" data-testid="text-payment-amount">$21.00</p>
                  <p className="text-sm">USD</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Payment Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Payment Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  
                  {/* Credit Card Form */}
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        data-testid="input-card-number"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiryDate">Expiry Date</Label>
                        <Input
                          id="expiryDate"
                          placeholder="MM/YY"
                          data-testid="input-expiry"
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          data-testid="input-cvv"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="cardName">Cardholder Name</Label>
                      <Input
                        id="cardName"
                        placeholder="John Smith"
                        data-testid="input-cardholder-name"
                      />
                    </div>
                  </div>

                  <Separator />

                  {/* Billing Address */}
                  <div className="space-y-4">
                    <h4 className="font-medium">Billing Address</h4>
                    
                    <div>
                      <Label htmlFor="billingAddress">Address</Label>
                      <Input
                        id="billingAddress"
                        placeholder="123 Main Street"
                        data-testid="input-billing-address"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="billingCity">City</Label>
                        <Input
                          id="billingCity"
                          placeholder="London"
                          data-testid="input-billing-city"
                        />
                      </div>
                      <div>
                        <Label htmlFor="billingPostal">Postal Code</Label>
                        <Input
                          id="billingPostal"
                          placeholder="SW1A 1AA"
                          data-testid="input-billing-postal"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Security Info */}
            <div>
              <Card className="h-fit">
                <CardHeader>
                  <div className="flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    <CardTitle className="text-sm">Secure Payment</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="text-sm text-gray-600">
                  <div className="space-y-3">
                    <div>
                      <p className="font-medium text-gray-900">256-bit SSL Encryption</p>
                      <p>Your payment information is fully encrypted and secure.</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Government Processing</p>
                      <p>This payment goes directly to the U.S. Department of Homeland Security.</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">No Hidden Fees</p>
                      <p>$21.00 is the total cost. No additional charges.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="mt-4 bg-yellow-50 border-yellow-200">
                <CardContent className="pt-6">
                  <div className="text-center text-sm text-yellow-800">
                    <p className="font-medium mb-2">Important Notice</p>
                    <p>Payment is required to complete your ESTA application. Your application will not be processed until payment is received.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center pt-6 border-t bg-white p-6 rounded-lg shadow-sm">
            <Button
              type="button"
              variant="outline"
              onClick={() => setLocation(`/apply/${applicationId}/review`)}
              data-testid="button-back"
              disabled={isProcessing}
            >
              Back to Review
            </Button>
            
            <Button
              onClick={handlePayment}
              disabled={isProcessing}
              className="bg-green-600 hover:bg-green-700 px-8"
              data-testid="button-pay"
            >
              {isProcessing ? "Processing Payment..." : "Pay $21.00"}
            </Button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}