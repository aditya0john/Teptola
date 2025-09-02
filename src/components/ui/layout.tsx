import { type PropsWithChildren } from "react";

function Layout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen h-full relative bgrnd select-none font-sans">
      <div className="flex items-center justify-center w-full h-12">
        <p className="text-[#FFF] text-xl md:text-4xl font-bold">
          CURRENT WEATHER
        </p>
      </div>
      <main className="container mx-auto md:px-8">{children}</main>
    </div>
  );
}

export default Layout;
