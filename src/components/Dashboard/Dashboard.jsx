import StatGrid from "../StatGrid"
import ActivityFeed from "./ActivityFeed"
import ChatSection from "./ChatSection"
import TableSection from "./TableSection"


const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <StatGrid />
         
      {/* chart section */}
      <ChatSection />
      
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
        <TableSection />
        </div>
         <div>
        <ActivityFeed/>
      </div>
      </div>
    </div>
  )
}

export default Dashboard