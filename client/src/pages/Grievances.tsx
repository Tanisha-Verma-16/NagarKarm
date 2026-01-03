import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertCircle, CheckCircle2, Clock, Search } from "lucide-react";

const grievances = [
  {
    id: "GRV-2023-001",
    subject: "Incorrect Salary Deduction",
    filedBy: "Rajesh Kumar",
    department: "Sanitation",
    date: "2023-10-15",
    priority: "High",
    status: "Investigating",
    description: "My salary for September was deducted by ₹2000 despite full attendance."
  },
  {
    id: "GRV-2023-002",
    subject: "Harassment at Workplace",
    filedBy: "Anonymous",
    department: "Education",
    date: "2023-10-18",
    priority: "Critical",
    status: "Pending",
    description: "Report filed against supervisor for inappropriate behavior."
  },
  {
    id: "GRV-2023-003",
    subject: "Request for Transfer",
    filedBy: "Amit Singh",
    department: "Engineering",
    date: "2023-10-20",
    priority: "Medium",
    status: "Resolved",
    description: "Requesting transfer to West Zone due to family health issues."
  },
  {
    id: "GRV-2023-004",
    subject: "Equipment Safety Issue",
    filedBy: "Vikram Malhotra",
    department: "Sanitation",
    date: "2023-10-22",
    priority: "High",
    status: "Pending",
    description: "Protective gear provided is damaged and unsafe for use."
  }
];

export default function Grievances() {
  return (
    <DashboardLayout>
      <div className="flex flex-col space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-heading font-bold tracking-tight text-foreground">Grievance Redressal</h2>
            <p className="text-muted-foreground">File and track employee complaints and issues.</p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-destructive hover:bg-destructive/90 text-destructive-foreground">
                <AlertCircle className="h-4 w-4 mr-2" />
                File New Grievance
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>File a Grievance</DialogTitle>
                <DialogDescription>
                  Submit a new grievance. High priority issues are escalated immediately.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                  <Input id="subject" placeholder="Brief subject of the issue" />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="category" className="text-sm font-medium">Category</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="salary">Salary & Benefits</SelectItem>
                      <SelectItem value="harassment">Harassment & Misconduct</SelectItem>
                      <SelectItem value="safety">Workplace Safety</SelectItem>
                      <SelectItem value="transfer">Transfer & Posting</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <label htmlFor="description" className="text-sm font-medium">Description</label>
                  <Textarea id="description" placeholder="Detailed description of the grievance..." className="min-h-[100px]" />
                </div>
                <div className="flex items-center gap-2">
                   <input type="checkbox" id="anonymous" className="rounded border-gray-300" />
                   <label htmlFor="anonymous" className="text-sm">File Anonymously</label>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Submit Grievance</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          <Card className="md:col-span-3">
             <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle>Recent Grievances</CardTitle>
                  <div className="relative w-64">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search grievances..." className="pl-8" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {grievances.map((grievance) => (
                    <div key={grievance.id} className="group flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-lg border bg-card hover:shadow-md transition-shadow cursor-pointer">
                      <div className="space-y-1 mb-2 sm:mb-0">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-base group-hover:text-primary transition-colors">{grievance.subject}</span>
                          <Badge variant="outline" className="text-xs font-normal">{grievance.id}</Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Filed by <span className="font-medium text-foreground">{grievance.filedBy}</span> • {grievance.department} • {grievance.date}
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                         <Badge className={
                            grievance.priority === 'Critical' ? 'bg-rose-100 text-rose-800 hover:bg-rose-200' :
                            grievance.priority === 'High' ? 'bg-orange-100 text-orange-800 hover:bg-orange-200' :
                            'bg-blue-100 text-blue-800 hover:bg-blue-200'
                          }>
                            {grievance.priority}
                          </Badge>
                          
                          <div className={
                            grievance.status === 'Resolved' ? 'text-emerald-600 flex items-center text-sm font-medium' :
                            grievance.status === 'Investigating' ? 'text-blue-600 flex items-center text-sm font-medium' :
                            'text-amber-600 flex items-center text-sm font-medium'
                          }>
                            {grievance.status === 'Resolved' ? <CheckCircle2 className="h-4 w-4 mr-1" /> : 
                             grievance.status === 'Investigating' ? <Search className="h-4 w-4 mr-1" /> :
                             <Clock className="h-4 w-4 mr-1" />}
                            {grievance.status}
                          </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="bg-sidebar text-sidebar-foreground">
              <CardHeader>
                <CardTitle className="text-lg">Helpline</CardTitle>
                <CardDescription className="text-sidebar-foreground/70">Contact HR support directly.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold mb-1">1800-11-8765</div>
                <p className="text-sm text-sidebar-foreground/70">Mon-Sat, 9:00 AM - 6:00 PM</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Policy Documents</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2">
                <Button variant="outline" className="justify-start h-auto py-3 px-4">
                  <div className="text-left">
                    <div className="font-medium">Anti-Harassment Policy</div>
                    <div className="text-xs text-muted-foreground">PDF • 2.4 MB</div>
                  </div>
                </Button>
                <Button variant="outline" className="justify-start h-auto py-3 px-4">
                  <div className="text-left">
                    <div className="font-medium">Leave & Attendance Rules</div>
                    <div className="text-xs text-muted-foreground">PDF • 1.8 MB</div>
                  </div>
                </Button>
                 <Button variant="outline" className="justify-start h-auto py-3 px-4">
                  <div className="text-left">
                    <div className="font-medium">Transfer Guidelines 2024</div>
                    <div className="text-xs text-muted-foreground">PDF • 3.1 MB</div>
                  </div>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
