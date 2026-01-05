import { useNavigate } from 'react-router-dom';
import {
  Package,
  MessageSquare,
  Eye,
  TrendingUp,
  ArrowRight,
  Clock,
  Factory,
  Bookmark,
  Bell,
} from 'lucide-react';
import { useApp } from '@/App';
import { KPITile } from '@/components/KPITile';
import { StatusChip } from '@/components/StatusChip';
import { ConditionBadge } from '@/components/ConditionBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { mockMachines, mockInquiries, getSellerStats, getBuyerStats } from '@/lib/mockData';

export function Dashboard() {
  const { userRole } = useApp();

  if (userRole === 'seller') {
    return <SellerDashboard />;
  }

  return <BuyerDashboard />;
}

function SellerDashboard() {
  const navigate = useNavigate();
  const stats = getSellerStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Good morning, Hans
          </h2>
          <p className="mt-1 text-slate-500">
            Here's what's happening with your machine listings
          </p>
        </div>
        <Button onClick={() => navigate('/machines/new')} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Package className="h-4 w-4" />
          Add Machine
        </Button>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPITile
          title="Total Machines"
          value={stats.totalMachines}
          icon={Package}
          subtitle={`${stats.availableMachines} available`}
        />
        <KPITile
          title="Pending Inquiries"
          value={stats.pendingInquiries}
          icon={MessageSquare}
          variant={stats.pendingInquiries > 0 ? 'warning' : 'default'}
          subtitle="Awaiting response"
        />
        <KPITile
          title="Views This Week"
          value={stats.viewsThisWeek}
          icon={Eye}
          trend="up"
          subtitle="+23% from last week"
        />
        <KPITile
          title="Portfolio Value"
          value={`€${(stats.totalValue / 1000000).toFixed(1)}M`}
          icon={TrendingUp}
          variant="success"
          subtitle="Total listing value"
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Inquiries */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Inquiries</CardTitle>
              <CardDescription>Latest buyer interest in your machines</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate('/inquiries')}>
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockInquiries.slice(0, 3).map((inquiry) => (
                <div
                  key={inquiry.id}
                  className="flex items-center justify-between rounded-lg border border-slate-200 p-4 transition-colors hover:bg-slate-50"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                      <MessageSquare className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{inquiry.buyerName}</p>
                      <p className="text-sm text-slate-500">{inquiry.buyerCompany}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-slate-900">{inquiry.machineName}</p>
                    <StatusChip status={inquiry.status} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Machine Status */}
        <Card>
          <CardHeader>
            <CardTitle>Machine Status</CardTitle>
            <CardDescription>Overview of your listings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-emerald-500" />
                  <span className="text-sm text-slate-600">Available</span>
                </div>
                <span className="font-mono font-semibold text-slate-900">
                  {stats.availableMachines}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-amber-500" />
                  <span className="text-sm text-slate-600">Reserved</span>
                </div>
                <span className="font-mono font-semibold text-slate-900">
                  {stats.reservedMachines}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-purple-500" />
                  <span className="text-sm text-slate-600">Under Inspection</span>
                </div>
                <span className="font-mono font-semibold text-slate-900">
                  {mockMachines.filter((m) => m.status === 'under-inspection').length}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Machines */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Your Machines</CardTitle>
            <CardDescription>Recently updated listings</CardDescription>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate('/machines')}>
            View All
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                    Machine
                  </th>
                  <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                    Status
                  </th>
                  <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">
                    Condition
                  </th>
                  <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">
                    Price
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {mockMachines.slice(0, 5).map((machine) => (
                  <tr
                    key={machine.id}
                    className="cursor-pointer transition-colors hover:bg-slate-50"
                    onClick={() => navigate(`/machines/${machine.id}`)}
                  >
                    <td className="py-4">
                      <div>
                        <p className="font-medium text-slate-900">{machine.name}</p>
                        <p className="text-sm text-slate-500">
                          {machine.brand} • {machine.year}
                        </p>
                      </div>
                    </td>
                    <td className="py-4">
                      <StatusChip status={machine.status} />
                    </td>
                    <td className="py-4">
                      <ConditionBadge score={machine.condition} size="sm" />
                    </td>
                    <td className="py-4 text-right">
                      <span className="font-mono font-semibold text-slate-900">
                        €{machine.price.toLocaleString()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function BuyerDashboard() {
  const navigate = useNavigate();
  const stats = getBuyerStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Welcome, Rajesh
          </h2>
          <p className="mt-1 text-slate-500">
            Discover quality print machinery from Germany
          </p>
        </div>
        <Button onClick={() => navigate('/machines')} className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Package className="h-4 w-4" />
          Browse Machines
        </Button>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPITile
          title="Saved Machines"
          value={stats.savedMachines}
          icon={Bookmark}
          subtitle="In your watchlist"
        />
        <KPITile
          title="Active Inquiries"
          value={stats.activeInquiries}
          icon={MessageSquare}
          variant="success"
          subtitle="Conversations open"
        />
        <KPITile
          title="New Listings"
          value={stats.newListings}
          icon={Bell}
          trend="up"
          subtitle="Added this week"
        />
        <KPITile
          title="Total Available"
          value={mockMachines.filter((m) => m.status === 'available').length}
          icon={Factory}
          subtitle="Ready to ship"
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recommended Machines */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recommended for You</CardTitle>
              <CardDescription>Based on your interests and search history</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate('/machines')}>
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              {mockMachines
                .filter((m) => m.status === 'available')
                .slice(0, 4)
                .map((machine) => (
                  <div
                    key={machine.id}
                    className="cursor-pointer overflow-hidden rounded-lg border border-slate-200 transition-all hover:border-blue-300 hover:shadow-md"
                    onClick={() => navigate(`/machines/${machine.id}`)}
                  >
                    <div className="aspect-video bg-slate-100">
                      <img
                        src={machine.images[0]}
                        alt={machine.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <StatusChip status={machine.status} />
                        <ConditionBadge score={machine.condition} showLabel={false} size="sm" />
                      </div>
                      <h3 className="font-semibold text-slate-900">{machine.name}</h3>
                      <p className="text-sm text-slate-500">
                        {machine.brand} • {machine.year}
                      </p>
                      <p className="mt-2 font-mono text-lg font-bold text-blue-600">
                        €{machine.price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Your Inquiries */}
        <Card>
          <CardHeader>
            <CardTitle>Your Inquiries</CardTitle>
            <CardDescription>Track your conversations</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[300px]">
              <div className="space-y-3">
                {mockInquiries.map((inquiry) => (
                  <div
                    key={inquiry.id}
                    className="cursor-pointer rounded-lg border border-slate-200 p-3 transition-colors hover:bg-slate-50"
                    onClick={() => navigate('/inquiries')}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <StatusChip status={inquiry.status} />
                      <span className="flex items-center gap-1 text-xs text-slate-500">
                        <Clock className="h-3 w-3" />
                        {new Date(inquiry.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-slate-900">{inquiry.machineName}</p>
                    <p className="mt-1 truncate text-xs text-slate-500">
                      {inquiry.messages[inquiry.messages.length - 1]?.content}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card
          className="cursor-pointer transition-all hover:border-blue-300 hover:shadow-md"
          onClick={() => navigate('/machines')}
        >
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
              <Package className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Browse Catalog</h3>
              <p className="text-sm text-slate-500">Explore all available machines</p>
            </div>
          </CardContent>
        </Card>
        <Card
          className="cursor-pointer transition-all hover:border-blue-300 hover:shadow-md"
          onClick={() => navigate('/inquiries')}
        >
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100">
              <MessageSquare className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">View Inquiries</h3>
              <p className="text-sm text-slate-500">Check your conversations</p>
            </div>
          </CardContent>
        </Card>
        <Card
          className="cursor-pointer transition-all hover:border-blue-300 hover:shadow-md"
          onClick={() => navigate('/settings')}
        >
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
              <Bell className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Set Alerts</h3>
              <p className="text-sm text-slate-500">Get notified of new listings</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
