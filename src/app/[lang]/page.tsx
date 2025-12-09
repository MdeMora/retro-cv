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
}: {
  params: Promise<{ lang: string }>;
}) {
  const dict = await getDictionary((await params).lang as string);

  return <HomePage dict={dict} />;
}

export default LangPage;
