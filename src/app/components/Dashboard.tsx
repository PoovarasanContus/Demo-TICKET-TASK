import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { TicketCheck, TicketX, ThumbsUp, TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "./ui/badge";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "./ui/chart";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
} from "recharts";
import { MockDataChart } from "../mock";

const { agent, kpi } = MockDataChart;

const weeklySummary = MockDataChart.weeklyPerformanceChart.reduce(
  (acc, item) => {
    acc.created += item.ticketsCreated;
    acc.resolved += item.ticketsResolved;
    return acc;
  },
  { created: 0, resolved: 0 },
);

const stats = {
  openTickets: kpi.pendingTickets + kpi.reopenedTickets,
  closedTickets: kpi.resolvedTickets,
  customerSatisfactionPercent: Number(((kpi.customerSatisfaction / 5) * 100).toFixed(1)),
  avgResponseTime: `${kpi.firstResponseTimeMinutes} min`,
};

const recentTickets = [
  { id: "T-1234", customer: "Sarah Johnson", subject: "Login Issue", status: "open", priority: "high", time: "5 min ago" },
  { id: "T-1233", customer: "Mike Chen", subject: "Payment Failed", status: "open", priority: "urgent", time: "12 min ago" },
  { id: "T-1232", customer: "Emma Wilson", subject: "Feature Request", status: "open", priority: "low", time: "1 hr ago" },
  { id: "T-1231", customer: "David Brown", subject: "Bug Report", status: "closed", priority: "medium", time: "2 hrs ago" },
  { id: "T-1230", customer: "Lisa Anderson", subject: "Account Question", status: "closed", priority: "low", time: "3 hrs ago" },
];

const weeklyPerformanceConfig = {
  ticketsResolved: {
    label: "Resolved",
    color: "var(--chart-1)",
  },
  ticketsCreated: {
    label: "Created",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const ticketStatusConfig = {
  value: {
    label: "Tickets",
  },
  Resolved: {
    label: "Resolved",
    color: "var(--chart-1)",
  },
  Pending: {
    label: "Pending",
    color: "var(--chart-2)",
  },
  Reopened: {
    label: "Reopened",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

const priorityConfig = {
  tickets: {
    label: "Tickets",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig;

const monthlyResolutionConfig = {
  resolved: {
    label: "Resolved",
    color: "var(--chart-5)",
  },
} satisfies ChartConfig;

const ticketStatusChartData = MockDataChart.ticketStatusChart.map((item) => ({
  ...item,
  fill: `var(--color-${item.status})`,
}));

export function Dashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-500 mt-1">Monitor your ticket management performance</p>
        <p className="text-sm text-gray-500 mt-1">
          Agent: {agent.name} ({agent.id}) • {agent.department} • {agent.experienceYears} years experience
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Open Tickets</CardTitle>
            <TicketCheck className="w-5 h-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.openTickets}</div>
            <div className="flex items-center gap-1 mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-green-600 font-medium">{kpi.pendingTickets} pending</span>
              <span className="text-gray-500">+ {kpi.reopenedTickets} reopened</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Closed Tickets</CardTitle>
            <TicketX className="w-5 h-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.closedTickets}</div>
            <div className="flex items-center gap-1 mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-green-600 font-medium">{weeklySummary.resolved} resolved</span>
              <span className="text-gray-500">this week</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Customer Satisfaction</CardTitle>
            <ThumbsUp className="w-5 h-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.customerSatisfactionPercent}%</div>
            <div className="flex items-center gap-1 mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-green-600 font-medium">{kpi.customerSatisfaction}/5</span>
              <span className="text-gray-500">rating score</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Avg Response Time</CardTitle>
            <TrendingDown className="w-5 h-5 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.avgResponseTime}</div>
            <div className="flex items-center gap-1 mt-2 text-sm">
              <TrendingDown className="w-4 h-4 text-green-600" />
              <span className="text-green-600 font-medium">{kpi.avgResolutionTimeHours} hrs</span>
              <span className="text-gray-500">avg resolution</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mb-8 text-sm text-gray-500">Total tickets handled: {kpi.totalTickets}</div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Ticket Flow</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={weeklyPerformanceConfig} className="h-[300px] w-full">
              <LineChart data={MockDataChart.weeklyPerformanceChart} margin={{ left: 8, right: 8 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Line
                  dataKey="ticketsCreated"
                  type="monotone"
                  stroke="var(--color-ticketsCreated)"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  dataKey="ticketsResolved"
                  type="monotone"
                  stroke="var(--color-ticketsResolved)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ticket Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={ticketStatusConfig} className="h-[300px] w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent nameKey="status" />} />
                <ChartLegend content={<ChartLegendContent nameKey="status" />} />
                <Pie
                  data={ticketStatusChartData}
                  dataKey="value"
                  nameKey="status"
                  innerRadius={60}
                  strokeWidth={2}
                />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Priority Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={priorityConfig} className="h-[300px] w-full">
              <BarChart data={MockDataChart.priorityDistributionChart} margin={{ left: 8, right: 8 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="priority" tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="tickets" fill="var(--color-tickets)" radius={6} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Resolution Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={monthlyResolutionConfig} className="h-[300px] w-full">
              <LineChart data={MockDataChart.monthlyResolutionTrendChart} margin={{ left: 8, right: 8 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  dataKey="resolved"
                  type="monotone"
                  stroke="var(--color-resolved)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Tickets */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Tickets</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTickets.map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-900">{ticket.id}</span>
                      <Badge
                        variant={
                          ticket.priority === "urgent"
                            ? "destructive"
                            : ticket.priority === "high"
                              ? "default"
                              : "secondary"
                        }
                      >
                        {ticket.priority}
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-900">{ticket.subject}</div>
                    <div className="text-sm text-gray-500">{ticket.customer}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-500">{ticket.time}</span>
                  <Badge variant={ticket.status === "open" ? "outline" : "secondary"}>
                    {ticket.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
