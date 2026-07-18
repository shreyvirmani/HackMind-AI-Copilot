"use client";

import { useEffect, useMemo, useState } from "react";

import {
  Search,
  ArrowUpDown,
  Folder,
  Trophy,
  Star,
  Calendar,
  Target,
} from "lucide-react";

import {
  getProjects,
  deleteProject,
} from "@/services/projects";

import ProjectCard from "./ProjectCard";
import DeleteProjectModal from "@/components/ui/DeleteProjectModal";
import { toast } from "sonner";

interface Project {
  id: number;
  project_title: string;
  overall_score: number;
  status: string;
  created_at: string;
}

export default function RecentProjects() {

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const [deleting, setDeleting] =
    useState(false);

  const [search, setSearch] = useState("");

  const [sortBy, setSortBy] =
    useState("newest");

  async function loadProjects() {

    try {

      const data = await getProjects();

      setProjects(data);

    } catch (err) {

      console.error(err);

    } finally {

      setLoading(false);

    }

  }

  useEffect(() => {

    loadProjects();

  }, []);

  async function handleDelete(project: Project) {

    setSelectedProject(project);

    setDeleteModalOpen(true);

    }

    async function confirmDelete() {

        if (!selectedProject) return;

        try {

            setDeleting(true);

            await deleteProject(selectedProject.id);

            setProjects((prev) =>
            prev.filter(
                (p) => p.id !== selectedProject.id
            )
            );

            toast.success("Project deleted successfully!");

        } catch (err) {

            console.error(err);

            toast.error("Failed to delete project.");

        } finally {

            setDeleting(false);

            setDeleteModalOpen(false);

            setSelectedProject(null);

        }

        }

  const filteredProjects = useMemo(() => {

    let filtered = [...projects];

    filtered = filtered.filter((project) =>
      project.project_title
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    switch (sortBy) {

      case "oldest":

        filtered.sort(
          (a, b) =>
            new Date(a.created_at).getTime() -
            new Date(b.created_at).getTime()
        );

        break;

      case "highest":

        filtered.sort(
          (a, b) =>
            b.overall_score -
            a.overall_score
        );

        break;

      case "lowest":

        filtered.sort(
          (a, b) =>
            a.overall_score -
            b.overall_score
        );

        break;

      case "az":

        filtered.sort((a, b) =>
          a.project_title.localeCompare(
            b.project_title
          )
        );

        break;

      case "za":

        filtered.sort((a, b) =>
          b.project_title.localeCompare(
            a.project_title
          )
        );

        break;

      default:

        filtered.sort(
          (a, b) =>
            new Date(b.created_at).getTime() -
            new Date(a.created_at).getTime()
        );

    }

    return filtered;

  }, [
    projects,
    search,
    sortBy,
  ]);

  const totalProjects =
    filteredProjects.length;

  const averageScore =
    totalProjects === 0
      ? 0
      : Math.round(
          filteredProjects.reduce(
            (sum, project) =>
              sum +
              project.overall_score,
            0
          ) / totalProjects
        );

  const bestScore =
    totalProjects === 0
      ? 0
      : Math.max(
          ...filteredProjects.map(
            (project) =>
              project.overall_score
          )
        );

  const lowestScore =
    totalProjects === 0
      ? 0
      : Math.min(
          ...filteredProjects.map(
            (project) =>
              project.overall_score
          )
        );

  const successRate =
    totalProjects === 0
      ? 0
      : Math.round(
          filteredProjects.filter(
            (project) =>
              project.overall_score >= 80
          ).length /
            totalProjects *
            100
        );

  const latestProject =
    totalProjects === 0
      ? "-"
      : new Date(
          filteredProjects[0].created_at
        ).toLocaleDateString();

  if (loading) {
    return (
        <section className="space-y-8">

        <div>

            <p className="text-sm uppercase tracking-widest text-cyan-400">
            Your Workspace
            </p>

            <h2 className="mt-2 text-3xl font-bold text-white">
            Recent Projects
            </h2>

        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">

            {[1,2,3,4,5].map((item)=>(
            <div
                key={item}
                className="
                h-32
                animate-pulse
                rounded-3xl
                bg-white/5
                "
            />
            ))}

        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

            {[1,2,3].map((item)=>(
            <div
                key={item}
                className="
                h-72
                animate-pulse
                rounded-3xl
                bg-white/5
                "
            />
            ))}

        </div>

        </section>
    );
    }

    if (projects.length === 0) {

    return (

        <section
        className="
        rounded-3xl
        border
        border-white/10
        bg-[#0d1117]
        p-14
        text-center
        "
        >

        <Folder
            className="mx-auto text-cyan-400"
            size={56}
        />

        <h2
            className="
            mt-6
            text-3xl
            font-bold
            text-white
        "
        >
            No Projects Yet
        </h2>

        <p
            className="
            mt-4
            text-zinc-400
        "
        >
            Generate your first HackMind AI project to
            populate your workspace.
        </p>

        </section>

    );

    }

    return (

    <section className="space-y-8">

    <div className="flex items-center justify-between">

    <div>

    <p className="text-sm uppercase tracking-widest text-cyan-400">
    Your Workspace
    </p>

    <h2 className="mt-2 text-3xl font-bold text-white">
    Recent Projects
    </h2>

    </div>

    <span
    className="
    rounded-xl
    bg-cyan-500/10
    px-5
    py-3
    font-semibold
    text-cyan-400
    "
    >
    {totalProjects} Projects
    </span>

    </div>

    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">

    <div
    className="
    rounded-3xl
    border
    border-white/10
    bg-[#0d1117]
    p-6
    "
    >

    <div className="flex items-center justify-between">

    <p className="text-zinc-500">
    Projects
    </p>

    <Folder className="text-cyan-400" />

    </div>

    <h2 className="mt-4 text-4xl font-black text-white">
    {totalProjects}
    </h2>

    </div>

    <div
    className="
    rounded-3xl
    border
    border-white/10
    bg-[#0d1117]
    p-6
    "
    >

    <div className="flex items-center justify-between">

    <p className="text-zinc-500">
    Avg Score
    </p>

    <Target className="text-emerald-400" />

    </div>

    <h2 className="mt-4 text-4xl font-black text-emerald-400">
    {averageScore}
    </h2>

    </div>

    <div
    className="
    rounded-3xl
    border
    border-white/10
    bg-[#0d1117]
    p-6
    "
    >

    <div className="flex items-center justify-between">

    <p className="text-zinc-500">
    Best
    </p>

    <Trophy className="text-yellow-400" />

    </div>

    <h2 className="mt-4 text-4xl font-black text-yellow-400">
    {bestScore}
    </h2>

    </div>

    <div
    className="
    rounded-3xl
    border
    border-white/10
    bg-[#0d1117]
    p-6
    "
    >

    <div className="flex items-center justify-between">

    <p className="text-zinc-500">
    Success
    </p>

    <Star className="text-pink-400" />

    </div>

    <h2 className="mt-4 text-4xl font-black text-pink-400">
    {successRate}%
    </h2>

    </div>

    <div
    className="
    rounded-3xl
    border
    border-white/10
    bg-[#0d1117]
    p-6
    "
    >

    <div className="flex items-center justify-between">

    <p className="text-zinc-500">
    Latest
    </p>

    <Calendar className="text-blue-400" />

    </div>

    <h2 className="mt-4 text-lg font-bold text-white">
    {latestProject}
    </h2>

    </div>

    </div>

    <div
    className="
    flex
    flex-col
    gap-4
    lg:flex-row
    "
    >

    <div className="relative flex-1">

    <Search
    size={20}
    className="
    absolute
    left-5
    top-1/2
    -translate-y-1/2
    text-zinc-500
    "
    />

    <input

    value={search}

    onChange={(e)=>
    setSearch(e.target.value)
    }

    placeholder="Search projects..."

    className="
    w-full
    rounded-2xl
    border
    border-white/10
    bg-[#0d1117]
    py-4
    pl-14
    pr-5
    text-white
    outline-none
    focus:border-cyan-500
    "
    />

    </div>

    <div className="relative">

    <ArrowUpDown
    size={18}
    className="
    absolute
    left-5
    top-1/2
    -translate-y-1/2
    text-zinc-500
    "
    />

    <select

    value={sortBy}

    onChange={(e)=>
    setSortBy(e.target.value)
    }

    className="
    rounded-2xl
    border
    border-white/10
    bg-[#0d1117]
    py-4
    pl-12
    pr-10
    text-white
    outline-none
    "
    >

    <option value="newest">
    Newest
    </option>

    <option value="oldest">
    Oldest
    </option>

    <option value="highest">
    Highest Score
    </option>

    <option value="lowest">
    Lowest Score
    </option>

    <option value="az">
    A-Z
    </option>

    <option value="za">
    Z-A
    </option>

    </select>

    </div>

    </div>

        {filteredProjects.length === 0 ? (

            <section
                className="
                col-span-full
                rounded-3xl
                border
                border-dashed
                border-white/10
                bg-[#0d1117]
                py-20
                text-center
                "
            >

                <Search
                size={54}
                className="mx-auto text-zinc-600"
                />

                <h2
                className="
                    mt-6
                    text-3xl
                    font-bold
                    text-white
                "
                >
                No Matching Projects
                </h2>

                <p
                className="
                    mt-3
                    text-zinc-500
                "
                >
                Try another keyword or clear the search.
                </p>

                <button

                onClick={() => setSearch("")}

                className="
                    mt-8
                    rounded-xl
                    bg-cyan-500
                    px-6
                    py-3
                    font-semibold
                    text-white
                    transition
                    hover:bg-cyan-400
                "
                >

                Clear Search

                </button>

            </section>

            ) : (

            <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">

            {filteredProjects.map((project,index)=>(

            <div

            key={project.id}

            className="
            transition-all
            duration-300
            hover:-translate-y-1
            hover:scale-[1.02]
            "

            style={{
            animationDelay:`${index*80}ms`
            }}

            >

            <ProjectCard

            project={project}

            onDelete={() => handleDelete(project)}

            />

            </div>

            ))}

            </div>

            )}

            <DeleteProjectModal

            open={deleteModalOpen}

            projectName={
            selectedProject?.project_title ?? ""
            }

            loading={deleting}

            onCancel={() => {

            setDeleteModalOpen(false);

            setSelectedProject(null);

            }}

            onConfirm={confirmDelete}

            />\

    </section>
  );
}