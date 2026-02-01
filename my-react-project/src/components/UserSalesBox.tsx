import { userSales } from "../data/userSales";


const UserSalesBox = () => {
    return (
        <div className="mb-5">
            <h1 className="font-bold text-[25px] mb-2">Top Sales</h1>
            <div>
                {userSales.map(user => (
                    <div key={user.customer_id} className="flex items-center justify-between mb-3 border-b border-purple-900">
                        <div className="flex g-5 p-1 items-center justify-center">
                            <img className="w-10 h-10 rounded-full object-cover mr-3" src={user.image_url} alt="" />
                            <div className="flex flex-col g-2">
                                <span className="font-semibold text-[15px]">{user.username}</span>
                                <span className="">{user.email}</span>
                            </div>
                        </div>
                        <span className="text-[20px]">{user.amount}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default UserSalesBox

