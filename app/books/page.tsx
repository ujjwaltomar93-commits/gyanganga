export default function BooksPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Available Books 📚
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border rounded-lg p-4 shadow">
          <h2 className="text-xl font-semibold">Atomic Habits</h2>
          <p>Author: James Clear</p>
          <p>Status: Exchange</p>
        </div>

        <div className="border rounded-lg p-4 shadow">
          <h2 className="text-xl font-semibold">Rich Dad Poor Dad</h2>
          <p>Author: Robert Kiyosaki</p>
          <p>Status: Free</p>
        </div>

        <div className="border rounded-lg p-4 shadow">
          <h2 className="text-xl font-semibold">Bhagavad Gita</h2>
          <p>Author: Vyasa</p>
          <p>Status: Exchange</p>
        </div>
      </div>
    </main>
  );
}
