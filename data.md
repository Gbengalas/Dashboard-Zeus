const data = [
     { month: "Jan", revenue: 45000, expenses: 32000 },
    { month: "Feb", revenue: 52000, expenses: 38000 },
    { month: "Mar", revenue: 48000, expenses: 35000 },
    { month: "Apr", revenue: 61000, expenses: 42000 },
    { month: "May", revenue: 55000, expenses: 40000 },
    { month: "Jun", revenue: 67000, expenses: 45000 },
    { month: "Jul", revenue: 72000, expenses: 48000 },
    { month: "Aug", revenue: 69000, expenses: 46000 },
    { month: "Sep", revenue: 78000, expenses: 52000 },
    { month: "Oct", revenue: 74000, expenses: 50000 },
    { month: "Nov", revenue: 82000, expenses: 55000 },
     { month: "Dec", revenue: 89000, expenses: 58000 },
];

  BarChart,
  Bar,
  XAis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,


      <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#e2e8f0"
                            opacity={0.3}
                            
                        />
                        
                        <XAxis
                            dataKey="month"
                            stroke="#64748b"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        
                        <YAxis 
                            stroke="#64748b"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `$${value / 1000}k`}
                        />
                        
                        <Tooltip 
                            contentStyle={{
                                backgroundColor: "rgba(255, 255, 255, 0.95",
                                border: "none",
                                borderRadius: "12px",
                                boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1",
                            }}
                            Formatter={(value) => [`$$(value.toLocaleString())`, '']}
                        />

                        <Bar
                            dataKey="revenue"
                            fill="url(#revenueGradient)"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={40}
                        />

                            <Bar
                            dataKey="expenses"
                            fill="url(#rexpensesGradient)"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={40}
                        />

                        <defs>
                            <linearGradient id="revenueGradient" x1="0" y1="0" x1="0" y1="1">
                                <stop offset="0%" stopColor="#3b82f6" />
                                <stop offset="100%" stopColor="#8b5cf6" />
                            </linearGradient>
                            <linearGradient id="expensesGradient" x1="0" y1="0" x1="0" y1="1" >
                                <stop offset="0%" stopColor="#94aeb8" />
                                <stop offset="100%" stopColor="#64748b" />
                            </linearGradient>
                        </defs>
                  </BarChart>
              </ResponsiveContainer>

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "lucide-react";

const data = [
    { name: "Electronics", value: 45, color: "#3b82f6" },
    { name: "Electronics", value: 45, color: "#8b5cf6" },
    { name: "Electronics", value: 45, color: "#10b981" },
       {name: "Electronics", value: 45, color: "#f59e0b"},
;]


  <ResponsiveContainer widht= "100%" height="100%">
                  <PieChart>
                       <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={80}
                            paddingAngle={5}
                                dataKey="value"
                            >

                            {data.map[(entry, index) => (
                                <Cell key={`cell-${index}`} />
                            ) ]}     
                      </Pie>
                      <Tooltip
                          contentStyle={{
                              backgroundColor: "rgba(255, 255, 255, 0.95",
                              border: "none",
                              borderRadius: "12px",
                              boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
                          }}
                       />

                  </PieChart>
              </ResponsiveContainer>   

const stats = [
  {
    title: "Total Revenue",
    value: "$124,563",
    change: "+12.5%",
    trend: "UP",
    icon: DollarSign,
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-600 dark:bg-emerald-400",
    textColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Active Users",
    value: "8,549",
    change: "+8.2%",
    trend: "UP",
    icon: Users,
    color: "from-blue-500 to-indigo-600",
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    textColor: "text-blue-600 dark:text-blue-400",
  },
  {
    title: "Total Orders",
    value: "2,847",
    change: "+15.3%",
    trend: "UP",
    icon: ShoppingCart,
    color: "from-purple-500 to-pink-600",
    bgColor: "bg-purple-50 dark:bg-purple-900/20",
    textColor: "text-purple-600 dark:text-purple-400",
  },
  {
    title: "Page Views",
    value: "45,892",
    change: "-2.1%",
    trend: "Down",
    icon: Eye,
    color: "from-orange-500 to-red-600",
    bgColor: "bg-orange-50 dark:bg-orange-900/20",
    textColor: "text-orange-600 dark:text-orange-400",
  },
];


const topProducts = [
    {
        name: 'Macbook',
        sales: 1247,
          revenue:"$2,587,530"
        trend: "up",
        change: "+12%",
    },
      {
        name: 'iphone 15 pro',
          sales: 2147,
        revenue:"$2,587,530",
        trend: : "up",
        change: "+8%",
    },
        {
        name: 'Airpod pro',
            sales: 3447,
          revenue:"$857,530"
        trend: "up",
        change: "+15%",
    },
]



const GetStatusColor = (status) => {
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


const activities = [
    {
        id: 1,
        type: "user"
        icon: User,
        title: "New user registered",
        description: "John smith created an account",
        time: "2 minute ago",
        color: "text-blue-100",
        bgColor: "bg-blue-100 dark:bg-blue-900/30"
    },
      {
        id: 2,
        type: "order"
        icon: ShoppingCart,
        title: "New order received",
        description: "Order #3847 for 2,399",
        time: "5 minute ago",
        color: "text-emrald-500",
        bgColor: "bg-emrald-100 dark:bg-emrald-900/30"
    },
    {
        id: 3,
        type: "user"
        icon: CreditCard,
        title: "New user registered",
        description: "Payout of $1,199 completed",
        time: "12 minute ago",
        color: "text-purple-100",
        bgColor: "bg-purle-100 dark:bg-purple
    },
          {
        id: 4,
        type: "user"
        icon: Settings,
        title: "System update",
        description: "Database backup completed t",
        time: "1 hour ago",
        color: "text-orange-100",
        bgColor: "bg-orange-100 dark:bg-orange-900/30"
    },
            {
        id: 5,
        type: "notification"
        icon:  Bell,
        title: "Low stock alret",
        description: "iphone 15 pro stock is low",
        time: "2 hours ago",
        color: "text-red-500",
        bgColor: "bg-red-100 dark:bg-red-900/30"
    },
]
