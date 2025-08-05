export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <img
        src="/profile.jpg"
        alt="My profile picture"
        className="w-40 h-40 rounded-full border-4 border-blue-500"
      />
      <h1 className="text-4xl font-bold text-blue-700 mt-6">Hi, I’m Miracle Osang</h1>
      <p className="text-lg text-gray-700 mt-3 text-center max-w-md">
        I’m a frontend developer in training, learning to build awesome websites using Next.js, Tailwind, and React. Welcome to my portfolio!
      </p>
    </main>
  );
}
