import Image from "next/image";

export default function Home() {
  return (
    <div>
      <div
        id="home"
        className="h-screen flex items-center justify-center bg-gray-100"
      >
        <h1 className="text-4xl font-bold">Welcome to PawHub 🐾</h1>
      </div>

      <div
        id="services"
        className="h-screen flex items-center justify-center bg-blue-100"
      >
        <h2 className="text-3xl font-semibold">Our Services</h2>
      </div>

      <div
        id="aboutus"
        className="h-screen flex items-center justify-center bg-green-100"
      >
        <h2 className="text-3xl font-semibold">About Us</h2>
      </div>

      <div
        id="contact"
        className="h-screen flex items-center justify-center bg-yellow-100"
      >
        <h2 className="text-3xl font-semibold">Contact Us</h2>
      </div>
    </div>
  );
}
