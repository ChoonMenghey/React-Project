import { Link } from "react-router-dom";
import { menuItems } from "../data/menuItems";

interface SideNavBarProps {
  openSidebar: boolean;
  setOpenSidebar: React.Dispatch<React.SetStateAction<boolean>>;
}


const SideNavBar = ({ openSidebar, setOpenSidebar }: SideNavBarProps) => {


    return (
        <>
            {/* Backdrop: Only visible on mobile when openSidebar is true */}
            {openSidebar && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={() => setOpenSidebar(false)}
                />
            )}
            {/** SIDE BAR PART */}
            <div className={`${openSidebar ? 'translate-x-0 w-72' : '-translate-x-full lg:translate-x-0 w-20'} fixed lg:sticky top-0 left-0 z-50 flex-none h-screen bg-[#00033D] flex flex-col text-white transition-all duration-300 ease-in-out`}>
                <div className="h-20 pl-8 flex justify-between items-center p-3 mb-6">
                    <button className="pr-5 text-[30px] cursor-pointer" onClick={() => setOpenSidebar(true)}>
                        ☰
                    </button>
                    {openSidebar && (
                        <button className="font-bold text-2xl cursor-pointer pr-5 " onClick={() => setOpenSidebar(false)}>
                            X
                        </button>
                    )}
                </div>

                <div className="flex flex-col gap-3">

                    {/** SIDEBAR */}
                    {menuItems.map((item, index) => (
                        <Link 
                        key={index} 
                        to={item.linkTo}
                        className="flex gap-5 pl-8 cursor-pointer pb-3 font-bold text-[20px]">
                            <div className="w-8">
                                {item.icon}
                            </div>
                            {openSidebar && (
                                <div className="whitespace-nowrap">
                                    {item.name}
                                </div>
                            )}
                        </Link>
                    ))}
                </div>
            </div>
        
        </>
    );
}

export default SideNavBar;