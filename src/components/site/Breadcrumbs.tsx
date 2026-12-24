import { Link } from "@tanstack/react-router";
export function Breadcrumbs({
  current,
  insights = false,
}: {
  current: string;
  insights?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="shell pt-28 text-sm text-muted-foreground lg:pt-32">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link to="/" className="underline underline-offset-4">
            Home
          </Link>
        </li>
        {insights && (
          <>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/insights" className="underline underline-offset-4">
                Insights
              </Link>
            </li>
          </>
        )}
        <li aria-hidden="true">/</li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
