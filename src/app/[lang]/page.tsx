import HomePage from "@/containers/HomePage";
import { getDictionary } from "./dictionaries";

export async function generateStaticParams() {
  const langs = [{ lang: "es" }, { lang: "en" }];

  return langs.map(({ lang }) => ({
    lang,
  }));
}

async function LangPage({
  params,
  searchParams,
}: {
  params: { lang: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const dict = await getDictionary(params.lang as string);
  const showPanel = (searchParams.panel as string) === "work";

  return <HomePage dict={dict} showPanel={showPanel} />;
}

export default LangPage;
