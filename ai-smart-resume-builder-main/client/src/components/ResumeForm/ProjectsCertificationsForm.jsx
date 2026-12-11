import React from "react";
import { Plus } from "lucide-react";
import {
  Button,
  FormField,
  SectionHeader,
  ItemCard,
  EmptyState,
} from "../ui/Primitives";

export default function ProjectsCertificationsForm({ data, onChange }) {
  const handleAddProject = () => {
    onChange({
      ...data,
      projects: [
        ...data.projects,
        {
          title: "",
          description: "",
          techStack: [],
          githubUrl: "",
          liveUrl: "",
          highlights: [""],
        },
      ],
    });
  };

  const handleRemoveProject = (index) => {
    const updated = data.projects.filter((_, i) => i !== index);
    onChange({ ...data, projects: updated });
  };

  const handleProjectChange = (index, field, value) => {
    const updated = [...data.projects];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, projects: updated });
  };

  const handleAddCert = () => {
    onChange({
      ...data,
      certifications: [
        ...data.certifications,
        {
          name: "",
          issuer: "",
          date: "",
          url: "",
        },
      ],
    });
  };

  const handleRemoveCert = (index) => {
    const updated = data.certifications.filter((_, i) => i !== index);
    onChange({ ...data, certifications: updated });
  };

  const handleCertChange = (index, field, value) => {
    const updated = [...data.certifications];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, certifications: updated });
  };

  return (
    <div className="space-y-8">
      {/* Projects Section */}
      <div className="space-y-4">
        <SectionHeader
          title="Featured Projects"
          description="Showcase software products, open-source work, and key apps."
          action={
            <Button variant="outlineMoss" size="sm" onClick={handleAddProject}>
              <Plus className="w-3.5 h-3.5" />
              Add Project
            </Button>
          }
        />

        {data.projects.length === 0 ? (
          <EmptyState
            message="No projects added yet."
            actionLabel="Add Your First Project"
            onAction={handleAddProject}
          />
        ) : (
          <div className="space-y-4">
            {data.projects.map((proj, idx) => (
              <ItemCard
                key={idx}
                label={`Project #${idx + 1}`}
                onRemove={() => handleRemoveProject(idx)}
                removeLabel={`Remove project ${idx + 1}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    label="Project Title"
                    required
                    type="text"
                    placeholder="e.g. AI Resume Builder"
                    value={proj.title || ""}
                    onChange={(e) => handleProjectChange(idx, "title", e.target.value)}
                  />
                  <FormField
                    label="Tech Stack (Comma-separated)"
                    type="text"
                    placeholder="e.g. React, Node.js, Tailwind, MongoDB"
                    value={(proj.techStack || []).join(", ")}
                    onChange={(e) => {
                      const arr = e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean);
                      handleProjectChange(idx, "techStack", arr);
                    }}
                  />
                  <FormField
                    label="GitHub Repository URL"
                    type="text"
                    placeholder="e.g. github.com/username/project"
                    value={proj.githubUrl || ""}
                    onChange={(e) => handleProjectChange(idx, "githubUrl", e.target.value)}
                  />
                  <FormField
                    label="Live Application Demo URL"
                    type="text"
                    placeholder="e.g. https://myprojectdemo.app"
                    value={proj.liveUrl || ""}
                    onChange={(e) => handleProjectChange(idx, "liveUrl", e.target.value)}
                  />
                </div>

                <FormField
                  as="textarea"
                  rows={2}
                  label="Project Description & Impact"
                  placeholder="Briefly describe what problem this project solves and the measurable outcomes..."
                  value={proj.description || ""}
                  onChange={(e) => handleProjectChange(idx, "description", e.target.value)}
                />
              </ItemCard>
            ))}
          </div>
        )}
      </div>

      {/* Certifications Section */}
      <div className="space-y-4 pt-5 border-t border-sand">
        <SectionHeader
          title="Certifications & Licenses"
          description="Add recognized credentials and professional badges."
          action={
            <Button variant="outlineMoss" size="sm" onClick={handleAddCert}>
              <Plus className="w-3.5 h-3.5" />
              Add Credential
            </Button>
          }
        />

        {data.certifications.length === 0 ? (
          <EmptyState
            message="No certifications or licenses added yet."
            actionLabel="Add a Credential"
            onAction={handleAddCert}
          />
        ) : (
          <div className="space-y-4">
            {data.certifications.map((cert, idx) => (
              <ItemCard
                key={idx}
                label={`Certificate #${idx + 1}`}
                onRemove={() => handleRemoveCert(idx)}
                removeLabel={`Remove certificate ${idx + 1}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <FormField
                    label="Certificate Name"
                    required
                    type="text"
                    placeholder="e.g. AWS Certified Solutions Architect"
                    value={cert.name || ""}
                    onChange={(e) => handleCertChange(idx, "name", e.target.value)}
                  />
                  <FormField
                    label="Issuing Organization"
                    required
                    type="text"
                    placeholder="e.g. Amazon Web Services"
                    value={cert.issuer || ""}
                    onChange={(e) => handleCertChange(idx, "issuer", e.target.value)}
                  />
                  <FormField
                    label="Date Awarded"
                    type="text"
                    placeholder="e.g. 2023-11"
                    value={cert.date || ""}
                    onChange={(e) => handleCertChange(idx, "date", e.target.value)}
                  />
                  <FormField
                    label="Verification URL (Optional)"
                    type="text"
                    placeholder="e.g. yourcredentiallink.com"
                    value={cert.url || ""}
                    onChange={(e) => handleCertChange(idx, "url", e.target.value)}
                  />
                </div>
              </ItemCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
