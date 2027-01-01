import { Users, Compass, Activity, Briefcase } from 'lucide-react';
import { TEAM_ROLES } from '../config/siteConfig';

const ROLE_ICONS = {
  'lead-role': Users,
  'mobility-role': Compass,
  'sports-role': Activity,
  'workplace-role': Briefcase,
} as const;

export function TeamRoles() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="py-16 sm:py-20 lg:py-24 bg-oat-100 border-t border-oat-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terra-600 mb-3">
              05 · Fictional Team Roles
            </p>
            <h2
              id="team-heading"
              className="font-display text-3xl sm:text-4xl font-medium text-warmblue-900 tracking-tight"
            >
              People-led roles, clearly labelled for this demo.
            </h2>
            <p className="mt-3 text-base text-ink-body leading-relaxed">
              No personal identities, licences, or clinical credentials are fabricated here. These
              role labels illustrate how a real studio team supports visitor enquiries.
            </p>
          </div>
          <span className="self-start md:self-auto px-3.5 py-1.5 rounded-full bg-oat-50 border border-oat-300 text-xs font-semibold text-warmblue-800">
            Illustrative Roles · No Real Identities
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_ROLES.map((role) => {
            const Icon = ROLE_ICONS[role.id as keyof typeof ROLE_ICONS] ?? Users;
            const accentClasses =
              role.accent === 'terra'
                ? 'bg-terra-100 text-terra-600'
                : role.accent === 'oat'
                  ? 'bg-oat-200 text-warmblue-800'
                  : 'bg-warmblue-100 text-warmblue-700';

            return (
              <article
                key={role.id}
                className="flex flex-col rounded-3xl bg-oat-50 border border-oat-200 p-6 shadow-card"
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${accentClasses}`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-terra-600 mb-1.5">
                  {role.focusArea}
                </span>
                <h3 className="font-display text-xl font-medium text-warmblue-900 mb-4 leading-snug">
                  {role.roleTitle}
                </h3>
                <ul className="space-y-2.5 text-sm text-ink-body leading-snug flex-1">
                  {role.responsibilities.map((task) => (
                    <li key={task} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-warmblue-600 mt-1.5 shrink-0"
                      />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
