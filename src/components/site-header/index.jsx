import LogoutButton from "../logout-button";

export const dynamic = "force-dynamic";

export default function SiteHeader() {
  return (
    <header className="text-right">
      <LogoutButton />
    </header>
  );
}
