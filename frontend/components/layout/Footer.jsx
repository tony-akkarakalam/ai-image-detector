import Container from "../ui/Container";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 py-8">
      <Container>
        <div className="space-y-2 text-center text-sm text-slate-400">
          <p>© {new Date().getFullYear()} AI Image Detector. Built with Next.js, FastAPI, and TensorFlow.</p>
          <p className="text-slate-300">Created by Antony Joe</p>
        </div>
      </Container>
    </footer>
  );
}