import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { RivePreview } from "@/components/rive-preview";

export default function Home() {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <RivePreview />
      <Footer />
    </div>
  );
}
