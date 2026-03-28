import Avatar from "./Avatar";
import Menu from "./Menu";

export default function Navbar() {
  return (
    <div className="flex items-center h-[106px] gap-4 p-4 rounded-lg bg-base-200">
      <div className="flex-none">
        <Avatar width="w-[80px]"/>
      </div>
      <div className="flex-1">
        <div className="text-xl font-bold">FMABCD</div>
        <div className="text-sm text-gray-500">Full Metal Alchemist</div>
      </div>
      <div className="flex-none">
        <Menu />
      </div>
    </div>
  );
}
