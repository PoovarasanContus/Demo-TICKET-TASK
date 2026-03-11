import { useCallback, useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { TicketCheck, TicketX, ThumbsUp, TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Skeleton } from "./ui/skeleton";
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

const DASHBOARD_METRICS_URL = "https://mock-api.contus.us/zohodesk/dashboard";
const RECENT_TICKETS_URL = "https://mock-api.contus.us/zohodesk/zoho/tickets/recent";

interface DashboardStats {
  openTickets: number;
  closedTickets: number;
  customerSatisfaction: number;
  avgResponseTime: string;
}

interface DashboardTicket {
  id: string;
  ticketNumber: string;
  customer: string;
  subject: string;
  status: string;
  priority: "low" | "medium" | "high" | "urgent";
  time: string;
}

interface RecentTicketApiItem {
  id: string;
  ticketNumber: string;
  subject: string;
  priority: string;
  status: string;
  createdTime: string;
  contactId: string;
}

const DEFAULT_STATS: DashboardStats = {
  openTickets: 0,
  closedTickets: 0,
  customerSatisfaction: 0,
  avgResponseTime: "0.00 hrs",
};

function getRelativeTime(dateString: string) {
  const createdAt = new Date(dateString).getTime();
  if (Number.isNaN(createdAt)) {
    return "just now";
  }

  const diffMs = Date.now() - createdAt;
  const diffMinutes = Math.max(1, Math.floor(diffMs / 60000));

  if (diffMinutes < 60) {
    return `${diffMinutes} min ago`;
  }

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) {
    return `${diffHours} hr${diffHours > 1 ? "s" : ""} ago`;
  }

  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
}

function normalizePriority(priority: string): "low" | "medium" | "high" | "urgent" {
  const normalized = priority.toLowerCase();
  if (normalized === "urgent") return "urgent";
  if (normalized === "high") return "high";
  if (normalized === "medium") return "medium";
  return "low";
}

const { agent, kpi } = MockDataChart;

const weeklySummary = MockDataChart.weeklyPerformanceChart.reduce(
  (acc, item) => {
    acc.created += item.ticketsCreated;
    acc.resolved += item.ticketsResolved;
    return acc;
  },
  { created: 0, resolved: 0 },
);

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
  const [stats, setStats] = useState<DashboardStats>(DEFAULT_STATS);
  const [recentTickets, setRecentTickets] = useState<DashboardTicket[]>([]);
  const [isStatsLoading, setIsStatsLoading] = useState(true);
  const [isTicketsLoading, setIsTicketsLoading] = useState(true);
  const [metricsError, setMetricsError] = useState<string | null>(null);
  const [ticketsError, setTicketsError] = useState<string | null>(null);

  const fetchWithTimeout = async (url: string, timeoutMs = 12000) => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

    try {
      return await fetch(url, { signal: controller.signal });
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const fetchDashboardData = useCallback(async () => {
    setIsStatsLoading(true);
    setIsTicketsLoading(true);
    setMetricsError(null);
    setTicketsError(null);

    const loadMetrics = async () => {
      try {
        const response = await fetchWithTimeout(DASHBOARD_METRICS_URL);
        if (!response.ok) {
          setMetricsError(`Metrics API failed (${response.status})`);
          return;
        }

        const metricsJson = await response.json();
        const metricsData = metricsJson.data ?? metricsJson;

        setStats({
          openTickets: Number(metricsData.open_tickets ?? 0),
          closedTickets: Number(metricsData.closed_tickets ?? 0),
          customerSatisfaction: Number(metricsData.csat_score ?? 0),
          avgResponseTime: `${Number(metricsData.avg_response_time ?? 0).toFixed(2)} hrs`,
        });
      } catch (error) {
        console.error(error);
        setMetricsError("Metrics API is unreachable");
      } finally {
        setIsStatsLoading(false);
      }
    };

    const loadTickets = async () => {
      try {
        const response = await fetchWithTimeout(RECENT_TICKETS_URL);
        if (!response.ok) {
          setTicketsError(`Recent Tickets API failed (${response.status})`);
          return;
        }

        const ticketsJson = await response.json();
        const mappedTickets: DashboardTicket[] = Array.isArray(ticketsJson.data)
          ? (ticketsJson.data as RecentTicketApiItem[]).map((ticket) => ({
            id: ticket.id,
            ticketNumber: ticket.ticketNumber,
            customer: `Contact ${ticket.contactId}`,
            subject: ticket.subject,
            status: ticket.status,
            priority: normalizePriority(ticket.priority),
            time: getRelativeTime(ticket.createdTime),
          }))
          : [];

        setRecentTickets(mappedTickets);
      } catch (error) {
        console.error(error);
        setTicketsError("Recent Tickets API is unreachable");
      } finally {
        setIsTicketsLoading(false);
      }
    };

    await Promise.allSettled([loadMetrics(), loadTickets()]);
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-500 mt-1">Monitor your ticket management performance</p>
        <p className="text-sm text-gray-500 mt-1">
          Agent: {agent.name} ({agent.id}) • {agent.department} • {agent.experienceYears} years experience
        </p>
      </div>

      {(metricsError || ticketsError) && (
        <div className="mb-6 rounded-md border border-red-200 bg-red-50 p-3">
          <p className="text-sm text-red-700">
            {[metricsError, ticketsError].filter(Boolean).join(" • ")}
          </p>
          <Button
            className="mt-3"
            size="sm"
            variant="outline"
            onClick={fetchDashboardData}
            disabled={isStatsLoading || isTicketsLoading}
          >
            Retry
          </Button>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Open Tickets</CardTitle>
            <TicketCheck className="w-5 h-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            {isStatsLoading ? (
              <Skeleton className="h-9 w-20" />
            ) : (
              <div className="text-3xl font-bold text-gray-900">{stats.openTickets}</div>
            )}
            <div className="flex items-center gap-1 mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-green-600 font-medium">Live</span>
              <span className="text-gray-500">from API</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Closed Tickets</CardTitle>
            <TicketX className="w-5 h-5 text-green-600" />
          </CardHeader>
          <CardContent>
            {isStatsLoading ? (
              <Skeleton className="h-9 w-20" />
            ) : (
              <div className="text-3xl font-bold text-gray-900">{stats.closedTickets}</div>
            )}
            <div className="flex items-center gap-1 mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-green-600 font-medium">Live</span>
              <span className="text-gray-500">from API</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Customer Satisfaction</CardTitle>
            <ThumbsUp className="w-5 h-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            {isStatsLoading ? (
              <Skeleton className="h-9 w-24" />
            ) : (
              <div className="text-3xl font-bold text-gray-900">{`${stats.customerSatisfaction}%`}</div>
            )}
            <div className="flex items-center gap-1 mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-green-600 font-medium">Live</span>
              <span className="text-gray-500">from API</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Avg Response Time</CardTitle>
            <TrendingDown className="w-5 h-5 text-purple-600" />
          </CardHeader>
          <CardContent>
            {isStatsLoading ? (
              <Skeleton className="h-9 w-28" />
            ) : (
              <div className="text-3xl font-bold text-gray-900">{stats.avgResponseTime}</div>
            )}
            <div className="flex items-center gap-1 mt-2 text-sm">
              <TrendingDown className="w-4 h-4 text-green-600" />
              <span className="text-green-600 font-medium">Live</span>
              <span className="text-gray-500">from API</span>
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
          {isTicketsLoading && (
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="p-4 bg-gray-50 rounded-lg space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-48" />
                </div>
              ))}
            </div>
          )}

          {!isTicketsLoading && recentTickets.length === 0 && (
            <p className="text-sm text-gray-500">No recent tickets found.</p>
          )}
          <div className="space-y-4">
            {recentTickets.map((ticket) => (
              <div
                key={ticket.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-900">{ticket.ticketNumber}</span>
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
                  <Badge variant={ticket.status.toLowerCase() === "open" ? "outline" : "secondary"}>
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
