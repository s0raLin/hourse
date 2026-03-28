import SpeedDial from "../components/SpeedDial";
import Navbar from "../components/Navbar/Navbar";
import Context from "../components/Context";
import Window from "../components/Window";

export default function MainPage() {
  return (
    <div className="w-full">
      <Window
        navbar={<Navbar />}
        context={<Context />}
      >
        <SpeedDial />
      </Window>
    </div>
  );
}
