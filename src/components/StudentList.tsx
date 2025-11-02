import { User, MapPin, Bus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { busData, students } from '../data/busData';
import { Input } from './ui/input';
import { useState } from 'react';

interface StudentListProps {
  selectedBus: string | null;
}

export function StudentList({ selectedBus }: StudentListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.grade.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBus = !selectedBus || student.busId === selectedBus;
    return matchesSearch && matchesBus;
  });

  const getBusInfo = (busId: string) => {
    return busData.find(b => b.id === busId);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Student Directory
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Input
            placeholder="Search students by name or grade..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="mb-4"
          />
          
          <div className="space-y-3">
            {filteredStudents.map((student) => {
              const bus = getBusInfo(student.busId);
              return (
                <div
                  key={student.id}
                  className="flex items-center gap-4 p-4 border rounded-lg hover:bg-accent transition-colors"
                >
                  <Avatar>
                    <AvatarFallback className="bg-amber-100 text-amber-700">
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <h4 className="font-medium">{student.name}</h4>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-sm text-muted-foreground">{student.grade}</span>
                      <Badge variant="outline" className="text-xs">
                        {student.stop}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    {bus && (
                      <>
                        <div className="flex items-center gap-2 text-sm">
                          <Bus className="h-4 w-4 text-amber-600" />
                          <span>{bus.name}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Route {bus.route}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
            
            {filteredStudents.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No students found matching your search.
              </div>
            )}
          </div>
          
          <div className="mt-4 pt-4 border-t text-sm text-muted-foreground">
            Showing {filteredStudents.length} of {students.length} students
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
