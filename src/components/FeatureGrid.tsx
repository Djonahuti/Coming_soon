import { motion } from "framer-motion";
import {
  IconBolt,
  IconShieldCheck,
  IconSparkles,
  IconTruck,
} from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { LiquidGlass } from "@/components/LiquidGlass";

const features = [
  {
    icon: IconTruck,
    title: "Fleet Operations",
    description: "Streamlined dispatch and route management for your daily workflows.",
  },
  {
    icon: IconShieldCheck,
    title: "Secure Access",
    description: "Enhanced authentication and role-based permissions for all staff.",
  },
  {
    icon: IconBolt,
    title: "Faster Performance",
    description: "A rebuilt platform designed for speed, reliability, and clarity.",
  },
  {
    icon: IconSparkles,
    title: "Modern Experience",
    description: "A refreshed interface built around how your team actually works.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.8 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function FeatureGrid() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      {features.map((feature) => (
        <motion.div key={feature.title} variants={item}>
          <LiquidGlass className="h-full rounded-2xl" intensity={8}>
            <Card className="h-full border-0 bg-transparent shadow-none">
              <CardContent className="flex h-full flex-col gap-4 p-5 sm:p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ats-red/15 ring-1 ring-ats-red/25">
                  <feature.icon className="h-5 w-5 text-ats-red-light" stroke={1.5} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-base font-semibold text-white">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-white/55">
                    {feature.description}
                  </p>
                </div>
                <Badge variant="glass" className="mt-auto w-fit">
                  In development
                </Badge>
              </CardContent>
            </Card>
          </LiquidGlass>
        </motion.div>
      ))}
    </motion.div>
  );
}
