import React from "react";

export function SubBanner() {
  return (
    <section className="relative w-full h-[760px] overflow-hidden bg-black">
      {/* VIDEO BACKGROUND */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source
          src="/file%20anh/mixkit-woman-pastry-chef-pouring-a-mixture-into-baking-molds-50033-hd-ready.mp4"
          type="video/mp4"
        />
      </video>

      {/* LỚP PHỦ */}
      <div className="absolute inset-0 bg-black/30 z-[1]"></div>

      {/* CONTENT */}
      <div className="absolute inset-0 z-10 flex items-end pointer-events-none">
        <div className="w-full px-8 md:px-[60px] pb-14 md:pb-[65px] text-white">
          <p className="!text-white text-sm md:text-base font-semibold tracking-wide mb-6">
            VỚI BAKES
          </p>

          <h1
            className="!text-white font-serif font-normal
            text-[42px] md:text-[60px] lg:text-[76px]
            leading-[1.28] tracking-normal
            max-w-[1050px]"
          >
            Món quà đặc biệt nhất
            <br />
            là khoảnh khắc chúng ta
            <br />
            dành cho nhau
          </h1>
        </div>
      </div>
    </section>
  );
}
