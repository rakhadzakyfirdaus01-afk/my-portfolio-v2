"use client";

import { useState } from "react";
import { projects, Project } from "@/data/projects";
import ProjectModal, { ProjectModalTab } from "./ProjectModal";
import { Eye, ArrowUpRight, BookOpen } from "lucide-react";

type FilterId = "all" | "web-ai" | "cross-platform";

function ProjectMediaPlate({ project, featured }: { project: Project; featured?: boolean }) {
  if (project.imageMode === "screenshot") {
    return (
      <div
        className={`relative overflow-hidden bg-[#ede7d8] ${
          featured ? "aspect-[16/10] h-full w-full" : "aspect-[16/10] w-full"
        }`}
      >
        <img
          src={project.image}
          alt={`Tangkapan layar ${project.title}`}
          width={1280}
          height={800}
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-md border border-[#cec3ae] bg-[#fffdf8]/95 px-2.5 py-1 text-xs font-semibold text-[#231a14]">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#355331]" />
          <span>Aktif Online</span>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{ backgroundColor: project.iconBg || "#1a1816" }}
      className="relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-4 overflow-hidden p-6"
    >
      <img
        src={project.image}
        alt={`Ikon aplikasi ${project.title}`}
        width={112}
        height={112}
        className="h-24 w-24 rounded-2xl border border-black/15 object-cover shadow-md sm:h-28 sm:w-28"
      />
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {project.platforms.map((platform) => (
          <span
            key={platform}
            className="rounded-md bg-[#fffdf8]/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#231a14]"
          >
            {platform}
          </span>
        ))}
      </div>
      <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-md border border-[#cec3ae] bg-[#fffdf8]/95 px-2.5 py-1 text-xs font-semibold text-[#231a14]">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#355331]" />
        <span>Aktif Online</span>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalTab, setModalTab] = useState<ProjectModalTab>("case-study");
  const [filter, setFilter] = useState<FilterId>("all");

  const openModal = (project: Project, tab: ProjectModalTab) => {
    setModalTab(tab);
    setSelectedProject(project);
  };

  const filteredProjects = projects.filter((p) => {
    if (filter === "web-ai") return p.category === "web" || p.category === "ai";
    if (filter === "cross-platform") return p.category === "cross-platform";
    return true;
  });

  const filterTabs: Array<{ id: FilterId; label: string }> = [
    { id: "all", label: `Semua (${projects.length})` },
    { id: "web-ai", label: "Web & AI (2)" },
    { id: "cross-platform", label: "Lintas Platform (3)" },
  ];

  const [leadProject, ...restProjects] = filteredProjects;

  return (
    <section
      id="proyek"
      className="relative scroll-mt-20 border-t border-[#cec3ae] bg-transparent py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#a64224]">
              04 / Proyek
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#231a14] sm:text-4xl">
              Karya dan Ekosistem Aplikasi
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#4d4539]">
              Lima aplikasi nyata yang sudah di-deploy online, lengkap dengan studi kasus dan pratinjau langsung di tempat.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter kategori proyek"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#cec3ae] bg-[#fffdf8] p-1"
          >
            {filterTabs.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[44px] rounded-md px-3.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-[#a64224] text-white"
                      : "text-[#4d4539] hover:bg-[#ede7d8] hover:text-[#231a14]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Proyek Utama Lebar Penuh (Hirarki Visual Asimetris, R-14) */}
        {leadProject && (
          <article className="mt-10 overflow-hidden rounded-xl border border-[#cec3ae] bg-[#fffdf8]">
            <div className="grid lg:grid-cols-12">
              <div className="border-b border-[#cec3ae] lg:col-span-7 lg:border-r lg:border-b-0">
                <ProjectMediaPlate project={leadProject} featured />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <p className="font-mono text-xs text-[#4d4539]">
                    {leadProject.caseStudy.company} &middot; {leadProject.caseStudy.period}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-semibold text-[#231a14]">
                    {leadProject.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#a64224]">
                    {leadProject.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#4d4539]">
                    {leadProject.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {leadProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#ede7d8] px-2.5 py-1 text-xs font-medium text-[#231a14]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-[#ede7d8] pt-5">
                  <button
                    type="button"
                    onClick={() => openModal(leadProject, "case-study")}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#a64224] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#833219] active:bg-[#6d2914]"
                  >
                    <BookOpen size={14} aria-hidden="true" />
                    <span>Studi Kasus</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openModal(leadProject, "preview")}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#736657] bg-[#fffdf8] px-4 py-2 text-xs font-semibold text-[#231a14] transition-colors hover:bg-[#ede7d8] active:bg-[#e1d9c6]"
                  >
                    <Eye size={14} aria-hidden="true" />
                    <span>Coba di Sini</span>
                  </button>

                  <a
                    href={leadProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#cec3ae] bg-[#f6efe4] px-4 py-2 text-xs font-semibold text-[#231a14] transition-colors hover:border-[#736657] hover:bg-[#ede7d8]"
                  >
                    <span>Kunjungi Web</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Daftar Proyek Lainnya (Grid 2 Kolom Rapi) */}
        {restProjects.length > 0 && (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {restProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#cec3ae] bg-[#fffdf8]"
              >
                <div className="border-b border-[#cec3ae]">
                  <ProjectMediaPlate project={project} />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-xs text-[#4d4539]">
                      {project.caseStudy.company} &middot; {project.platforms.join(" / ")}
                    </p>
                    <h3 className="font-display mt-2 text-xl font-semibold text-[#231a14]">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#355331]">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#4d4539]">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[#ede7d8] px-2.5 py-1 text-xs font-medium text-[#231a14]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#ede7d8] pt-4">
                    <button
                      type="button"
                      onClick={() => openModal(project, "case-study")}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#a64224] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#833219]"
                    >
                      <BookOpen size={14} aria-hidden="true" />
                      <span>Studi Kasus</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openModal(project, "preview")}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#736657] bg-[#fffdf8] px-3.5 py-2 text-xs font-semibold text-[#231a14] transition-colors hover:bg-[#ede7d8]"
                    >
                      <Eye size={14} aria-hidden="true" />
                      <span>Coba di Sini</span>
                    </button>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#cec3ae] bg-[#f6efe4] px-3.5 py-2 text-xs font-semibold text-[#231a14] transition-colors hover:border-[#736657] hover:bg-[#ede7d8]"
                    >
                      <span>Buka Web</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        activeTab={modalTab}
        onTabChange={setModalTab}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
