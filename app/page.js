import ObjectDetector from "@/components/ObjectDetector";

export default function Home() {
  return (
    <div className="flex flex-col w-full items-center p-8 min-h-screen">
      <h1 className="text-6xl font-extrabold text-center  bg-gradient-to-b from-white via-gray-300 to-gray-700 text-transparent bg-clip-text tracking-tighter">Theif Detection Alarm</h1>
      <ObjectDetector />
    </div>
  );
}
