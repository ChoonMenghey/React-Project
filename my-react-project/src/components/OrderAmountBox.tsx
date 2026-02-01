import "bootstrap-icons/font/bootstrap-icons.css";

const OrderAmountBox = () => {
    return (
        /* Added h-full and justify-between to match Sales box */
        <div className="h-full flex flex-col justify-between overflow-hidden">
            
            {/* Icon - Reduced size on mobile to prevent pushing content down */}
            <i className="bi bi-truck text-[30px] md:text-[60px] lg:[60px]"></i>

            {/* Content Container - Fixed the spacing and alignment */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                
                {/* Left Side */}
                <div className="text-left">
                    <h1 className="font-semibold text-sm md:text-base opacity-80">Orders</h1>
                    <div className="text-[28px] lg:text-[36px] xl:text-[40px] font-bold leading-tight">
                        154
                    </div>
                </div>

                {/* Right Side */}
                <div className="flex flex-col items-start sm:items-end">
                    <span className="bg-green-400 rounded-lg px-2 py-0.5 text-black font-bold text-xs flex items-center whitespace-nowrap">
                        <i className="bi bi-arrow-up mr-1"></i>3.8%
                    </span>
                    {/* Simplified text to prevent multi-line overflow */}
                    <div className="text-[15px] xl:text-[18px] font-semibold mt-2 leading-tight opacity-90">
                        vs last month
                    </div>
                </div>
                
            </div>
        </div>
    );
}

export default OrderAmountBox;