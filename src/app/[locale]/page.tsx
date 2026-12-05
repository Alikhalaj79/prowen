import Header from "@/components/header/Header";
import Hero from "@/components/hero/Hero";
import Partners from "@/components/partners/Partners";
import Services from "@/components/services/Services";
import Paperwork from "@/components/paperwork/Paperwork";
import Events from "@/components/events/Events";
import Organized from "@/components/organized/Organized";
import Stats from "@/components/stats/Stats";
import Cta from "@/components/Cta";
import Faq from "@/components/Faq";
import Footer from "@/components/footer/Footer";

export default async function Page(props: any) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const locale = params.locale;

  return (
    <div id="wrapper" lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <Header locale={locale} />
      <Hero locale={locale} />
      <Partners locale={locale} />
      <Services locale={locale} />
      <Paperwork locale={locale} />
      <Events locale={locale} status={searchParams.status} />
      <Organized locale={locale} />
      <Stats locale={locale} />
      <Cta locale={locale} />
      <Faq locale={locale} open={searchParams.faq} />
      <Footer locale={locale} />
    </div>
  );
}
