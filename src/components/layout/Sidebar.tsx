import {
  Activity,
  ArrowLeftRight,
  BookOpen,
  BookMarked,
  Calculator,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FlaskConical,
  GraduationCap,
  History,
  Info,
  LayoutDashboard,
  Layers,
  Microscope,
  Settings,
  Star,
  X,
} from 'lucide-react';
import type { AppPage } from '../../types/pharma';

interface NavItem {
  page: AppPage;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { page: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { page: 'calculations', label: 'All Calculations', icon: Activity },
  { page: 'subjects', label: 'Subjects', icon: Layers },
  { page: 'formula-library', label: 'Formula Library', icon: BookOpen },
  { page: 'reference-library', label: 'Reference Library', icon: BookMarked },
  { page: 'unit-converter', label: 'Unit Converter', icon: ArrowLeftRight },
  { page: 'scientific-calculator', label: 'Scientific Calculator', icon: Calculator },
  { page: 'learning-centre', label: 'Learning Centre', icon: GraduationCap },
  { page: 'practice-questions', label: 'Practice Questions', icon: ClipboardCheck },
  { page: 'history', label: 'Calculation History', icon: History },
  { page: 'favourites', label: 'Favourites', icon: Star },
  { page: 'research-tools', label: 'Research Tools', icon: Microscope },
  { page: 'settings', label: 'Settings', icon: Settings },
  { page: 'about', label: 'About', icon: Info },
];

interface SidebarProps {
  currentPage: AppPage;
  collapsed: boolean;
  mobileOpen: boolean;
  onNavigate: (page: AppPage) => void;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  currentPage,
  collapsed,
  mobileOpen,
  onNavigate,
  onToggleCollapse,
  onCloseMobile,
}: SidebarProps) {
  const effectivePage: AppPage = currentPage === 'calculation-detail' ? 'calculations' : currentPage;

  const navContent = (isMobile: boolean) => (
    <div className="flex h-full flex-col">
      <div className="flex h-14 items-center justify-between border-b border-[var(--border-subtle)] px-3">
        <button
          type="button"
          onClick={() => {
            onNavigate('dashboard');
            if (isMobile) onCloseMobile();
          }}
          className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-teal-400 rounded-md px-1 py-1"
        >
          <FlaskConical className="h-5 w-5 shrink-0 text-teal-400" />
          {(!collapsed || isMobile) && (
            <span className="font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap">
              PharmaCalc Pro
            </span>
          )}
        </button>

        {isMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="rounded-md p-2 text-[var(--text-muted)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)] min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="rounded-md p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)]"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        )}
      </div>

      <nav aria-label="Primary Sidebar" className="flex-1 overflow-y-auto px-2 py-3 space-y-0.5">
        {NAV_ITEMS.map(({ page, label, icon: Icon }) => {
          const active = effectivePage === page;
          return (
            <button
              key={page}
              type="button"
              onClick={() => {
                onNavigate(page);
                if (isMobile) onCloseMobile();
              }}
              title={collapsed && !isMobile ? label : undefined}
              aria-current={active ? 'page' : undefined}
              className={`w-full flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors min-h-[40px] ${
                active
                  ? 'bg-[var(--accent-soft)] text-teal-400 border border-teal-500/30'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)] border border-transparent'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-teal-400' : 'text-[var(--text-muted)]'}`} />
              {(!collapsed || isMobile) && <span className="truncate">{label}</span>}
            </button>
          );
        })}
      </nav>

      {(!collapsed || isMobile) && (
        <div className="border-t border-[var(--border-subtle)] p-3 text-xs text-[var(--text-muted)]">
          <div className="flex items-center justify-between">
            <span>230 Verified Modules</span>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
              Offline Ready
            </span>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop persistent collapsible sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all duration-150 ${
          collapsed ? 'w-16' : 'w-64'
        }`}
      >
        {navContent(false)}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            {navContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
