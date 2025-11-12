'use client';

import { Card, CardContent, CardHeader } from "./card";
import { Sparkles } from "./sparkles";
import { TimelineContent } from "./timeline-animation";
import { VerticalCutReveal } from "./vertical-cut-reveal";
import { cn } from "../../lib/utils";
import { motion } from "framer-motion";
import { useRef, useState } from "react";

const plans = [
  {
    name: "Small Projects",
    description: "Perfect for quick blockchain implementations and proof-of-concepts",
    price: "100-500",
    yearlyPrice: "100-500",
    buttonText: "Get started",
    buttonVariant: "outline" as const,
    includes: [
      "Smart contract development",
      "Simple NFT deployment",
      "Basic bot implementation",
      "1-5 hours consulting"
    ],
  },
  {
    name: "Full Scale",
    description: "Complete blockchain solutions for growing businesses and advanced projects",
    price: "500+",
    yearlyPrice: "500+",
    buttonText: "Get started",
    buttonVariant: "default" as const,
    popular: true,
    includes: [
      "Full dApp development (frontend + backend)",
      "Advanced smart contract systems",
      "Multi-chain deployment & integration",
      "Comprehensive testing & security audit",
      "10-20 hours consulting & support"
    ],
  },
  {
    name: "Contract",
    description: "Dedicated full-time development with complete project ownership from concept to launch",
    price: "5000+",
    yearlyPrice: "5000+",
    buttonText: "Get started",
    buttonVariant: "outline" as const,
    includes: [
      "Full-time dedicated developer commitment",
      "End-to-end project management",
      "Custom enterprise blockchain architecture",
      "Complete infrastructure & deployment",
      "Ongoing support until project completion"
    ],
  },
];

const PricingSwitch = ({ onSwitch }: { onSwitch: (value: string) => void }) => {
  const [selected, setSelected] = useState("0");

  const handleSwitch = (value: string) => {
    setSelected(value);
    onSwitch(value);
  };

  return (
    <div className="flex justify-center">
      <div className="relative z-10 mx-auto flex w-fit rounded-full bg-slate-800/50 border border-slate-700 p-1 backdrop-blur-sm">
        <button
          onClick={() => handleSwitch("0")}
          className={cn(
            "relative z-10 w-fit h-10 rounded-full sm:px-6 px-3 sm:py-2 py-1 font-medium transition-colors",
            selected === "0" ? "text-white" : "text-gray-200",
          )}
        >
          {selected === "0" && (
            <motion.span
              layoutId="switch"
              className="absolute top-0 left-0 h-10 w-full rounded-full border-4 shadow-sm shadow-blue-600 border-blue-600 bg-gradient-to-t from-blue-500 to-blue-600"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
          <span className="relative">Monthly</span>
        </button>

        <button
          onClick={() => handleSwitch("1")}
          className={cn(
            "relative z-10 w-fit h-10 flex-shrink-0 rounded-full sm:px-6 px-3 sm:py-2 py-1 font-medium transition-colors",
            selected === "1" ? "text-white" : "text-gray-200",
          )}
        >
          {selected === "1" && (
            <motion.span
              layoutId="switch"
              className="absolute top-0 left-0 h-10 w-full rounded-full border-4 shadow-sm shadow-blue-600 border-blue-600 bg-gradient-to-t from-blue-500 to-blue-600"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
          <span className="relative">Yearly</span>
        </button>
      </div>
    </div>
  );
};

const PricingSection4 = () => {
  const [isYearly, setIsYearly] = useState(false);
  const pricingRef = useRef<HTMLDivElement>(null);

  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.4,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -20,
      opacity: 0,
    },
  };

  const togglePricingPeriod = (value: string) =>
    setIsYearly(Number.parseInt(value) === 1);

  return (
    <section id="pricing" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900">
      <TimelineContent
        animationNum={4}
        timelineRef={pricingRef}
        customVariants={revealVariants}
        className="absolute top-0 h-96 w-screen overflow-hidden [mask-image:radial-gradient(50%_50%,white,transparent)]"
      >
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#ffffff2c_1px,transparent_1px),linear-gradient(to_bottom,#3a3a3a01_1px,transparent_1px)] bg-[size:70px_80px]"></div>
        <Sparkles
          density={1800}
          direction="bottom"
          speed={1}
          color="#FFFFFF"
          className="absolute inset-x-0 bottom-0 h-full w-full [mask-image:radial-gradient(50%_50%,white,transparent_85%)]"
        />
      </TimelineContent>

      <div className="max-w-7xl mx-auto relative z-20">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            <VerticalCutReveal>
              Blockchain Development Services
            </VerticalCutReveal>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Flexible project-based pricing tailored to your blockchain needs. From quick implementations to full-scale enterprise solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {plans.map((plan, index) => (
            <TimelineContent
              key={plan.name}
              animationNum={5 + index}
              timelineRef={pricingRef}
              customVariants={revealVariants}
            >
              <Card
                className={cn(
                  "h-full flex flex-col bg-slate-800/80 backdrop-blur-sm border border-purple-900/50 shadow-lg shadow-purple-900/30",
                  plan.popular
                    ? "border-2 border-purple-400 shadow-lg shadow-purple-500/30"
                    : ""
                )}
              >
                <CardHeader className="text-center">
                  <div className="flex justify-center items-center mb-2">
                    {plan.popular && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-500/30">
                        Popular
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                    <p className="mt-2 text-slate-300">{plan.description}</p>
                  </div>
                  <div className="mt-6 text-center">
                    <div className="mt-4">
                    <span className="text-4xl font-extrabold text-white bg-gradient-to-r from-purple-400 to-indigo-300 bg-clip-text text-transparent">
                      ${plan.price}
                    </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col text-center">
                  <ul className="space-y-3 flex-1 mt-4 inline-block text-left mx-auto">
                    {plan.includes.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <svg
                          className="h-5 w-5 text-purple-400 mr-2 mt-0.5 flex-shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            stroke="#c084fc"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-slate-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TimelineContent>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection4;