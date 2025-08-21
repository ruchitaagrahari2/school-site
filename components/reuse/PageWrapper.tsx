import React from "react";
import SectionWrapper from "./SectionWrapper";
import imagesLinks from "@/strings/imagesLinks";

const PageWrapper = ({ text }: { text: string }) => {
  const { hero } = imagesLinks;

  return (
    <SectionWrapper>
      <div
        className="h-80 flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${hero.heroOne})` }}
      >
        <div className="container mx-auto text-6xl z-40 text-white"><p>{text}</p></div>
        <div className="absolute bg-black/40 w-full h-full z-2" />
      </div>
    </SectionWrapper>
  );
};

export default PageWrapper;
