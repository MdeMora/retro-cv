import LangButton from "@/components/LangButton";
import ThemeButton from "@/components/ThemeButton";
import WorkExperiencePanel from "@/components/WorkExperiencePanel";
import ArrowIcon from "@/icons/ArrowIcon";
import Link from "next/link";

interface HomePageProps {
  dict: any;
  showPanel: boolean;
}

const HomePage = ({ dict, showPanel }: HomePageProps) => {
  const date = new Date().getFullYear();

  return (
    <main className="p-4 min-h-screen flex justify-center items-center text-center  dark:from-gray-950  dark:to-gray-900 text-gray-90 dark:text-gray-300 bg-gradient-to-tl  from-purple-100 to-stone-50">
      <div className="max-w-xl  m-auto">
        <section className="mt-8 mb-8 dark:text-gray-100 ">
          <h1 className="font-semibold text-5xl">
            Miguel
            <span className="text-purple-600 "> de Mora</span>
          </h1>
        </section>
        <section className="mb-8">
          <p className="mb-2 text-balance text-xl">
            {dict.ima} {dict.spanish}{" "}
            <span className="font-bold text-2xl text-purple-600 ">
              {dict.fte}
            </span>{" "}
            {dict.who_cares_about}{" "}
            <span className="font-bold">{dict.design}</span> {dict.and}{" "}
            <span className="font-bold ">{dict.performance}</span>.
          </p>
          <p className="text-balance text-xl">
            {dict.section2}{" "}
            <span className="font-bold text-boomwriter ">
              <Link href="https://boomwriter.com/">BoomWriter</Link>
            </span>
            ,{" "}
            <span className="font-bold text-torii ">
              <Link href="https://torii.studio/">Torii Studio</Link>
            </span>
            ,{" "}
            <span className="font-bold text-rtve ">
              <Link href="https://www.rtve.es/lab/">RTVE lab</Link>
            </span>{" "}
            {dict.and}{" "}
            <span className="font-bold text-geek">
              <Link href="https://geek.live/">Geek</Link>
            </span>
          </p>{" "}
          <p className="mt-8 text-balance text-xl">
            {dict.rightNow}{" "}
            <span className="font-bold text-promofarma">
              <Link href="https://promofarma.com/">Promofarma</Link>
            </span>{" "}
            .
          </p>
        </section>

        <section>
          <nav className="flex gap-4 justify-center mb-4 underline text-xl">
            <Link href="mailto:miguel.work.demora@gmail.com">email</Link>
            <Link href="https://www.linkedin.com/in/mdemora/">linkedin</Link>
            <Link href="https://github.com/MdeMora">github</Link>
          </nav>
          <div className="flex max-w-100px m-auto gap-4">
            <Link
              href="?panel=work"
              className="text-gray-700 dark:text-white p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              Work Experience
            </Link>
            <ThemeButton />
            <LangButton />
          </div>
        </section>
      </div>
      <WorkExperiencePanel showPanel={showPanel} />
    </main>
  );
};

export default HomePage;
