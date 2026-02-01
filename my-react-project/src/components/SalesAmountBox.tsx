import "bootstrap-icons/font/bootstrap-icons.css";

const SaleAmountBox = () => {
    return (
        <div className="h-full flex flex-col justify-between overflow-hidden">
            {/* Icon */}
            <i className="bi bi-receipt text-[30px] md:text-[60px] lg:[60px]"></i>

            {/* Content Container: Switches to column on very small screens */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                
                {/* Left Side: Labels */}
                <div className="text-left">
                    <h1 className="font-bold text-sm md:text-lg opacity-80">Sales</h1>
                    {/* Responsive font size: smaller on mobile, larger on desktop */}
                    <div className="text-[28px] lg:text-[36px] xl:text-[40px] font-bold leading-tight">
                        $612
                    </div>
                </div>

                {/* Right Side: Stats */}
                <div className="flex flex-col items-start sm:items-end">
                    <span className="bg-green-400 rounded-lg px-2 py-0.5 text-black font-bold text-sm flex items-center whitespace-nowrap">
                        <i className="bi bi-arrow-up"></i>2.4%
                    </span>
                    <div className="text-[15px] xl:text-[18px] font-semibold mt-2 leading-tight opacity-90">
                        vs last month
                    </div>
                </div>
                
            </div>
        </div>
    );
}

export default SaleAmountBox;