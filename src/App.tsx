import constructionImg from './assets/coming-soon.svg'

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center px-6 py-16">

      {/* Illustration — fades in then floats */}
      <div
        className="animate-fade-in w-full max-w-md"
        style={{ animationDelay: '0s' }}
        onAnimationEnd={(e) => {
          // once fade-in completes, hand off to the float loop
          const el = e.currentTarget
          el.style.opacity = '1'
          el.classList.remove('animate-fade-in')
          el.classList.add('animate-float')
        }}
      >
        <img
          src={constructionImg}
          alt="Building a website illustration"
          className="w-full h-auto"
          draggable={false}
        />
      </div>

      {/* Text */}
      <div
        className="animate-fade-in mt-10 flex flex-col items-center gap-3 text-center"
        style={{ animationDelay: '0.25s' }}
      >
        <span className="text-xs tracking-[0.2em] uppercase font-medium text-stone-400">
          vkay.online
        </span>

        {/* Typewriter heading */}
        <h1 className="typewriter text-4xl sm:text-5xl font-bold text-stone-800">
          Under Construction
        </h1>

        <p
          className="animate-fade-in text-base sm:text-lg text-stone-500"
          style={{ animationDelay: '2.6s' }}
        >
          Back soon. Building things.
        </p>
      </div>

    </div>
  )
}
