"use client";

interface Props {
  open: boolean;
  projectName: string;
  loading?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function DeleteProjectModal({
  open,
  projectName,
  loading = false,
  onCancel,
  onConfirm,
}: Props) {
  if (!open) return null;

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/70
        backdrop-blur-sm
      "
    >
      <div
        className="
          w-full
          max-w-md
          rounded-3xl
          border
          border-white/10
          bg-[#0d1117]
          p-8
          shadow-2xl
        "
      >
        <div className="mb-6 text-center">

          <div
            className="
              mx-auto
              mb-5
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              bg-red-500/10
            "
          >
            <span className="text-3xl">🗑️</span>
          </div>

          <h2 className="text-2xl font-bold text-white">
            Delete Project
          </h2>

          <p className="mt-4 text-zinc-400">
            Are you sure you want to delete
          </p>

          <p className="mt-2 font-semibold text-red-400">
            "{projectName}"
          </p>

          <p className="mt-4 text-sm text-zinc-500">
            This action cannot be undone.
          </p>

        </div>

        <div className="flex gap-4">

          <button
            onClick={onCancel}
            disabled={loading}
            className="
              flex-1
              rounded-2xl
              border
              border-white/10
              py-3
              font-medium
              text-white
              transition
              hover:bg-white/5
            "
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className="
              flex-1
              rounded-2xl
              bg-red-600
              py-3
              font-semibold
              text-white
              transition
              hover:bg-red-500
              disabled:opacity-60
            "
          >
            {loading ? "Deleting..." : "Delete"}
          </button>

        </div>

      </div>
    </div>
  );
}