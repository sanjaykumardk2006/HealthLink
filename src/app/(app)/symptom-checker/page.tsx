import { SymptomCheckerClient } from './symptom-checker-client';

export const metadata = {
  title: 'AI Symptom Checker',
  description: 'Describe your symptoms to get preliminary health information and recommendations.',
};

export default function SymptomCheckerPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1.5">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          AI Symptom Checker
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          Describe your symptoms in detail below. Our AI tool will provide preliminary health information, potential causes, and recommendations. 
          <strong className="font-medium text-destructive"> This is not a medical diagnosis.</strong> Always consult a healthcare professional for medical advice.
        </p>
      </div>
      <SymptomCheckerClient />
    </div>
  );
}
