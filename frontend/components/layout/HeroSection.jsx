"use client";

import FadeIn from "../animations/FadeIn";
import Container from "../ui/Container";
import ScaleHover from "../animations/ScaleHover";

export default function HeroSection() {
  return (
    <section className="relative pt-16 md:pt-24">
      <Container>
        <FadeIn>
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-4 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-1 text-xs uppercase tracking-[0.25em] text-cyan-100">
              AI SaaS Detector
            </p>

            <h1 className="font-display text-4xl font-extrabold leading-tight text-white md:text-6xl">
              Detect AI-Generated Images in Seconds
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 md:text-lg">
              Upload any image to instantly classify whether it is AI-generated or a real photograph,
              with confidence scoring powered by TensorFlow.
            </p>

            <div className="mt-10 flex justify-center">
              <ScaleHover>
                <a
                  href="#upload"
                  className="rounded-full border border-cyan-300/40 bg-cyan-300/15 px-6 py-3 text-sm font-semibold text-cyan-50 transition hover:bg-cyan-300/25"
                >
                  Start Detection
                </a>
              </ScaleHover>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
