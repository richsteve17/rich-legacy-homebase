/**
 * Rich Legacy Translation System
 *
 * Structure:
 * - admin: English only (owner/staff communications)
 * - public: Spanish + English (public-facing content)
 * - emails: English for owner, Spanish for streamers
 */

export const adminTranslations = {
  nav: {
    dashboard: "Dashboard",
    applications: "Applications",
    blog: "Blog Management",
    metrics: "Metrics",
    settings: "Settings",
    logout: "Logout",
  },
  dashboard: {
    title: "Admin Dashboard",
    welcome: "Welcome to Rich Legacy Admin",
    recentApplications: "Recent Applications",
    blogStats: "Blog Statistics",
    agencyMetrics: "Agency Metrics",
    noData: "No data available",
  },
  applications: {
    title: "Streamer Applications",
    status: "Status",
    pending: "Pending",
    approved: "Approved",
    rejected: "Rejected",
    review: "Review Application",
    approve: "Approve",
    reject: "Reject",
    notes: "Admin Notes",
    name: "Name",
    email: "Email",
    platform: "Platform",
    handle: "Handle",
    followers: "Followers",
    experience: "Experience",
    motivation: "Motivation",
    submittedAt: "Submitted",
    reviewedAt: "Reviewed",
    confirmApprove: "Approve this application?",
    confirmReject: "Reject this application?",
    success: "Application updated successfully",
    error: "Failed to update application",
  },
  blog: {
    title: "Blog Management",
    createPost: "Create New Post",
    editPost: "Edit Post",
    deletePost: "Delete Post",
    publish: "Publish",
    unpublish: "Unpublish",
    draft: "Draft",
    published: "Published",
    views: "Views",
    engagement: "Engagement Score",
    category: "Category",
    tags: "Tags",
    author: "Author",
    createdAt: "Created",
    updatedAt: "Updated",
    postTitle: "Post Title",
    excerpt: "Excerpt",
    content: "Content",
    confirmDelete: "Delete this post? This cannot be undone.",
    success: "Post saved successfully",
    error: "Failed to save post",
  },
  metrics: {
    title: "Agency Metrics",
    addMetric: "Add Metric",
    metricName: "Metric Name",
    value: "Value",
    period: "Period",
    source: "Source",
    recordedAt: "Recorded",
    noMetrics: "No metrics recorded yet",
    success: "Metric recorded successfully",
    error: "Failed to record metric",
  },
  notifications: {
    newApplication: "New Streamer Application",
    applicationApproved: "Application Approved",
    applicationRejected: "Application Rejected",
    blogEngagement: "Blog Post Engagement Milestone",
    newBlogPost: "New Blog Post Published",
  },
  settings: {
    title: "Settings",
    general: "General",
    notifications: "Notifications",
    users: "Users",
    siteTitle: "Site Title",
    siteDescription: "Site Description",
    emailNotifications: "Email Notifications",
    newApplications: "New Applications",
    blogMilestones: "Blog Engagement Milestones",
    save: "Save Settings",
    success: "Settings saved successfully",
    error: "Failed to save settings",
  },
  streamers: {
    title: "Streamers",
    invite: "Invite Streamer",
    name: "Name",
    email: "Email",
    tempPassword: "Temporary Password",
    inviteHint:
      "Share this password with her directly (WhatsApp, in person). She can change it after logging in.",
    joined: "Joined",
    lastSignedIn: "Last signed in",
    never: "Never",
    noStreamers: "No streamers invited yet",
    success: "Streamer invited",
    error: "Failed to invite streamer",
    emailExists: "An account with this email already exists",
  },
  family: {
    title: "Family Wall",
    composeTitle: "Post an update",
    composePlaceholder:
      "Share an update, a shoutout, anything the family should see...",
    post: "Post",
    postSuccess: "Posted to the family wall",
    postError: "Failed to post",
    noPosts: "Nothing posted yet",
    supportInbox: "Support Requests",
    supportEmpty: "No open requests — all caught up",
    resolve: "Mark resolved",
    resolved: "Resolved",
    resolveSuccess: "Marked as resolved",
  },
  common: {
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    back: "Back",
    loading: "Loading...",
    error: "An error occurred",
    success: "Success",
    confirm: "Confirm",
    close: "Close",
    search: "Search",
    filter: "Filter",
    sort: "Sort",
    noResults: "No results found",
  },
};

export const publicTranslations = {
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      blog: "Blog",
      apply: "Apply",
      dashboard: "Dashboard",
    },
    hero: {
      title: "Rich Legacy",
      subtitle: "Familia y Agencia - Where Streamers Thrive",
      cta: "Join Our Family",
      learn: "Learn More",
    },
    about: {
      title: "Who We Are",
      mission:
        "We are a loyalty-first crew and agency built around reinvention. The phoenix always comes back hotter.",
      values: "Heat, not hype. Bold moves, receipts, and consistency.",
      community: "Familia + Agencia: community energy + organized execution.",
    },
    blog: {
      title: "Educational Resources",
      subtitle: "Learn about agency best practices and streamer success",
      readMore: "Read More",
      published: "Published",
      category: "Category",
      tags: "Tags",
      noPostsYet: "No blog posts yet. Check back soon!",
    },
    apply: {
      title: "Join Rich Legacy",
      subtitle: "Apply to become part of our growing family",
      name: "Full Name",
      email: "Email",
      platform: "Streaming Platform",
      handle: "Platform Handle",
      followers: "Followers",
      experience: "Tell us about your streaming experience",
      motivation: "Why do you want to join Rich Legacy?",
      submit: "Submit Application",
      success: "Application submitted successfully! We will review it soon.",
      error: "Failed to submit application. Please try again.",
    },
    dashboard: {
      title: "Streamer Dashboard",
      welcome: "Welcome to Rich Legacy",
      status: "Your Status",
      pending: "Your application is under review",
      approved: "Welcome to the family!",
      rejected: "Application Status",
    },
    family: {
      title: "Family Wall",
      subtitle: "Updates from the family, for the family.",
      noPosts: "Nothing here yet — check back soon.",
      needToTalk: "Need to talk?",
      supportPrompt: "This goes straight to the boss, not a group chat.",
      supportPlaceholder: "What's going on?",
      supportSubmit: "Send",
      supportSuccess: "Sent. Someone will reach out.",
      supportError: "Couldn't send that — try again?",
      accountTitle: "Account",
      currentPassword: "Current password",
      newPassword: "New password",
      changePassword: "Change password",
      passwordSuccess: "Password updated",
      passwordError: "Couldn't update your password",
    },
    errors: {
      required: "This field is required",
      invalidEmail: "Please enter a valid email",
      somethingWrong: "Something went wrong. Please try again.",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      about: "Sobre Nosotros",
      blog: "Blog",
      apply: "Aplicar",
      dashboard: "Panel",
    },
    hero: {
      title: "Rich Legacy",
      subtitle: "Familia y Agencia - Donde los Streamers Prosperan",
      cta: "Únete a Nuestra Familia",
      learn: "Aprende Más",
    },
    about: {
      title: "Quiénes Somos",
      mission:
        "Somos una agencia y crew basados en lealtad construidos alrededor de la reinvención. El fénix siempre vuelve más caliente.",
      values: "Calor, no hype. Movidas audaces, recibos y consistencia.",
      community:
        "Familia + Agencia: energía comunitaria + ejecución organizada.",
    },
    blog: {
      title: "Recursos Educativos",
      subtitle:
        "Aprende sobre mejores prácticas de agencias y éxito de streamers",
      readMore: "Leer Más",
      published: "Publicado",
      category: "Categoría",
      tags: "Etiquetas",
      noPostsYet: "No hay posts aún. Vuelve pronto!",
    },
    apply: {
      title: "Únete a Rich Legacy",
      subtitle: "Solicita para ser parte de nuestra familia en crecimiento",
      name: "Nombre Completo",
      email: "Correo Electrónico",
      platform: "Plataforma de Streaming",
      handle: "Nombre de Usuario",
      followers: "Seguidores",
      experience: "Cuéntanos sobre tu experiencia en streaming",
      motivation: "Por qué quieres unirte a Rich Legacy?",
      submit: "Enviar Solicitud",
      success: "Solicitud enviada exitosamente! La revisaremos pronto.",
      error: "Error al enviar la solicitud. Por favor intenta de nuevo.",
    },
    dashboard: {
      title: "Panel de Streamer",
      welcome: "Bienvenido a Rich Legacy",
      status: "Tu Estado",
      pending: "Tu solicitud está en revisión",
      approved: "Bienvenido a la familia!",
      rejected: "Estado de la Solicitud",
    },
    family: {
      title: "Muro de la Familia",
      subtitle: "Novedades de la familia, para la familia.",
      noPosts: "Todavía no hay nada aquí — vuelve pronto.",
      needToTalk: "¿Necesitas hablar?",
      supportPrompt: "Esto va directo al jefe, no a un chat grupal.",
      supportPlaceholder: "¿Qué está pasando?",
      supportSubmit: "Enviar",
      supportSuccess: "Enviado. Alguien se pondrá en contacto.",
      supportError: "No se pudo enviar — ¿intentas de nuevo?",
      accountTitle: "Cuenta",
      currentPassword: "Contraseña actual",
      newPassword: "Nueva contraseña",
      changePassword: "Cambiar contraseña",
      passwordSuccess: "Contraseña actualizada",
      passwordError: "No se pudo actualizar tu contraseña",
    },
    errors: {
      required: "Este campo es requerido",
      invalidEmail: "Por favor ingresa un correo válido",
      somethingWrong: "Algo salió mal. Por favor intenta de nuevo.",
    },
  },
};

export type PublicLanguage = "en" | "es";

/**
 * Get admin translation (English only)
 */
export function getAdminTranslation(key: string): string {
  const keys = key.split(".");
  let value: any = adminTranslations;
  for (const k of keys) {
    value = value?.[k];
  }
  return value || key;
}

/**
 * Get public translation (supports en/es)
 */
export function getPublicTranslation(
  lang: PublicLanguage,
  key: string
): string {
  const keys = key.split(".");
  let value: any = publicTranslations[lang];
  for (const k of keys) {
    value = value?.[k];
  }
  return value || key;
}
