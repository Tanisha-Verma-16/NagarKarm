import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, MapPin, Clock, MoreHorizontal, Filter } from "lucide-react";

const jobPostings = [
  {
    id: 1,
    title: "Sanitation Supervisor",
    department: "Sanitation",
    location: "West Zone",
    type: "Full-time",
    salary: "₹35,000 - ₹45,000",
    posted: "2 days ago",
    applicants: 45,
    status: "Active"
  },
  {
    id: 2,
    title: "Junior Civil Engineer",
    department: "Engineering",
    location: "Civil Lines",
    type: "Full-time",
    salary: "₹45,000 - ₹60,000",
    posted: "5 days ago",
    applicants: 128,
    status: "Active"
  },
  {
    id: 3,
    title: "Primary School Teacher",
    department: "Education",
    location: "Rohini Zone",
    type: "Contractual",
    salary: "₹25,000 - ₹30,000",
    posted: "1 week ago",
    applicants: 340,
    status: "Closing Soon"
  }
];

const candidates = [
  { name: "Rajesh Kumar", role: "Sanitation Supervisor", stage: "Applied", date: "Today" },
  { name: "Priya Singh", role: "Junior Civil Engineer", stage: "Screening", date: "Yesterday" },
  { name: "Amit Sharma", role: "Junior Civil Engineer", stage: "Interview", date: "2 days ago" },
  { name: "Sunita Verma", role: "Primary School Teacher", stage: "Offer Sent", date: "1 week ago" },
  { name: "Vikram Malhotra", role: "Sanitation Supervisor", stage: "Applied", date: "Today" },
];

export default function Recruitment() {
  return (
    <DashboardLayout>
      <div className="flex flex-col space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-heading font-bold tracking-tight text-foreground">Recruitment</h2>
            <p className="text-muted-foreground">Manage job postings and candidate applications.</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Post New Job
          </Button>
        </div>

        <Tabs defaultValue="active-jobs" className="space-y-4">
          <TabsList>
            <TabsTrigger value="active-jobs">Active Jobs</TabsTrigger>
            <TabsTrigger value="candidates">Candidates</TabsTrigger>
            <TabsTrigger value="interviews">Interview Schedule</TabsTrigger>
          </TabsList>

          <TabsContent value="active-jobs" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {jobPostings.map((job) => (
                <Card key={job.id} className="hover:border-primary/50 transition-colors cursor-pointer group">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <Badge variant={job.status === "Closing Soon" ? "destructive" : "secondary"} className="mb-2">
                        {job.status}
                      </Badge>
                      <Button variant="ghost" size="icon" className="h-8 w-8 -mr-3 -mt-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{job.title}</CardTitle>
                    <CardDescription className="flex items-center mt-1">
                      <MapPin className="h-3 w-3 mr-1" /> {job.location}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center justify-between">
                        <span>Department:</span>
                        <span className="font-medium text-foreground">{job.department}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Type:</span>
                        <span className="font-medium text-foreground">{job.type}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Salary:</span>
                        <span className="font-medium text-foreground">{job.salary}</span>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t flex items-center justify-between">
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="h-3 w-3 mr-1" /> {job.posted}
                      </div>
                      <div className="text-sm font-medium text-primary">
                        {job.applicants} Applicants
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="candidates" className="space-y-4">
             <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Applications</CardTitle>
                    <CardDescription>Review and manage incoming applications.</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" /> Filter
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {candidates.map((candidate, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-muted/30 transition-colors">
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarFallback>{candidate.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-sm">{candidate.name}</p>
                          <p className="text-xs text-muted-foreground">{candidate.role} • Applied {candidate.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge variant="outline" className={
                          candidate.stage === 'Offer Sent' ? 'bg-green-50 text-green-700 border-green-200' :
                          candidate.stage === 'Interview' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                          candidate.stage === 'Screening' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                          ''
                        }>{candidate.stage}</Badge>
                        <Button variant="ghost" size="sm">View</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
