const USERS = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "staff", password: "staff123", role: "staff" },
  { username: "student", password: "student123", role: "student" }
];

const DASHBOARDS = {
  admin: "admin-dashboard.html",
  staff: "staff-dashboard.html",
  student: "student-dashboard.html"
};

function login(username, password) {
  const user = USERS.find(function (account) {
    return account.username === username && account.password === password;
  });

  if (!user) {
    return null;
  }

  const session = { username: user.username, role: user.role };
  sessionStorage.setItem("session", JSON.stringify(session));
  return session;
}

function getSession() {
  const savedSession = sessionStorage.getItem("session");
  if (!savedSession) {
    return null;
  }

  try {
    const session = JSON.parse(savedSession);
    if (session && DASHBOARDS[session.role]) {
      return session;
    }
  } catch {
    // If the saved text isn't valid JSON, treat it as signed out.
  }

  return null;
}

function getDashboardPath(role, fromLoginPage) {
  const fileName = DASHBOARDS[role];
  if (!fileName) {
    return fromLoginPage ? "index.html" : "../index.html";
  }

  return fromLoginPage ? "dashboard/" + fileName : fileName;
}

function requireRole(role) {
  const session = getSession();
  if (!session) {
    window.location.href = "../index.html";
    return;
  }

  if (session.role !== role) {
    window.location.href = getDashboardPath(session.role, false);
  }
}

function logout() {
  sessionStorage.removeItem("session");
  window.location.href = "../index.html";
}
