import { LaptopFrame, PhoneFrame } from "./Frames.jsx";
import { LaptopScreen, PhoneScreen, ServerScreen, TabletScreen } from "./Screens.jsx";
export function DeviceMock({ mock, tint }) {
  if (mock === "laptop") {
    return (
      <LaptopFrame>
        <LaptopScreen />
      </LaptopFrame>
    );
  } else if (mock === "phones") {
    return (
      <div className="flex items-end justify-center gap-4">
        <PhoneFrame className="w-[36%] translate-y-6">
          <PhoneScreen accent={tint} />
        </PhoneFrame>
        <PhoneFrame className="w-[40%]">
          <PhoneScreen accent="from-zinc-300 via-[#A9D2D9] to-[#FFFFFF]" />
        </PhoneFrame>
      </div>
    );
  } else if (mock === "code") {
    return <ServerScreen />;
  } else {
    return (
      <div className="aspect-[4/3] rounded-[1.6rem] border border-white/15 bg-black p-2.5 shadow-2xl shadow-black/60">
        <div className="h-full overflow-hidden rounded-2xl">
          <TabletScreen />
        </div>
      </div>
    );
  }
}
