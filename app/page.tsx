import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-100 flex items-center justify-center">
        <h1 className="text-3xl font-bold text-blue-600">
          Welcome to GyanGanga 🚀
        </h1>
      </main>
    </>
  );
}
