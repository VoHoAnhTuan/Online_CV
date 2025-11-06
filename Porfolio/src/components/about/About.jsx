import React from "react";

const About = () => {
  return (
    <>
      <section
        id="about"
        className="bg-white dark:bg-slate-800 dark:text-white"
      >
        <div className="container md:w-[70%] sm:py-16 py-10">
          <div className="grid items-center gap-4 grid-cols-1 sm:grid-cols-2">
            <div className="relative font-bold mx-auto">
              <div className="text-6xl xl:text-8xl font-bold text-black/5 dark:text-gray-700">
                ABOUT
              </div>
              <h1 className="absolute top-1/3 text-3xl translate-x-8 -translate-y-2 lg:text-4xl lg:translate-x-4 lg:-translate-y-3 xl:text-6xl">
                About me
              </h1>
            </div>
            <div className="text-slate-500">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae
                velit nam incidunt soluta, inventore fuga ad reprehenderit quasi
                officia repudiandae eius, aliquam doloremque illum consequuntur
                qui veniam, iusto nisi temporibus.
              </p>{" "}
              <br />
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Quaerat illum, eos excepturi pariatur repudiandae dolore
                praesentium laboriosam architecto aperiam. Quidem dignissimos
                cumque vel, at quos minima totam nobis natus quo?
              </p>
              <div>
                <a href="#" className="primary-btn inline-block my-6 mr-6">{" "}Download Resume</a>
                <a href="mailto:hoanhtuan.vo@gmail.com" className="outline-btn inline-block my-6 mr-6">{" "}Contact</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
