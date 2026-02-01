import "bootstrap-icons/font/bootstrap-icons.css";

const SoldProductsBox = () => {
    return (
        <div className="h-full flex flex-col justify-between overflow-hidden">
            <i className="bi bi-box-seam text-[30px] md:text-[60px] lg:[60px]"></i>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div className="text-left">
                    <h1 className="font-bold text-sm md:text-lg opacity-80">Sold Products</h1>
                    <div className="text-[28px] lg:text-[36px] xl:text-[40px] font-bold leading-tight">395</div>
                </div>
                <div className="flex flex-col items-start sm:items-end">
                    <span className="bg-green-400 rounded-lg p-0.5 text-black font-bold text-sm flex items-center whitespace-nowrap">
                        <i className="bi bi-arrow-up"></i>1.9%</span>
                    <div className="text-[15px] xl:text-[18px] font-semibold mt-2 leading-tight opacity-90">Order vs last month</div>
                </div>
            </div>

        </div>
    );
}

export default SoldProductsBox;