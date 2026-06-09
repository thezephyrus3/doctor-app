import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getMyProfile, upsertProfile } from "@/api/doctors";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ManageProfile() {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["my-profile"],
    queryFn: () => getMyProfile().then((r) => r.data),
  });

  const [form, setForm] = useState({
    specialization: "",
    bio: "",
    consultation_fee: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  // Pre-fill the form when data loads
  useEffect(() => {
    if (data) {
      setForm({
        specialization: data.data?.specialization ?? "",
        bio: data.data?.bio ?? "",
        consultation_fee: String(data.data?.consultation_fee ?? ""),
      });
    }
  }, [data]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const mutation = useMutation({
    mutationFn: () =>
      upsertProfile({
        specialization: form.specialization,
        bio: form.bio,
        consultation_fee: Number(form.consultation_fee),
      }),
    onSuccess: () => {
      setSuccess(true);
      queryClient.invalidateQueries({ queryKey: ["my-profile"] });
      setTimeout(() => setSuccess(false), 3000);
    },
    onError: (err: any) => {
      if (err.response?.data?.errors) {
        const laravelErrors: Record<string, string> = {};
        Object.entries(err.response.data.errors).forEach(([key, val]) => {
          laravelErrors[key] = (val as string[])[0];
        });
        setErrors(laravelErrors);
      }
    },
  });

  if (isLoading)
    return <p className="p-8 text-center text-gray-500">Loading profile...</p>;

  return (
    <div className="mx-auto max-w-lg px-6 py-8">
      <Card>
        <CardHeader>
          <CardTitle>My Profile</CardTitle>
        </CardHeader>
        <CardContent>
          {success && (
            <div className="mb-4 rounded-md bg-green-50 p-3 text-sm text-green-700">
              Profile updated successfully.
            </div>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              mutation.mutate();
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="specialization">Specialization</Label>
              <Input
                id="specialization"
                name="specialization"
                value={form.specialization}
                onChange={handleChange}
                placeholder="e.g. Cardiology"
                required
              />
              {errors.specialization && (
                <p className="text-xs text-red-500">{errors.specialization}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                name="bio"
                value={form.bio}
                onChange={handleChange}
                placeholder="Tell patients about yourself..."
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="consultation_fee">Consultation Fee (RM)</Label>
              <Input
                id="consultation_fee"
                name="consultation_fee"
                type="number"
                min="0"
                step="0.01"
                value={form.consultation_fee}
                onChange={handleChange}
                required
              />
              {errors.consultation_fee && (
                <p className="text-xs text-red-500">
                  {errors.consultation_fee}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Saving..." : "Save Profile"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
