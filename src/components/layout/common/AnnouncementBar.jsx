export function AnnouncementBar() {
  const messages = [
    <>
      GẤP GÁP ĐẶT BÁNH GỌI
      <span className="text-pink-500"> ☎ </span>
      090 67075043
    </>,
    <>TRAO BÁNH TẬN TAY, TẠI TP.HCM</>,
  ];

return (
  <div className="sticky top-[95px] z-40 w-full overflow-hidden bg-white border-t-2 border-b-2 border-black">
    <div className="flex w-max animate-marquee py-2.5">
      {[1, 2, 3, 4].map((group) => (
        <div
          key={group}
          className="flex shrink-0 items-center gap-16 px-8 text-[19px] font-medium tracking-wide whitespace-nowrap"
        >
          {messages.map((message, index) => (
            <span key={index}>{message}</span>
          ))}
        </div>
      ))}
    </div>
  </div>
);
}
