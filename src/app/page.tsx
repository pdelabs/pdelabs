import { Toaster } from "@/components/ui/toaster";
import Header from "@/components/Header/Header";
import HomeSection from "@/sections/Home/Home";
import Build from "@/sections/Build/Build";
import AgentSim from "@/sections/AgentSim/AgentSim";
import Security from "@/sections/Security/Security";
import Process from "@/sections/Process/Process";
import Proof from "@/sections/Proof/Proof";
import Contact from "@/sections/Contact/Contact";
import Water from "@/components/Water/Water";
import Waves from "@/components/SunsetContainer/Waves/Waves";
import Box from "@/components/Box/Box";

/** One evening in Punta: sunset (AI), night at the lighthouse (security), back to the beach. */
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Toaster />
      <Header />
      <HomeSection />
      <Water>
        <Build />
        <AgentSim />
      </Water>
      <Security />
      <Water>
        <Process />
        <Proof />
        <Waves />
        <Box pt="5rem">
          <Contact />
        </Box>
      </Water>
    </main>
  );
}
