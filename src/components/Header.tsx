interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-content">
        <h1>{title}</h1>
        <p className="header-subtitle">2026 School Holidays & Public Holidays</p>
      </div>
    </header>
  );
}
