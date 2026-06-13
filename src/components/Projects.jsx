import React from 'react'

function Projects() {
  const projects = [
    {
      title: "Project 10",
      image: "http://localhost:5173/1c15ac1f-3e51-4ed0-a589-8f5b95980a86%20(3).jpg",
      live: "https://homework10-one-phi.vercel.app/",
      code: "https://github.com/PataraVampiri/homework10",
    },
    {
      title: "Project 11",
      image:
        "http://localhost:5173/18021a95-8824-45f7-bee3-898932bc193f.jpg",
      live: "https://homework-11-vzz2.vercel.app/",
      code: "https://github.com/PataraVampiri/homework_11",
    },
    {
      title: "Project 7",
      image:
        "http://localhost:5173/a0b408a8-a5ea-4e81-a979-c75457a069d1.jpg",
      live: "https://homework7-mu.vercel.app/",
      code: "https://github.com/PataraVampiri/homework7",
    },
    {
      title: "Project 2",
      image:
        "http://localhost:5173/786de3d8-4107-4109-8c66-ef6ada8a6f20.jpg",
      live: "https://homework-2-beta.vercel.app/",
      code: "https://github.com/PataraVampiri/homework_2",
    },
    {
      title: "Project 3",
      image:
        "http://localhost:5173/4f3be2f2-f11f-4e1f-831d-dbf750eefa27.jpg",
      live: "https://homework-3-psi.vercel.app/",
      code: "https://github.com/PataraVampiri/homework_3",
    },
    {
      title: "Project 4",
      image:
        "http://localhost:5173/09a94cbf-0477-4599-88a9-609a86784936.jpg",
      live: "https://homework-4-theta.vercel.app/",
      code: "https://github.com/PataraVampiri/homework_4",
    },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-blue-900 mb-12">
            My Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-3xl shadow-xl group"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-72 object-cover transition-all duration-500 group-hover:blur-[1px] group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center gap-4">
                  <h3 className="text-white text-2xl font-bold">
                    {project.title}
                  </h3>

                  <div className="flex gap-3">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2 bg-green-500 rounded-xl text-white hover:bg-green-600 transition"
                    >
                      View Project
                    </a>

                    <a
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className=" text-green-500 px-5 py-2 bg-white rounded-xl text-black hover:bg-gray-200 transition"
                    >
                      View Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;