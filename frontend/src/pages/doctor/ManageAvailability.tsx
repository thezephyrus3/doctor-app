import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAvailabilities,
  createAvailability,
  deleteAvailability,
} from "@/api/availability";
import { type Availability, type DayOfWeek } from "@/types/availability";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Trash2 } from "lucide-react";

const DAYS: DayOfWeek[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

export default function ManageAvailability() {
  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    day_of_week: "" as DayOfWeek,
    start_time: "",
    end_time: "",
  });

  const { data, isLoading } = useQuery({
    queryKey: ["my-availabilities"],
    queryFn: () => getAvailabilities().then((r) => r.data),
  });

  const createMutation = useMutation({
    mutationFn: () => createAvailability(form),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-availabilities"] });
      setForm({ day_of_week: "" as DayOfWeek, start_time: "", end_time: "" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteAvailability(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-availabilities"] });
    },
  });

  return (
    <div className="mx-auto max-w-2xl px-6 py-8 space-y-6">
      {/* Add new slot */}
      <Card>
        <CardHeader>
          <CardTitle>Add Availability</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              createMutation.mutate();
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label>Day of Week</Label>
              <Select
                value={form.day_of_week}
                onValueChange={(val) =>
                  setForm((p) => ({ ...p, day_of_week: val as DayOfWeek }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a day" />
                </SelectTrigger>
                <SelectContent>
                  {DAYS.map((day) => (
                    <SelectItem key={day} value={day} className="capitalize">
                      {day.charAt(0).toUpperCase() + day.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Start Time</Label>
                <Input
                  type="time"
                  value={form.start_time}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, start_time: e.target.value }))
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>End Time</Label>
                <Input
                  type="time"
                  value={form.end_time}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, end_time: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <Button type="submit" disabled={createMutation.isPending}>
              {createMutation.isPending ? "Adding..." : "Add Slot"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Existing slots */}
      <Card>
        <CardHeader>
          <CardTitle>Current Availability</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-gray-500 text-sm">Loading...</p>
          ) : data?.data.length === 0 ? (
            <p className="text-gray-500 text-sm">No availability set yet.</p>
          ) : (
            <div className="space-y-2">
              {data?.data.map((slot: Availability) => (
                <div
                  key={slot.id}
                  className="flex items-center justify-between rounded-lg border px-4 py-3"
                >
                  <div>
                    <p className="font-medium capitalize">{slot.day_of_week}</p>
                    <p className="text-sm text-gray-500">
                      {slot.start_time} — {slot.end_time}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteMutation.mutate(slot.id)}
                    disabled={deleteMutation.isPending}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
