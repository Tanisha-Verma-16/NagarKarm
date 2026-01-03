import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download, Filter, FileSpreadsheet } from "lucide-react";
import React from "react";

const attendanceLog = [
  { id: "MCD001", name: "Rahul Gupta", dept: "Engineering", timeIn: "09:05 AM", timeOut: "05:30 PM", status: "Present" },
  { id: "MCD002", name: "Sneha Patel", dept: "Health", timeIn: "08:55 AM", timeOut: "05:15 PM", status: "Present" },
  { id: "MCD003", name: "Amit Singh", dept: "Sanitation", timeIn: "--", timeOut: "--", status: "Absent" },
  { id: "MCD004", name: "Zara Khan", dept: "Admin", timeIn: "10:15 AM", timeOut: "06:00 PM", status: "Late" },
  { id: "MCD005", name: "Vikramjeet", dept: "Education", timeIn: "09:00 AM", timeOut: "05:00 PM", status: "Present" },
  { id: "MCD006", name: "Pooja Sharma", dept: "Engineering", timeIn: "09:10 AM", timeOut: "05:40 PM", status: "Present" },
];

export default function Attendance() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  return (
    <DashboardLayout>
      <div className="flex flex-col space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-heading font-bold tracking-tight text-foreground">Attendance</h2>
            <p className="text-muted-foreground">Monitor daily attendance and leave records.</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <FileSpreadsheet className="h-4 w-4 mr-2" />
              Export Log
            </Button>
            <Button>Mark Attendance</Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-12">
          {/* Sidebar with Calendar and Filters */}
          <div className="md:col-span-4 lg:col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Select Date</CardTitle>
              </CardHeader>
              <CardContent className="p-0 flex justify-center pb-4">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md border shadow-none"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Department</label>
                  <Select defaultValue="all">
                    <SelectTrigger>
                      <SelectValue placeholder="Select Department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      <SelectItem value="engineering">Engineering</SelectItem>
                      <SelectItem value="health">Health</SelectItem>
                      <SelectItem value="sanitation">Sanitation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Status</label>
                  <Select defaultValue="all">
                    <SelectTrigger>
                      <SelectValue placeholder="Select Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="present">Present</SelectItem>
                      <SelectItem value="absent">Absent</SelectItem>
                      <SelectItem value="late">Late</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full" variant="secondary">Apply Filters</Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="md:col-span-8 lg:col-span-9 space-y-6">
            {/* Quick Stats Row */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="bg-emerald-50 border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900">
                <CardContent className="p-4 text-center">
                  <div className="text-sm font-medium text-emerald-800 dark:text-emerald-400">Present</div>
                  <div className="text-2xl font-bold text-emerald-900 dark:text-emerald-300">4,120</div>
                </CardContent>
              </Card>
              <Card className="bg-rose-50 border-rose-100 dark:bg-rose-950/20 dark:border-rose-900">
                <CardContent className="p-4 text-center">
                  <div className="text-sm font-medium text-rose-800 dark:text-rose-400">Absent</div>
                  <div className="text-2xl font-bold text-rose-900 dark:text-rose-300">342</div>
                </CardContent>
              </Card>
              <Card className="bg-amber-50 border-amber-100 dark:bg-amber-950/20 dark:border-amber-900">
                <CardContent className="p-4 text-center">
                  <div className="text-sm font-medium text-amber-800 dark:text-amber-400">Late Arrival</div>
                  <div className="text-2xl font-bold text-amber-900 dark:text-amber-300">118</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Attendance Log</CardTitle>
                  <CardDescription>
                    Records for {date?.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Time In</TableHead>
                      <TableHead>Time Out</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attendanceLog.map((record) => (
                      <TableRow key={record.id}>
                        <TableCell className="font-mono text-xs">{record.id}</TableCell>
                        <TableCell className="font-medium">{record.name}</TableCell>
                        <TableCell>{record.dept}</TableCell>
                        <TableCell>{record.timeIn}</TableCell>
                        <TableCell>{record.timeOut}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={
                            record.status === 'Present' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                            record.status === 'Absent' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                            'bg-amber-50 text-amber-700 border-amber-200'
                          }>
                            {record.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">Edit</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
