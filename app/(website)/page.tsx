export default function Home() {

  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr] font-sans">
      <div className="w-full xl:flex py-5 md:py-10 px-8 md:px-15 overflow-y-auto">
        <div className="w-full xl:w-1/3 md:py-4 md:pe-4">
          <h1 className="text-2xl text-main mb-4 font-bold">Hey!</h1>
          <p className="text-base font-light w-full mb-5">I am a front end developer. I believe great products come from clean foundations and kind conversations. I focus on clarity, consistency, and making complex ideas feel simple and approachable.</p>
          <h1 className="text-xl font-bold mb-4 uppercase">Professional Journey</h1>
          <ul>
            <li className="my-4">
              <h3 className="text-base font-bold mb-1">Front end developer</h3>
              <p className="text-sm font-light">Tuna Software Solutions<span className="text-sub"> - Jan 2023 to present</span> </p>
            </li>
            <li className="my-4">
              <h3 className="text-base font-bold mb-1">UI developer</h3>
              <p className="text-sm font-light">Airpay Payment Services<span className="text-sub"> - Jun 2020 to Dec 2022</span></p>
            </li>
            <li className="my-4">
              <h3 className="text-base font-bold mb-1">Software developer</h3>
              <p className="text-sm font-light">Emart Software Solutions<span className="text-sub"> - Jun 2016 to Mar 2017</span> </p>
            </li>
            <li className="my-4">
              <h3 className="text-base font-bold mb-1">UI developer</h3>
              <p className="text-sm font-light">Capacity Software Solutions<span className="text-sub"> - Aug 2015 to Apr 2016</span></p>
            </li>
            <li className="my-4">
              <h3 className="text-base font-bold mb-1">UI developer</h3>
              <p className="text-sm font-light">CSSInfos Technologies LLP<span className="text-sub"> - Aug 2013 to May 2015</span></p>
            </li>
          </ul>
        </div>
        <div className="w-full xl:w-2/3 py-5 xl:p-4">
          <h1 className="text-xl font-bold mb-5 xl:ps-10 xl:pe-2">My Daily Drivers</h1>
          <div className="flex flex-wrap">
            <div className="w-full md:w-1/2 xl:ps-10 xl:pe-2">
              <h3 className="text-base font-bold text-sub mb-2">🌐 Core Web Technologies</h3>
              <ul className="flex flex-wrap gap-2 mb-8">
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">HTML</li>
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">CSS</li>
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">Javascript</li>
              </ul>
              <h3 className="text-base font-bold text-sub mb-2">⚛️ Frontend Frameworks & Libraries</h3>
              <ul className="flex flex-wrap gap-2 mb-8">
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">React Js</li>
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">Next Js</li>
              </ul>
              <h3 className="text-base font-bold text-sub mb-2">🧠 State Management</h3>
              <ul className="flex flex-wrap gap-2 mb-8">
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">Redux</li>
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">Zustand</li>
              </ul>
              <h3 className="text-base font-bold text-sub mb-2">🧩 Styling & UI Frameworks</h3>
              <ul className="flex flex-wrap gap-2 mb-8">
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">Tailwind CSS</li>
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">Material UI</li>
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">Bootstrap</li>
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">Sass (SCSS)</li>
              </ul>
              <h3 className="text-base font-bold text-sub mb-2">🧑‍💻 Version Control & Collaboration</h3>
              <ul className="flex flex-wrap gap-2 mb-8">
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">GitHub</li>
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">GitLab</li>
              </ul>
            </div>
            <div className="w-full md:w-1/2 md:ps-3 md:pe-2">
              <h3 className="text-base font-bold text-sub mb-2">🔧 Build Tools & Package Management</h3>
              <ul className="flex flex-wrap gap-2 mb-8">
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">Vite</li>
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">npm</li>
              </ul>
              <h3 className="text-base font-bold text-sub mb-2">🔗 API & Data Handling</h3>
              <ul className="flex flex-wrap gap-2 mb-8">
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">REST APIs</li>
              </ul>
              <h3 className="text-base font-bold text-sub mb-2">📊 Data Visualization</h3>
              <ul className="flex flex-wrap gap-2 mb-8">
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">Chart.js</li>
              </ul>
              <h3 className="text-base font-bold text-sub mb-2">🧪 Language & Type System</h3>
              <ul className="flex flex-wrap gap-2 mb-8">
                <li className="py-1 px-4 bg-violet text-sm rounded-[10px]">TypeScript</li>
              </ul>
            </div></div>
        </div>
      </div>
    </div>

  );
}
