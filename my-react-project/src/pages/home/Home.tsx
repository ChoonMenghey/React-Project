import AreaChartBox from "../../components/AreaChartBox";
import OrderAmountBox from "../../components/OrderAmountBox";
import PieChartBox from "../../components/PieChartBox";
import SaleAmountBox from "../../components/SalesAmountBox";
import SoldProductsBox from "../../components/SoldProductsBox";
import UserSalesBox from "../../components/userSalesBox";
import VisitorsAmountBox from "../../components/VistorsAmountBox";


const Home = () => {
    return (
        <div className="px-5">
            <div className="text-white text-[30px] font-bold pl-5 mb-4">
                Dash Board
            </div>
            {/** MAIN CONTAINER */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 auto-rows-[minmax(180px,auto)] gap-4 text-white ml-4">
                {/**LEFT CONTAINER */}

                <div className="col-span-1 row-span-1 rounded-2xl bg-linear-to-b from-[#042fdb] from-0% to-[#7b64d6] to-75% m-1 p-5">
                    <SaleAmountBox />
                </div>
                <div className="col-span-1 row-span-1 rounded-2xl bg-linear-to-b from-[#042fdb] from-0% to-[#7b64d6] to-75% m-1 p-5">
                    <OrderAmountBox />
                </div>
                <div className="col-span-2 row-span-2 rounded-2xl border-2 border-purple-900 m-1 p-5">
                    <UserSalesBox />
                </div>
                <div className="col-span-1 row-span-1 rounded-2xl bg-linear-to-b from-[#042fdb] from-0% to-[#7b64d6] to-75% m-1 p-5">
                    <VisitorsAmountBox />
                </div>
                <div className="col-span-1 row-span-1 rounded-2xl bg-linear-to-b from-[#042fdb] from-0% to-[#7b64d6] to-75% m-1 p-5">
                    <SoldProductsBox />
                </div>
                <div className="bg-slate-800 items-center justify-center col-span-2 row-span-2 rounded-2xl m-1 p-7">
                    <h2 className="flex justify-center font-bold">Area Chart</h2>
                    <AreaChartBox />
                </div>
                <div className="bg-slate-800 col-span-2 row-span-2 rounded-2xl m-1 p-5">
                    <h2 className="flex justify-center font-bold">Bar Chart</h2>
                    <PieChartBox />
                </div>
            </div>
        </div>
    );
}

export default Home;