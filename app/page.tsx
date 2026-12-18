import { getCountries } from "libphonenumber-js/min";
import { Landing } from "./landing";

export default function Home() {
  // Produce the same names and sort order for every browser during hydration.
  const names = new Intl.DisplayNames(["en"], { type: "region" });
  const countries = getCountries()
    .map((code) => ({ code, name: names.of(code) ?? code }))
    .sort((a, b) => a.name.localeCompare(b.name, "en"));

  return <Landing countries={countries} />;
}
