import { motion } from "framer-motion";
import {
  IconBrandLinkedin,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FeatureGrid } from "@/components/FeatureGrid";
import { LiquidBackground } from "@/components/LiquidBackground";
import { LiquidGlass } from "@/components/LiquidGlass";
import { ProgressSection } from "@/components/ProgressSection";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-white">
      <LiquidBackground />

      <div className="pointer-events-none fixed inset-0 -z-[5] overflow-hidden" aria-hidden="true">
        <motion.div
          className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-ats-red/10 blur-[100px]"
          animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-16 bottom-1/4 h-96 w-96 rounded-full bg-ats-red/8 blur-[120px]"
          animate={{ x: [0, -50, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <motion.header
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mb-10 flex items-center justify-between sm:mb-14"
        >
          <div className="flex items-center gap-3">
            <motion.img
              src="/logo-full.png"
              alt="Annhurst Transport Services"
              className="h-10 w-10 object-contain sm:h-12 sm:w-12"
              whileHover={{ scale: 1.05, rotateY: 15 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            />
            <div className="hidden sm:block">
              <p className="text-sm font-semibold tracking-wide text-white">Annhurst Transport Services</p>
              <p className="text-xs text-white/45">Staff Portal Upgrade</p>
            </div>
          </div>
          <Badge variant="glass" className="gap-1.5 px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ats-red-light opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ats-red-light" />
            </span>
            Under construction
          </Badge>
        </motion.header>

        <section className="mb-12 flex flex-1 flex-col items-center text-center sm:mb-16">
          <motion.div
            custom={0.1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="hero-perspective mb-8 sm:mb-10"
          >
            <LiquidGlass className="rounded-3xl px-6 py-8 sm:px-10 sm:py-10" intensity={10}>
              <motion.img
                src="/logo-full.png"
                alt="Annhurst Transport Services logo"
                className="mx-auto h-24 w-auto max-w-[280px] object-contain sm:h-32 md:h-36"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              />
            </LiquidGlass>
          </motion.div>

          <motion.div
            custom={0.25}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="max-w-3xl space-y-5"
          >
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              <span className="bg-gradient-to-r from-white via-white to-white/70 bg-clip-text text-transparent">
                Something better
              </span>
              <br />
              <span className="bg-gradient-to-r from-ats-red-light via-ats-red to-ats-red-dark bg-clip-text text-transparent">
                is on the way
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
              We&apos;re rebuilding the Annhurst Transport Services staff portal with a faster,
              more secure, and more intuitive experience. Thank you for your patience while we
              prepare the next chapter of your daily tools.
            </p>
          </motion.div>

          <motion.div
            custom={0.4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Button size="lg" asChild>
              <a href="mailto:dutibe@annhurst-gsl.com">
                <IconMail className="h-4 w-4" stroke={1.5} />
                Contact Support
              </a>
            </Button>
            <Button variant="glass" size="lg" asChild>
              <a href="#progress">
                View Progress
              </a>
            </Button>
          </motion.div>
        </section>

        <motion.section
          custom={0.5}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          id="progress"
          className="mb-12 scroll-mt-24 sm:mb-16"
        >
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <LiquidGlass className="rounded-3xl" intensity={8}>
              <div className="p-6 sm:p-8">
                <ProgressSection />
              </div>
            </LiquidGlass>

            <LiquidGlass className="rounded-3xl" intensity={8}>
              <div className="flex h-full flex-col justify-center p-6 sm:p-8">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-ats-red-light/80">
                  For our staff
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                  Your workspace is being reimagined
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/55 sm:text-base">
                  The upgraded portal will bring clearer navigation, improved mobile access, and
                  tools designed around the way Annhurst teams operate every day. Existing
                  credentials will continue to work once the launch is complete.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-white/60">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ats-red-light" />
                    No action required from staff at this time
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ats-red-light" />
                    Updates will be shared before go-live
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ats-red-light" />
                    Current systems remain available until migration
                  </li>
                </ul>
              </div>
            </LiquidGlass>
          </div>
        </motion.section>

        <section className="mb-12 sm:mb-16">
          <motion.div
            custom={0.6}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mb-8 text-center"
          >
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">What&apos;s coming</h2>
            <p className="mt-2 text-sm text-white/50 sm:text-base">
              A preview of the improvements being built for Annhurst staff
            </p>
          </motion.div>
          <FeatureGrid />
        </section>

        <motion.footer
          custom={0.7}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-auto border-t border-white/5 pt-8"
        >
          <LiquidGlass className="rounded-2xl" intensity={6} enableTilt={false}>
            <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-white">Annhurst Transport Services</p>
                <p className="text-xs text-white/45">
                  © {new Date().getFullYear()} All rights reserved.
                </p>
              </div>

              <div className="flex flex-col gap-3 text-sm text-white/55 sm:items-end">
                <div className="flex items-center gap-2">
                  <IconMapPin className="h-4 w-4 text-ats-red-light/70" stroke={1.5} />
                  <span>Nigeria</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconPhone className="h-4 w-4 text-ats-red-light/70" stroke={1.5} />
                  <span>Support available during business hours</span>
                </div>
                <div className="flex items-center gap-4 pt-1">
                  <a
                    href="mailto:dutibe@annhurst-gsl.com"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <IconMail className="h-4 w-4" stroke={1.5} />
                    dutibe@annhurst-gsl.com
                  </a>
                  <a
                    href="#"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                    aria-label="LinkedIn"
                  >
                    <IconBrandLinkedin className="h-4 w-4" stroke={1.5} />
                  </a>
                </div>
              </div>
            </div>
          </LiquidGlass>
        </motion.footer>
      </main>
    </div>
  );
}
