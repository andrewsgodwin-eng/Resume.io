import React from "react";
import { Plus } from "lucide-react";
import {
  Button,
  FormField,
  SectionHeader,
  ItemCard,
  EmptyState,
} from "../ui/Primitives";

export default function EducationForm({ data, onChange }) {
  const handleAddEducation = () => {
    onChange({
      ...data,
      education: [
        ...data.education,
        {
          institution: "",
          degree: "",
          field: "",
          location: "",
          startDate: "",
          endDate: "",
          gpa: "",
          honors: "",
        },
      ],
    });
  };

  const handleRemoveEducation = (index) => {
    const updated = data.education.filter((_, i) => i !== index);
    onChange({ ...data, education: updated });
  };

  const handleEduChange = (index, field, value) => {
    const updated = [...data.education];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, education: updated });
  };

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Education"
        description="Your academic background, degrees, and notable honors."
        action={
          <Button variant="outlineMoss" size="sm" onClick={handleAddEducation}>
            <Plus className="w-3.5 h-3.5" />
            Add Education
          </Button>
        }
      />

      {data.education.length === 0 ? (
        <EmptyState
          message="No education history added yet."
          actionLabel="Add Degree or School"
          onAction={handleAddEducation}
        />
      ) : (
        <div className="space-y-4">
          {data.education.map((edu, idx) => (
            <ItemCard
              key={idx}
              label={`Degree #${idx + 1}`}
              onRemove={() => handleRemoveEducation(idx)}
              removeLabel={`Remove degree ${idx + 1}`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  label="College / University"
                  required
                  type="text"
                  placeholder="e.g. Stanford University"
                  value={edu.institution || ""}
                  onChange={(e) => handleEduChange(idx, "institution", e.target.value)}
                />
                <FormField
                  label="Degree"
                  required
                  type="text"
                  placeholder="e.g. Bachelor of Science"
                  value={edu.degree || ""}
                  onChange={(e) => handleEduChange(idx, "degree", e.target.value)}
                />
                <FormField
                  label="Field of Study / Major"
                  type="text"
                  placeholder="e.g. Computer Science & AI"
                  value={edu.field || ""}
                  onChange={(e) => handleEduChange(idx, "field", e.target.value)}
                />
                <FormField
                  label="Location"
                  type="text"
                  placeholder="e.g. Stanford, CA"
                  value={edu.location || ""}
                  onChange={(e) => handleEduChange(idx, "location", e.target.value)}
                />

                <div className="grid grid-cols-2 gap-2">
                  <FormField
                    label="Start Date"
                    type="text"
                    placeholder="e.g. 2018-09"
                    value={edu.startDate || ""}
                    onChange={(e) => handleEduChange(idx, "startDate", e.target.value)}
                  />
                  <FormField
                    label="Graduation Date"
                    type="text"
                    placeholder="e.g. 2022-05"
                    value={edu.endDate || ""}
                    onChange={(e) => handleEduChange(idx, "endDate", e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <FormField
                    label="GPA (Optional)"
                    type="text"
                    placeholder="e.g. 3.9 / 4.0"
                    value={edu.gpa || ""}
                    onChange={(e) => handleEduChange(idx, "gpa", e.target.value)}
                  />
                  <FormField
                    label="Honors & Awards"
                    type="text"
                    placeholder="e.g. Dean's Honor List"
                    value={edu.honors || ""}
                    onChange={(e) => handleEduChange(idx, "honors", e.target.value)}
                  />
                </div>
              </div>
            </ItemCard>
          ))}
        </div>
      )}
    </div>
  );
}
