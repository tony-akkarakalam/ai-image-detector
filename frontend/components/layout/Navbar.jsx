"use client";

import Container from "../ui/Container";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#03060f]/70 backdrop-blur-xl">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          <a href="#" className="font-display text-lg font-bold tracking-wide text-cyan-200">
            AI Image Detector
          </a>

          <div className="flex items-center gap-6 text-sm text-slate-300">
            <a className="transition hover:text-white" href="#upload">
              Upload
            </a>
            <a className="transition hover:text-white" href="#predict">
              Predict
            </a>
          </div>
        </nav>
      </Container>
    </header>
  );
}
