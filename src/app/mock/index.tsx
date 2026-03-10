
export const MockDataChart = {
    "agent": {
        "id": "AGT-101",
        "name": "John Smith",
        "department": "Customer Support",
        "experienceYears": 3
    },
    "kpi": {
        "totalTickets": 148,
        "resolvedTickets": 120,
        "pendingTickets": 18,
        "reopenedTickets": 10,
        "customerSatisfaction": 4.5,
        "avgResolutionTimeHours": 3.4,
        "firstResponseTimeMinutes": 11
    },
    "ticketStatusChart": [
        { "status": "Resolved", "value": 120 },
        { "status": "Pending", "value": 18 },
        { "status": "Reopened", "value": 10 }
    ],
    "weeklyPerformanceChart": [
        { "day": "Mon", "ticketsResolved": 15, "ticketsCreated": 18 },
        { "day": "Tue", "ticketsResolved": 18, "ticketsCreated": 16 },
        { "day": "Wed", "ticketsResolved": 20, "ticketsCreated": 22 },
        { "day": "Thu", "ticketsResolved": 17, "ticketsCreated": 19 },
        { "day": "Fri", "ticketsResolved": 22, "ticketsCreated": 20 },
        { "day": "Sat", "ticketsResolved": 14, "ticketsCreated": 12 },
        { "day": "Sun", "ticketsResolved": 14, "ticketsCreated": 11 }
    ],
    "priorityDistributionChart": [
        { "priority": "Low", "tickets": 30 },
        { "priority": "Medium", "tickets": 65 },
        { "priority": "High", "tickets": 38 },
        { "priority": "Critical", "tickets": 15 }
    ],
    "monthlyResolutionTrendChart": [
        { "month": "Jan", "resolved": 90 },
        { "month": "Feb", "resolved": 110 },
        { "month": "Mar", "resolved": 120 },
        { "month": "Apr", "resolved": 105 },
        { "month": "May", "resolved": 130 },
        { "month": "Jun", "resolved": 125 }
    ]
}