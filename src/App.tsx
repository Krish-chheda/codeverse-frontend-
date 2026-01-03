import { HeroSection } from "@/components/ui/hero-section-with-smooth-bg-shader";
import { AuthComponent } from "@/components/ui/sign-up";
import { useState } from "react";

export default function App() {
  const [showSignUp, setShowSignUp] = useState(false);

  if (showSignUp) {
    return <AuthComponent />;
  }

  return (
    <HeroSection 
      distortion={1.2}
      speed={0.8}
      onButtonClick={() => setShowSignUp(true)}
    />
  );
}
