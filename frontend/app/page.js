"use client";

import { useEffect, useState } from "react";

import FadeIn from "../components/animations/FadeIn";
import FloatingParticles from "../components/animations/FloatingParticles";
import Footer from "../components/layout/Footer";
import HeroSection from "../components/layout/HeroSection";
import Navbar from "../components/layout/Navbar";
import PredictButton from "../components/prediction/PredictButton";
import ResultCard from "../components/prediction/ResultCard";
import UploadArea from "../components/upload/UploadArea";
import Card from "../components/ui/Card";
import Container from "../components/ui/Container";
import GradientBackground from "../components/ui/GradientBackground";
import { detectImage } from "../services/api";

export default function HomePage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileSelect = (file) => {
    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image file.");
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResult(null);
    setError("");
  };

  const handleClearFile = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(null);
    setPreviewUrl("");
    setResult(null);
    setError("");
  };

  const handlePredict = async () => {
    if (!selectedFile || loading) {
      return;
    }

    try {
      setLoading(true);
      setError("");
      const data = await detectImage(selectedFile);
      setResult(data);
    } catch (apiError) {
      const apiMessage =
        apiError?.response?.data?.detail ||
        "Prediction failed. Make sure the backend is running and the model is uploaded.";
      setError(apiMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <GradientBackground>
      <FloatingParticles />
      <Navbar />

      <main className="relative z-10 pb-20">
        <HeroSection />

        <section id="upload" className="pt-10">
          <Container>
            <FadeIn>
              <UploadArea
                previewUrl={previewUrl}
                onFileSelect={handleFileSelect}
                onClear={handleClearFile}
              />
            </FadeIn>
          </Container>
        </section>

        <section id="predict" className="pt-10">
          <Container>
            <FadeIn delay={0.1}>
              <div className="mx-auto max-w-2xl space-y-6">
                <Card className="space-y-6 p-8">
                  <div className="space-y-2 text-center">
                    <h2 className="font-display text-2xl font-semibold text-white md:text-3xl">
                      Run AI Detection
                    </h2>
                    <p className="text-slate-300">
                      Click predict to analyze your uploaded image and get a confidence score.
                    </p>
                  </div>

                  <PredictButton
                    onClick={handlePredict}
                    disabled={!selectedFile || loading}
                    loading={loading}
                  />

                  {!selectedFile ? (
                    <p className="text-center text-sm text-slate-400">
                      Upload an image first to enable prediction.
                    </p>
                  ) : null}

                  {error ? <p className="text-center text-sm text-red-300">{error}</p> : null}
                </Card>

                <ResultCard result={result} isVisible={Boolean(result)} />
              </div>
            </FadeIn>
          </Container>
        </section>
      </main>

      <Footer />
    </GradientBackground>
  );
}
