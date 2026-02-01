export const memberList = [
    "Janice",
    "Jessie",
    "Bruce",
    "Rock",
    "Steve",
    "Robert",
] as const;

export type Member = typeof memberList[number];

export const TICKET_STATUS = [
  "Opened",
  "Pending",
  "Closed",
] as const;

export type TicketStatus = typeof TICKET_STATUS[number];


export interface Ticket {
    id: number,
    title: string,
    member: Member,
    status: TicketStatus,
    date: string,
}

const daysAgo = (days: number): string => {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date.toDateString();
}

export const tickets: Ticket[] = [
    {
        id: 1,
        title: "Please help me fix the bug",
        member: "Janice",
        status: "Pending",
        date: daysAgo(5),
    },
    {
        id: 2,
        title: "Printer jammed",
        member: "Robert",
        status: "Opened",
        date: daysAgo(18),
    },
    {
        id: 3,
        title: "Website  malfunction",
        member: "Jessie",
        status: "Closed",
        date: daysAgo(3),
    }, {
        id: 4,
        title: "Server not founded",
        member: "Steve",
        status: "Pending",
        date: daysAgo(2),
    },
    {
        id: 5,
        title: "HR frustrated, need HELP!",
        member: "Rock",
        status: "Pending",
        date: daysAgo(20),
    },
    {
        id: 6,
        title: "Source code deleted by accidentally",
        member: "Bruce",
        status: "Pending",
        date: daysAgo(10),
    },
]