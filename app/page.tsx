import PageSectionOne from "./pageSection/pageSectionOne";
import PageSectionTwo from "./pageSection/pageSectionTwo";

export default function Home() {
  return (
    <main className="flex-1">
      <PageSectionOne />
      <PageSectionTwo />
    </main>
  );
}
