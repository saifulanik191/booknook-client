import { Suspense } from "react";
import Banner from "./Component/home/banner";
import Categories from "./Component/home/categories";
import NewArrivals from "./Component/home/newarrival";
import WhyBookNook from "./Component/home/why-booknook";
import PageLoader from "./Component/PageLoader";

export default function Home() {
  return (
    <>
      <Banner />

      <Suspense
        fallback={
          <section className="border-t border-[#E7E1D2] bg-[#F7F3EA] dark:border-[#2C4636] dark:bg-[#172820]">
            <div className="page-shell py-14 sm:py-16 lg:py-20">
              <PageLoader label="Loading new arrivals" />
            </div>
          </section>
        }
      >
        <NewArrivals />
      </Suspense>

      <Categories />
      <WhyBookNook />
    </>
  );
}
