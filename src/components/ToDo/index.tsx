import TodoApp from './components/TodoApp';

export default function Todo() {
  return (
    <main className="min-h-screen w-full bg-linear-to-br from-indigo-900 via-purple-900 to-pink-900 py-12 px-4 flex items-start justify-center overflow-x-hidden">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      <div className="relative z-10 w-full">
        <TodoApp />
      </div>
    </main>
  );
}
