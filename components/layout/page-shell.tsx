type PageShellProps = {
  children: React.ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return <div className="space-y-16 lg:space-y-24">{children}</div>;
}
