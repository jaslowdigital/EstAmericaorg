import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home.tsx";
import Disclaimers from "@/pages/disclaimers.tsx";
import ApplicantInfo from "@/pages/applicant-info.tsx";
import PersonalInfo from "@/pages/personal-info.tsx";
import TravelInfo from "@/pages/travel-info.tsx";
import Eligibility from "@/pages/eligibility.tsx";
import Review from "@/pages/review.tsx";
import Payment from "@/pages/payment.tsx";
import Status from "@/pages/status.tsx";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/disclaimers" component={Disclaimers} />
      <Route path="/apply/:applicationId/applicant" component={ApplicantInfo} />
      <Route path="/apply/:applicationId/personal" component={PersonalInfo} />
      <Route path="/apply/:applicationId/travel" component={TravelInfo} />
      <Route path="/apply/:applicationId/eligibility" component={Eligibility} />
      <Route path="/apply/:applicationId/review" component={Review} />
      <Route path="/apply/:applicationId/payment" component={Payment} />
      <Route path="/status" component={Status} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
