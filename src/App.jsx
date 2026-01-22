import { useState } from "react";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";
import StepIndicator from "./components/StepIndicator";

export default function App() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    email: "",
    gender: "",
    address1: "",
    address2: "",
    country: "",
    city: ""
  });

  return (
    <main className="container">
      <h1>Multi-Step Registration</h1>
      <StepIndicator step={step} />

      {step === 1 && (
        <Step1
          formData={formData}
          setFormData={setFormData}
          next={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <Step2
          formData={formData}
          setFormData={setFormData}
          next={() => setStep(3)}
          back={() => setStep(1)}
        />
      )}

      {step === 3 && (
        <Step3
          formData={formData}
          back={() => setStep(2)}
        />
      )}
    </main>
  );
}
