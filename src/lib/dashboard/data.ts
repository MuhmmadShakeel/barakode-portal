export type Role = "admin" | "student" | "teacher" | "intern" | "employee";
export type Section = { slug: string; title: string; description: string; actions: string[]; rows: { name: string; detail: string; status: string; date: string }[] };

const common: Section[] = [
  { slug: "attendance", title: "Attendance", description: "Review attendance, breaks, scheduled time and correction requests.", actions: ["Check in", "Start break", "Check out", "Request correction"], rows: [{name:"Attendance session",detail:"Scheduled day · 9:00 AM–5:00 PM",status:"Completed",date:"Nov 28, 2026"},{name:"Correction request",detail:"Missed check-out · awaiting review",status:"Pending",date:"Nov 27, 2026"},{name:"Attendance session",detail:"Scheduled day · 9:00 AM–5:00 PM",status:"Completed",date:"Nov 26, 2026"}] },
  { slug: "tasks", title: "Tasks", description: "Follow assigned work, submit evidence and review feedback.", actions: ["View details", "Update status", "Submit work"], rows: [{name:"Prepare project update",detail:"Due Dec 4 · Medium priority",status:"In progress",date:"Dec 4, 2026"},{name:"Review learning materials",detail:"Due Dec 6 · Normal priority",status:"To do",date:"Dec 6, 2026"},{name:"Submit weekly work",detail:"Reviewer feedback available",status:"Revision required",date:"Nov 29, 2026"}] },
  { slug: "reports", title: "Daily reports", description: "Record your progress, blockers and next steps; follow review feedback.", actions: ["New report", "View feedback"], rows: [{name:"Daily report",detail:"Work completed and next steps",status:"Submitted",date:"Nov 30, 2026"},{name:"Daily report",detail:"Reviewer feedback available",status:"Reviewed",date:"Nov 27, 2026"}] },
  { slug: "notifications", title: "Notifications", description: "Updates and reminders relevant to your work and learning.", actions: ["Mark all read"], rows: [{name:"Task update",detail:"A task is ready for your attention",status:"Unread",date:"Nov 30, 2026"},{name:"Report reviewed",detail:"Feedback has been added to your report",status:"Read",date:"Nov 28, 2026"}] },
  { slug: "profile", title: "My profile", description: "Review your profile and account information.", actions: ["Edit profile"], rows: [{name:"Contact details",detail:"Name, email and phone",status:"Active",date:"Updated recently"},{name:"Account",detail:"Role and access information",status:"Active",date:"Updated recently"}] },
];
const section = (slug: string, title: string, description: string, actions: string[], rows: Section["rows"]): Section => ({slug,title,description,actions,rows});
const sample = (name:string, detail:string, status="Active"): Section["rows"] => [{name,detail,status,date:"Nov 30, 2026"},{name:`${name} review`,detail:"Sample record for this workspace",status:"Pending",date:"Nov 27, 2026"}];
const admin: Section[] = [
 section("people","People & permissions","Manage profiles, roles, departments and access.",["Create user","Edit or deactivate","Assign roles","Manage permissions"],sample("User profile","Department · assigned role")),
 section("organization","Organization & schedules","Manage departments, schedules, holidays and settings.",["Add department","Configure schedule","Organization settings"],sample("Work schedule","Department · effective schedule")),
 section("attendance-review","Attendance review","Review attendance, schedule comparisons and correction decisions.",["Review attendance","Approve or reject correction"],sample("Correction request","Original event and request history","Pending")),
 section("work-management","Projects & tasks","Assign operational work, review submissions and keep task history.",["Create task","Assign reviewer","Review submission"],sample("Project task","Assigned user · due date","Under review")),
 section("report-review","Report review","Review reports by person, role, department and date.",["Review report","Request revision","Export report"],sample("Daily report","Submitted by team member","Submitted")),
 section("recruitment","Recruitment","Manage vacancies, applications, interviews and applicant conversion.",["Create vacancy","Review application","Schedule interview","Convert selected applicant"],sample("Job application","Application · sample vacancy","Pending")),
 section("enrollments","Enrollments","Review requests, capacity and enrollment decisions.",["Review request","Approve","Reject or waitlist"],sample("Enrollment request","Course · sample batch","Pending")),
 section("learning-management","Courses & batches","Manage courses, batches, tutor assignments and learner access.",["Create course","Create batch","Assign tutor","Assign learners"],sample("Course batch","Tutor · schedule · capacity")),
 section("performance","Performance","Review transparent criteria, supporting records and evaluations.",["Review evaluation","Configure criteria"],sample("Performance review","Review period · supporting indicators","In review")),
 section("announcements","Announcements","Manage audience-specific company announcements.",["Create announcement","Publish announcement"],sample("Company update","Audience · active period")),
 section("certificates","Certificates","Review completion and approve certificate issuance.",["Review completion","Issue certificate"],sample("Completion request","Learner · course","Pending")),
 section("audit-exports","Audit & exports","Review administrative activity and prepare filtered exports.",["View audit details","Export report"],sample("Permission updated","Actor · affected record","Recorded")),
 section("settings","Settings & records","Manage notification settings, attachments and organization preferences.",["Notification settings","Manage attachments","Edit settings"],sample("Notification preferences","In-app and email events")),
];
const student: Section[] = [
 section("enrollments","My enrollments","Follow enrollment decisions and approved course access.",["View enrollment","View course"],sample("Web foundations","Batch · enrollment period","Approved")),
 section("courses","Courses & classes","Find your approved courses, tutor, schedule and resources.",["Open course","View schedule","Open resource"],sample("Web foundations","Tutor · assigned batch")),
 section("roadmap","Learning roadmap","Follow topics and track learning progress.",["View topic","Update progress"],sample("Introduction to web","Week 1 · learning topic","In progress")),
 section("assignments","Assignments","Submit learning work and review tutor feedback.",["View assignment","Submit work","View feedback"],sample("Practical assignment","Due date · assigned tutor","To do")),
 section("results","Results & progress","View released results and progress based on recorded work.",["View result","View progress"],sample("Assessment result","Tutor feedback · course","Released")),
 section("certificates","Certificates","Access certificates after completion and issuance.",["View certificate"],sample("Course certificate","Available after authorized issuance","Pending")),
];
const teacher: Section[] = [
 section("batches","My batches","Review assigned batches, learners and schedules.",["View batch","View learners","View schedule"],sample("Web foundations batch","Assigned learners · schedule")),
 section("course-content","Course content & resources","Manage permitted course topics, resources and published updates.",["View course","Edit content","Add resource"],sample("Course module","Assigned course · published content")),
 section("roadmaps","Learning roadmaps","Organize learning topics and resources for assigned batches.",["Create roadmap","Publish roadmap"],sample("Week 1 roadmap","Assigned batch · learning topics","Draft")),
 section("teaching-tasks","Learning tasks","Assign and follow up on learning tasks for authorized learners.",["Assign task","Review task"],sample("Practice exercise","Assigned batch · deadline","In progress")),
 section("assignments","Assignments & submissions","Create assignments and review work from assigned learners.",["Create assignment","Review submission","Give feedback"],sample("Assignment submission","Learner · assigned batch","Under review")),
 section("learner-reports","Learner reports","Review reports from assigned students and interns.",["Review report","Request revision"],sample("Learning report","Assigned learner · daily report","Submitted")),
 section("learner-attendance","Learner attendance","View attendance for assigned learners and batches.",["View attendance"],sample("Batch attendance","Assigned batch · session")),
 section("evaluations","Learner progress","Record structured feedback and view learning progress.",["View progress","Add evaluation"],sample("Learner evaluation","Review period · criteria","In review")),
];
const intern: Section[] = [
 section("internship","My internship","Review your program, mentor, department and dates.",["View program"],sample("Internship program","Mentor · department · dates")),
 section("roadmap","Internship roadmap","Follow practical learning topics and program milestones.",["View topic","Update progress"],sample("Program roadmap","Week 1 · practical learning","In progress")),
 section("assignments","Assignments","Review and submit practical or learning assignments.",["View assignment","Submit work"],sample("Practical assignment","Mentor · due date","To do")),
 section("feedback","Mentor feedback","Review feedback and evaluations from your mentor.",["View feedback","View evaluation"],sample("Mentor feedback","Task review · mentor","Reviewed")),
 section("progress","My progress","View attendance, roadmap and work progress.",["View progress","View final evaluation"],sample("Program progress","Attendance · tasks · roadmap","In progress")),
 section("certificates","Certificates","View certificates issued for completed programs.",["View certificate"],sample("Program certificate","Available after authorized issuance","Pending")),
];
const employee: Section[] = [
 section("projects","My projects","Review projects and shared work you are assigned to.",["View project","View shared resources"],sample("Team project","Project membership · tasks")),
 section("leave","Leave requests","Request leave and review decisions.",["Request leave","View decision"],sample("Leave request","Dates · leave type","Pending")),
 section("performance","My performance","Review performance feedback and supporting indicators.",["View review"],sample("Performance review","Review period · feedback","Reviewed")),
 section("announcements","Announcements","Read active announcements for your audience.",["View announcement"],sample("Company update","Active announcement")),
];
export const roleInfo: Record<Role,{label:string; subtitle:string; sections:Section[]}> = {
 admin:{label:"Admin",subtitle:"Organization workspace",sections:admin}, student:{label:"Student",subtitle:"Learning workspace",sections:student}, teacher:{label:"Teacher",subtitle:"Teaching workspace",sections:teacher}, intern:{label:"Intern",subtitle:"Internship workspace",sections:intern}, employee:{label:"Employee",subtitle:"Work workspace",sections:employee},
};
export function getSections(role:Role):Section[] { return [...roleInfo[role].sections,...common]; }
