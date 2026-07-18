import { MoreHorizontal, TrendingUp, TrendingDown } from "lucide-react";

const recentOrders = [
    {
        id: "#3846",
        customer: "Foluke Owolabi",
        Product: "Airpods Pro",
        amount: "$249",
        status: "completed",
        date: "2024-01-14",
    },
    {
        id:"#3849",
        customer: "Sanmi Gbenga ",
        Product: "Ipad Air",
        amount: "$599",
        status: "cancelled",
        date: "2024-01-14",
    },
      {
        id:"#3848",
        customer: "bright kayode ",
        Product: "iphone 15 Pro",
        amount: "$1,199",
        status: "pending",
        date: "2024-01-15",
    },
        {
        id:"#3847",
        customer: "Mokunla Segun ",
        Product: "Macbook Pro 16",
        amount: "$2,390",
        status: "cancelled",
        date: "2024-01-15",
    },

];
   


const topProducts = [
    {
        name: "Macbook",
        sales: 1247,
      revenue:"$2,587,530",
        trend: "up",
        change: "+12%",
    },
      {
        name: 'iphone 15 pro',
          sales: 2147,
        revenue:"$2,587,530",
        trend: "up",
        change: "+8%",
    },
        {
        name: 'Airpod pro',
            sales: 3447,
          revenue:"$857,530",
        trend: "up",
        change: "+15%",
    },
         {
        name: 'ipad Air',
            sales: 3447,
          revenue:"$1,7,530",
        trend: "up",
        change: "+20%",
    },
]

const TableSection = () => {

    const getStatusColor = (status) => {
    switch (status) {
        case "completed":
        return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400";
        case "pending":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
        case "cancelled":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
        default:
        return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400";
    }
    };




  return (
      <div className="space-y-6">
          {/* recent order */}
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-bl-2xl border
           border-slate-200/50 dark:border-slate-700/50 overflow-hidden ">
              <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
                  <div className="flex items-center justify-between">
                      <div>
                          <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                              Recent Orders
                          </h3>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                             Latest customer orders 
                          </p>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-meduim">
                          View All
                      </button>
                  </div>  
              </div>   

              {/* table */}
              <div className="overflow-x-auto">
                  <table className="w-full">
                      <thead>
                          <tr>
                              <th className="text-left p-4 text-sm font-semibold text-slate-600">
                                 Order ID 
                              </th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600">
                               Product
                              </th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600">
                                Amount
                              </th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600">
                                 Status 
                              </th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600">
                                 Date
                              </th>
                          </tr>
                      </thead>
                        <tbody>
                              {recentOrders.map((order, index) => {
                                  return (
                              <tr className="border-b border-slate-200/50 dark:border-slate-700/50
                                    hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                                  <td className="p-4"key={index} >
                                      <span className="text-sm font-medium text-blue">
                                       {order.id}
                                      </span> 
                                  </td>
                                    <td className="p-4">
                                      <span className="text-sm text-slate-800 dark:text-white">
                                        {order.customer}
                                      </span> 
                                  </td>
                                    <td className="p-4">
                                      <span className="text-sm text-slate-800 dark:text-white">
                                        {order.Product}
                                      </span> 
                                  </td>
                                    <td className="p-4">
                                      <span className="text-sm text-slate-800 dark:text-white">
                                        {order.amount}
                                      </span> 
                                  </td>
                                    <td className="p-4">
                                      <span className={`text-slate-400 dark:text-white-white font-medium text-xs px-3
                                         py-1 rounded-full ${getStatusColor (order.status)} `} >
                                       {order.status}
                                      </span> 
                                  </td>
                                    <td className="p-4">
                                      <span className="text-sm text-slate-800 dark:text-white">
                                        <MoreHorizontal className="w-4 h-4" />
                                      </span> 
                                  </td>
                              </tr>
                                  );
                           })}
                          </tbody>
                  </table>
              </div>
          </div> 
          {/* top Product */}
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border
           border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
              <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
                  <div className="flex items-center justify-between">
                      <div className="text-lg font-bold text-slate-800 dark:text-white">
                          <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                            Top Products  
                        </h3>
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                          best performing products
                      </p>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    View All
                  </button>
              </div>
              {/* Dynamic data */}
              <div className="p-6 space-y-4">
                  {topProducts.map((product, index) => {
                      return (
                          <div className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50
                   dark:hover:bg-slate-800/50 transition-colors">
                      <div className="flex-1">
                          <h4 className="text-sm font-semibold text-slate-800 dark:text-white">
                            { product.name} 
                          </h4>
                          <p className="text-xm text-slate-500 dark:text-slate-400">
                             { product.sales}
                          </p>
                      </div>
                      <div className="text-right">
                          <p className="text-sm font-semibold text-slate-800 dark:text-white">
                          { product.revenue}
                          </p> 
                          <div className="flex items-center space-x-1">
                                      {product.trend === "up" ? (
                              <TrendingUp classNam=" w-3 h-3 text-emerald-500 "/>
                                      ) : (
                                      <TrendingDown  className="w-3 h-3 text-red-500" />       
                            )  }
                                      <span className={`text-xs font-medium ${
                                          product.trend === "up" 
                                       ? "text-emerald-500" : "text-red-500"
                              }`}
                                      >
                                {product.change}
                              </span>
                          </div>
                      </div>
                  </div>
                    )
                })}
              </div>
          </div>
     </div>
  );
};

export default TableSection;
