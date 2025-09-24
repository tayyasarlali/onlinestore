export default function BookstorePage() {
  return (
    <main className="p-8 mx-auto max-w-5xl font-sans space-y-20">

      {/* Hero */}
      <section className="text-center">
        <h1 className="text-5xl font-bold">ReadMore Bookstore</h1>
        <p className="text-gray-600">Discover your next great read.</p>
        <img
          src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=900"
          alt="Books"
          className="mx-auto mt-6 rounded-xl shadow-lg"
        />
      </section>

      {/* Featured Books */}
      <section>
        <h2 className="mb-6 text-3xl font-semibold text-center">Featured Books</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          <div className="p-4 rounded-lg shadow">
            <img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400" className="mb-2 rounded"/>
            <h3 className="font-semibold">The Adventure</h3>
          </div>
          <div className="p-4 rounded-lg shadow">
            <img src="https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400" className="mb-2 rounded"/>
            <h3 className="font-semibold">Romantic Tales</h3>
          </div>
          <div className="p-4 rounded-lg shadow">
            <img src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400" className="mb-2 rounded"/>
            <h3 className="font-semibold">Science & Future</h3>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section>
        <h2 className="mb-6 text-3xl font-semibold text-center">Contact Us</h2>
        <form className="mx-auto max-w-md space-y-4">
          <input type="text" placeholder="Name" className="p-2 w-full border rounded"/>
          <input type="email" placeholder="Email" className="p-2 w-full border rounded"/>
          <button className="px-4 py-2 w-full text-white bg-purple-600 rounded">Send</button>
        </form>
      </section>
    </main>
  );
}
