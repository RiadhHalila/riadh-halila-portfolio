import { useEffect, useState } from "react";
import { Github, Star, GitFork } from "lucide-react";
import { fetchPublicRepos, type GitHubRepo } from "@/lib/github";
import { getProfile } from "@/data/profile";
import { useLanguage } from "@/i18n/LanguageContext";
import { useUi } from "@/i18n/ui";

export function GitHubRepos() {
  const { lang } = useLanguage();
  const t = useUi(lang);
  const profile = getProfile(lang);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;
    fetchPublicRepos()
      .then((data) => {
        if (cancelled) return;
        // hide forks so the strip only shows Riadh's own original work
        setRepos(data.filter((r) => !r.fork).slice(0, 6));
        setState("ready");
      })
      .catch(() => !cancelled && setState("error"));
    return () => {
      cancelled = true;
    };
  }, []);

  if (state === "error" || (state === "ready" && repos.length === 0))
    return null;

  return (
    <div className="mt-14 border-t border-ink/10 pt-10 dark:border-paper/10">
      <div className="mb-6 flex items-center justify-end">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-ledger hover:text-ledger-dark dark:text-ledger-light"
        >
          <Github size={13} /> {t.githubRepos.allRepositories}
        </a>
      </div>

      {state === "loading" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-24 animate-pulse rounded-sm border border-ink/10 bg-ink/[0.02] dark:border-paper/10 dark:bg-paper/[0.03]"
            />
          ))}
        </div>
      )}

      {state === "ready" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="hover-lift flex flex-col rounded-sm border border-ink/10 p-4 dark:border-paper/10"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate font-mono text-sm text-ink dark:text-paper">
                  {repo.name}
                </span>
                {repo.language && (
                  <span className="flex-shrink-0 font-mono text-[10px] uppercase tracking-wide text-slateline">
                    {repo.language}
                  </span>
                )}
              </div>
              {repo.description && (
                <p className="mt-1.5 line-clamp-2 text-xs text-ink/60 dark:text-paper/60">
                  {repo.description}
                </p>
              )}
              <div className="mt-3 flex items-center gap-3 font-mono text-[11px] text-ink/40 dark:text-paper/40">
                <span className="inline-flex items-center gap-1">
                  <Star size={12} /> {repo.stargazers_count}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork size={12} /> {repo.forks_count}
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
