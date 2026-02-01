interface TopNavBarProps {
  onMenuClick: () => void;
}

const TopNavBar = ({ onMenuClick }: TopNavBarProps) => {
  return (
    <div className="flex w-full h-20 justify-between items-center px-10 text-white">
      <div className="flex gap-5 items-center">
        <button
          className="text-[30px] cursor-pointer lg:hidden"
          onClick={onMenuClick}
        >
          ☰
        </button>
        <div className="text-[30px] font-bold">LOGO</div>
      </div>

      <div className="flex gap-5 items-center">
        <img
          src="/pic01.jpg"
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="font-semibold text-[20px]">CCM</div>
      </div>
    </div>
  );
};

export default TopNavBar;