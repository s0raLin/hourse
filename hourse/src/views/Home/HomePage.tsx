import { Settings, Heart, ExternalLink } from 'lucide-react';

export default function HomePage() {
  return (
    <div> {/* 假设有背景色和容器边距 */}
      
      {/* Dev Stacks Section */}
      <section className="mt-8 mb-8">
        <div className="flex items-center gap-3 mb-4 ml-4">
          <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center">
            <Settings className="w-5 h-5 text-[#d4a373]" />
          </span>
          <h2 className="text-xl font-bold tracking-tight">Dev Stacks</h2>
        </div>
        
        <ul className="space-y-2 text-sm ml-4">
          <li className="flex items-start gap-3">
            <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center text-lg leading-none">•</span>
            <span><span className="font-bold">Languages:</span> JavaScript, TypeScript, PHP, Java, C#, SQL, Go</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center text-lg leading-none">•</span>
            <span><span className="font-bold">Frameworks:</span> Vite, React, Express, Elysia, Tailwind CSS, Bootstrap, styled-components, Motion</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center text-lg leading-none">•</span>
            <span><span className="font-bold">Tools:</span> Git, Docker, Prettier, Eslint, Babel, Grafana, Trello, Slack</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center text-lg leading-none">•</span>
            <span><span className="font-bold">IDEs:</span> Jetbrains IDEs, Visual Studio Code</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center text-lg leading-none">•</span>
            <span><span className="font-bold">Cloud, Services & Etcs:</span> Cloudflare, Railway, Netlify, AWS, Heroku, MySQL, MongoDB, Redis</span>
          </li>
        </ul>
      </section>

      {/* Personal Information Section */}
      <section>
        <div className="flex items-center gap-3 mb-4 ml-4">
          <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center">
            <Heart className="w-5 h-5 text-[#e5989b]" />
          </span>
          <h2 className="text-xl font-bold tracking-tight">Personal Information</h2>
        </div>

        <ul className="space-y-2 text-sm ml-4">
          <li className="flex items-start gap-3">
            <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center text-lg leading-none">•</span>
            <span><span className="font-bold">Pronouns:</span> he/him :~:?</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center text-lg leading-none">•</span>
            <span className="flex items-center gap-1 flex-wrap">
              <span className="font-bold">Studying:</span>
              <span>Computer Science at <strong>King Mongkut's University of Technology North Bangkok</strong></span>
              <ExternalLink className="w-4 h-4 opacity-50" />
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center text-lg leading-none">•</span>
            <span><span className="font-bold">Age:</span> 19 years old, getting older (´ • ω • `) 🍞</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center text-lg leading-none">•</span>
            <span><span className="font-bold">Lives in:</span> Bangkok, Thailand (5:51:26 PM GMT+7) ☀️</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-5 h-5 flex-shrink-0 flex items-center justify-center text-lg leading-none">•</span>
            <span><span className="font-bold">Hobbies:</span> Listening to music, watching anime, coding and sleeping ❤️</span>
          </li>
        </ul>
      </section>

    </div>
  )
}