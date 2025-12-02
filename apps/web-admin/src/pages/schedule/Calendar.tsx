import { Calendar as BigCalendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useState } from 'react';

// Setup the localizer by providing the moment (or globalize, or Luxon) instance
const localizer = momentLocalizer(moment);

const EVENTS = [
  {
    id: 1,
    title: 'Math 101 - Algebra',
    start: new Date(new Date().setHours(9, 0, 0, 0)),
    end: new Date(new Date().setHours(10, 30, 0, 0)),
    resourceId: 1,
  },
  {
    id: 2,
    title: 'History 202 - World War II',
    start: new Date(new Date().setHours(11, 0, 0, 0)),
    end: new Date(new Date().setHours(12, 30, 0, 0)),
    resourceId: 2,
  },
  {
    id: 3,
    title: 'Physics Lab',
    start: new Date(new Date().setHours(14, 0, 0, 0)),
    end: new Date(new Date().setHours(16, 0, 0, 0)),
    resourceId: 1,
  },
  {
    id: 4,
    title: 'Staff Meeting',
    start: moment().add(1, 'days').set({ hour: 10, minute: 0 }).toDate(),
    end: moment().add(1, 'days').set({ hour: 11, minute: 0 }).toDate(),
    resourceId: 3,
  }
];

const Calendar = () => {
  const [view, setView] = useState<'month' | 'week' | 'day' | 'agenda'>('week');

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Schedule</h1>
        <p className="text-muted-foreground">View and manage classes and events.</p>
      </div>

      <Card className="flex-1 flex flex-col">
        <CardHeader>
          <CardTitle>Weekly Calendar</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 p-0">
            <div className="h-[600px] p-4">
                <BigCalendar
                    localizer={localizer}
                    events={EVENTS}
                    startAccessor="start"
                    endAccessor="end"
                    style={{ height: '100%' }}
                    view={view}
                    onView={(newView) => setView(newView)}
                    views={['month', 'week', 'day', 'agenda']}
                    min={new Date(0, 0, 0, 7, 0, 0)}
                    max={new Date(0, 0, 0, 18, 0, 0)}
                />
            </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Calendar;
