interface Props {
  children: React.ReactNode;
}

export default function WorkspaceLayout({ children }: Props) {
  return (
    <main
      className="
        min-h-screen
        bg-[#07090f]
        px-8
        py-10
      "
    >
      <div
        className="
          mx-auto
          max-w-7xl
          space-y-8
        "
      >
        {children}
      </div>
    </main>
  );
}
