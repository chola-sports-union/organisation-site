export const portalRoles = {
  student: {
    title: "Student",
    description: "See your training schedule and attendance once the club links your athlete account. For younger players, parents can use their own account.",
    tabs: {
      schedule: { title: "Training schedule", columns: ["Session", "When", "Venue"], rows: [["Youth training", "Wednesday · 5:00 PM", "Sample training ground"], ["Small-sided games", "Saturday · 8:00 AM", "Sample training ground"]] },
      attendance: { title: "Attendance", columns: ["Session", "Status"], rows: [["Monday training", "Present"], ["Saturday training", "Absent"]] },
    },
  },
  parent: {
    title: "Parent / guardian",
    description: "View the children linked to your account, their upcoming training, and attendance history.",
    tabs: {
      children: { title: "Linked children", columns: ["Athlete", "Program"], rows: [["Sample athlete A", "Grass Roots"], ["Sample athlete B", "Youth"]] },
      sessions: { title: "Training sessions", columns: ["Athlete", "When"], rows: [["Sample athlete A", "Friday · 4:30 PM"], ["Sample athlete B", "Saturday · 8:00 AM"]] },
      attendance: { title: "Attendance", columns: ["Athlete", "Session", "Status"], rows: [["Sample athlete A", "Tuesday training", "Present"], ["Sample athlete B", "Monday training", "Present"]] },
    },
  },
  coach: {
    title: "Coach",
    description: "See your assigned teams, open a session roster, and review attendance for that session.",
    tabs: {
      teams: { title: "Assigned teams", columns: ["Team", "Program"], rows: [["Sample U12 team", "Grass Roots"], ["Sample U16 team", "Youth"]] },
      roster: { title: "Session roster", columns: ["Athlete", "Team"], rows: [["Sample athlete A", "Sample U12 team"], ["Sample athlete B", "Sample U16 team"]] },
      attendance: { title: "Session attendance", columns: ["Athlete", "Session", "Status"], rows: [["Sample athlete A", "Tuesday training", "Present"], ["Sample athlete B", "Monday training", "Absent"]] },
    },
  },
  admin: {
    title: "Club admin",
    description: "Manage athletes, guardians, staff, and training across the club.",
    tabs: {
      athletes: { title: "Athletes and guardians", columns: ["Athlete", "Guardian", "Program"], rows: [["Sample athlete A", "Sample guardian A", "Grass Roots"], ["Sample athlete B", "Sample guardian B", "Youth"]] },
      staff: { title: "Staff", columns: ["Staff member", "Role", "Assignment"], rows: [["Sample coach", "Coach", "Sample U12 team"], ["Sample administrator", "Club admin", "Club operations"]] },
      training: { title: "Programs and teams", columns: ["Program", "Batch", "Team"], rows: [["Grass Roots", "Evening batch", "Sample U12 team"], ["Youth", "Weekend batch", "Sample U16 team"]] },
      attendance: { title: "Attendance", columns: ["Team", "Session", "Summary"], rows: [["Sample U12 team", "Tuesday training", "8 of 10 present"], ["Sample U16 team", "Monday training", "10 of 12 present"]] },
    },
  },
};

export type PortalRole = keyof typeof portalRoles;

export function isPortalRole(value: string): value is PortalRole {
  return Object.prototype.hasOwnProperty.call(portalRoles, value);
}
