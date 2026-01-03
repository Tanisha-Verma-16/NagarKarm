import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MoreHorizontal, Plus, Search, Filter, MapPin } from "lucide-react";

const employees = [
  { id: "MCD001", name: "Rahul Gupta", role: "Junior Engineer", dept: "Engineering", location: "West Zone", status: "Active" },
  { id: "MCD002", name: "Sneha Patel", role: "Medical Officer", dept: "Health", location: "Civil Lines", status: "Active" },
  { id: "MCD003", name: "Amit Singh", role: "Sanitation Supervisor", dept: "Sanitation", location: "Rohini", status: "On Leave" },
  { id: "MCD004", name: "Zara Khan", role: "Clerk", dept: "Admin", location: "HQ", status: "Active" },
  { id: "MCD005", name: "Vikramjeet Singh", role: "Teacher", dept: "Education", location: "South Zone", status: "Active" },
  { id: "MCD006", name: "Pooja Sharma", role: "Assistant Engineer", dept: "Engineering", location: "East Zone", status: "Probation" },
];

export default function Employees() {
  return (
    <DashboardLayout>
       <div className="flex flex-col space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-heading font-bold tracking-tight text-foreground">Employee Directory</h2>
            <p className="text-muted-foreground">Manage employee records, transfers, and profiles.</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Employee
          </Button>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-1 max-w-sm">
            <div className="relative w-full">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search by name, ID, or role..." className="pl-8" />
            </div>
          </div>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>

        <div className="rounded-md border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">ID</TableHead>
                <TableHead>Employee</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell className="font-mono text-xs">{employee.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{employee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-medium text-sm">{employee.name}</span>
                        <span className="text-xs text-muted-foreground">{employee.role}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{employee.dept}</TableCell>
                  <TableCell>
                    <div className="flex items-center text-muted-foreground">
                      <MapPin className="h-3 w-3 mr-1" />
                      {employee.location}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={
                        employee.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                        employee.status === 'On Leave' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                        'bg-blue-50 text-blue-700 border-blue-200'
                      }>
                      {employee.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>View Profile</DropdownMenuItem>
                        <DropdownMenuItem>Edit Details</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Initiate Transfer</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Suspend Employee</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </DashboardLayout>
  );
}
