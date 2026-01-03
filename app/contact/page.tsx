export default function ContactPage() {
  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Contact Us 📩
      </h1>

      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-2 rounded"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-2 rounded"
        />

        <textarea
          placeholder="Message (Book request / exchange)"
          className="w-full border p-2 rounded"
          rows={4}
        ></textarea>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Send Message
        </button>
      </form>
    </main>
  );
}
