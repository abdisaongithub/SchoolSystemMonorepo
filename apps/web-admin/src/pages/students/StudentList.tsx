import { useState, useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  flexRender,
  ColumnDef,
} from '@tanstack/react-table';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Search, UserPlus, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface Student {
  id: string;
  name: string;
  grade: string;
  parentName: string;
  parentPhone: string;
  status: 'Paid' | 'Pending' | 'Overdue';
}

const STUDENTS_DATA: Student[] = [
  { id: '1', name: 'Alice Johnson', grade: '10th', parentName: 'Robert Johnson', parentPhone: '555-0101', status: 'Paid' },
  { id: '2', name: 'Bob Smith', grade: '11th', parentName: 'Sarah Smith', parentPhone: '555-0102', status: 'Pending' },
  { id: '3', name: 'Charlie Brown', grade: '9th', parentName: 'James Brown', parentPhone: '555-0103', status: 'Overdue' },
  { id: '4', name: 'Diana Prince', grade: '12th', parentName: 'Hippolyta Prince', parentPhone: '555-0104', status: 'Paid' },
  { id: '5', name: 'Evan Wright', grade: '10th', parentName: 'Gary Wright', parentPhone: '555-0105', status: 'Paid' },
  { id: '6', name: 'Fiona Gallagher', grade: '11th', parentName: 'Frank Gallagher', parentPhone: '555-0106', status: 'Overdue' },
];

const StudentList = () => {
  const [globalFilter, setGlobalFilter] = useState('');

  const columns = useMemo<ColumnDef<Student>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'Student Name',
        cell: ({ row }) => <div className="font-medium">{row.getValue('name')}</div>,
      },
      {
        accessorKey: 'grade',
        header: 'Grade',
      },
      {
        accessorKey: 'parentPhone',
        header: 'Parent Contact',
        cell: ({ row }) => (
            <div className="flex flex-col">
                <span className="text-xs text-muted-foreground">{row.original.parentName}</span>
                <span>{row.getValue('parentPhone')}</span>
            </div>
        )
      },
      {
        accessorKey: 'status',
        header: 'Tuition Status',
        cell: ({ row }) => {
          const status = row.getValue('status') as string;
          return (
            <Badge 
              variant={
                status === 'Paid' ? 'default' : 
                status === 'Pending' ? 'secondary' : 'destructive'
              }
            >
              {status}
            </Badge>
          );
        },
      },
      {
        id: 'actions',
        cell: () => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem>View details</DropdownMenuItem>
              <DropdownMenuItem>Edit student</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data: STUDENTS_DATA,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      globalFilter,
    },
    onGlobalFilterChange: setGlobalFilter,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Students</h1>
          <p className="text-muted-foreground">Manage student enrollment and records.</p>
        </div>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" />
          Add Student
        </Button>
      </div>

      <div className="flex items-center py-4">
        <div className="relative w-72">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search students..."
            value={globalFilter ?? ''}
            onChange={(event) => setGlobalFilter(event.target.value)}
            className="pl-8"
          />
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default StudentList;
