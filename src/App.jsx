import './App.css'
import { useState } from "react";
import Footer from './components/Footer';
import Projects from './components/Projects';



function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  return (
    <>

    
    
      <div className="min-h-screen bg-[url('https://i.pinimg.com/1200x/85/67/ba/8567bab3653c77d443870bbdfc460ccd.jpg')] bg-cover bg-center bg-fixed">

        <div className="flex flex-col items-center justify-center px-6 py-10 gap-10">

          
          <div className="flex flex-col md:flex-row items-center gap-10 max-w-5xl p-8 rounded-3xl shadow-2xl bg-white/10 backdrop-blur-xl border border-white/20">

            <div>
              <img
                src="https://i.pinimg.com/1200x/30/a0/c6/30a0c67e593e884acd79073ed84ca11d.jpg"
                alt="Taso"
                className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <div className="text-center md:text-left">
              <h1 className="text-5xl md:text-7xl font-bold text-blue-900">
                Nice to meet you!
              </h1>

              <h1 className="text-5xl md:text-7xl font-bold mt-2 text-blue-900">
                I am{" "}
                <span className="underline decoration-green-400">
                  Taso
                </span>
              </h1>

              <h6 className="text-sm md:text-base text-blue-800 mt-6 max-w-md">
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Dolorem, nisi.
              </h6>

              <h5 className="text-sm md:text-base font-medium mt-6 text-blue-700">
                <a
                  href="https://github.com/PataraVampiri"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-green-400 hover:text-blue-800 transition"
                >
                  contact me
                </a>
              </h5>
            </div>

          </div>

          
          <div className="max-w-5xl w-full p-4 sm:p-6 md:p-8 rounded-3xl shadow-2xl bg-white/10 backdrop-blur-xl border border-white/20">

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-center text-blue-900">

              <div><h3 className="font-bold">HTML</h3><p>3 Years</p></div>
              <div><h3 className="font-bold">JavaScript</h3><p>2 Years</p></div>
              <div><h3 className="font-bold">CSS</h3><p>3 Years</p></div>
              <div><h3 className="font-bold">React</h3><p>1 Year</p></div>
              <div><h3 className="font-bold">Accessibility</h3><p>4 Years</p></div>
              <div><h3 className="font-bold">Sass</h3><p>1 Year</p></div>

            </div>
          </div>

        
          <Projects />
          <Footer />

        </div>
      </div>
    </>
  );
}

export default App;