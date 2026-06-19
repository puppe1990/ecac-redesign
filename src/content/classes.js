export const tw = {
  root: 'font-sans bg-ecac-surface text-slate-800 antialiased',
  layout: 'ecac-layout min-h-screen flex flex-col',
  header: 'ecac-header bg-ecac-navy text-white border-b border-white/10',
  headerInner:
    'ecac-header-inner max-w-7xl mx-auto w-full px-4 lg:px-6 py-3 flex flex-wrap items-center gap-x-4 gap-y-3',
  brand: 'ecac-brand shrink-0 flex items-center gap-3',
  brandLogo:
    'ecac-brand-logo text-xl font-bold tracking-tight leading-none text-white',
  brandSubtitle:
    'ecac-brand-subtitle hidden sm:block text-xs text-white/70 leading-tight max-w-[140px]',
  userInfo: 'ecac-user-info flex-1 min-w-[180px]',
  userName: 'ecac-user-name text-sm font-semibold leading-tight truncate',
  userMeta:
    'ecac-user-meta flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 text-xs text-white/75',
  userDoc:
    'ecac-user-doc font-mono bg-white/10 px-1.5 py-px rounded text-[11px]',
  userType: 'ecac-user-type truncate max-w-[220px]',
  searchRow:
    'ecac-search-row border-t border-white/10 bg-ecac-navy/95',
  searchInner: 'ecac-search-inner max-w-7xl mx-auto w-full px-4 lg:px-6 py-2.5',
  search: 'ecac-search max-w-xl',
  searchLabel:
    'ecac-search-label block text-[11px] font-semibold uppercase tracking-wider text-white/60 mb-1',
  headerActions: 'ecac-header-actions flex items-center gap-1.5 shrink-0',
  content:
    'ecac-content grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-5 max-w-7xl mx-auto p-4 lg:p-6 w-full flex-1',
  sidebar: 'ecac-sidebar flex flex-col gap-4',
  sidebarCard:
    'bg-white rounded-lg p-4 shadow-sm border border-slate-200/80',
  sidebarFeatured: 'ecac-sidebar-featured',
  sidebarPopular: 'ecac-sidebar-popular',
  sidebarTitle:
    'text-xs font-bold uppercase tracking-wide text-ecac-navy mb-3 pb-2 border-b-2 border-ecac-gold',
  main: 'ecac-main bg-white rounded-lg p-5 lg:p-6 shadow-sm border border-slate-200/80 min-h-[400px]',
  mainTitle: 'ecac-main-title text-lg font-bold text-ecac-navy mb-4',
  appRoot:
    'ecac-app-root font-sans bg-white text-slate-800 antialiased fixed inset-0 z-[99999] flex flex-col',
  layoutApp: 'ecac-layout-app flex-1 flex flex-col min-h-0 overflow-hidden',
  headerApp:
    'ecac-header-app shrink-0 bg-ecac-navy text-white border-b border-white/10 shadow-sm',
  headerAppNav:
    'ecac-header-app-nav flex items-center gap-2 sm:gap-3 px-3 sm:px-4 lg:px-5 py-2 min-h-[48px]',
  headerAppLeft:
    'ecac-header-app-left flex items-center gap-2 sm:gap-3 flex-1 min-w-0',
  headerAppRight:
    'ecac-header-app-right flex items-center gap-2 sm:gap-3 shrink-0',
  headerAppBrand: 'ecac-header-app-brand hidden sm:flex items-center gap-2 shrink-0',
  headerAppBrandMark:
    'ecac-header-app-brand-mark text-sm font-bold tracking-tight text-white/95',
  headerAppDivider:
    'ecac-header-app-divider hidden sm:block w-px h-4 bg-white/20 shrink-0',
  headerAppUser:
    'ecac-header-app-user hidden lg:flex items-center gap-2 text-xs text-white/85 shrink-0 max-w-[240px]',
  headerAppUserName:
    'ecac-header-app-user-name font-medium truncate',
  headerAppUserDoc:
    'ecac-header-app-user-doc font-mono bg-white/10 px-1.5 py-px rounded text-[10px] shrink-0',
  headerAppActions:
    'ecac-header-app-actions flex items-center gap-1 shrink-0',
  appContent:
    'ecac-app-content flex-1 flex flex-col min-h-0 w-full overflow-hidden bg-ecac-surface',
  appBack:
    'ecac-app-back inline-flex items-center gap-1.5 text-xs font-medium text-white/90 hover:text-white no-underline transition-colors shrink-0 px-2 py-1.5 rounded-md hover:bg-white/10',
  appBackIcon: 'ecac-app-back-icon text-base leading-none opacity-90',
  appBackLabel: 'ecac-app-back-label hidden sm:inline',
  appTitle:
    'ecac-app-title text-sm font-medium text-white truncate leading-snug min-w-0',
  appFrame: 'ecac-app-frame flex-1 min-h-0 w-full overflow-hidden bg-white',
  actionBtn: 'ecac-action-btn',
  actionBtnAlert: 'ecac-action-btn--alert',
  srOnly: 'ecac-sr-only',
};
